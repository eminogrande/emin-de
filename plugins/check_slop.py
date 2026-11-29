#!/usr/bin/env python3
"""Reusable AI-slop, fingerprint, and voice word-lock detector for emin.de / nuri.com.

Usage:
  python3 plugins/check_slop.py DRAFT.md [RAW_TRANSCRIPT.txt] [--max-added 5.0] [--json]
  python3 plugins/check_slop.py --audit-all content/posts/en content/posts/de [--top 20]

Exit 0 = clean (passes slop & word-lock gates), 1 = slop/fingerprint risk or word-lock fail.
Optional online detector checks run only if PANGRAM_API_KEY or GPTZERO_API_KEY is set in env.
"""
import argparse
import json
import math
import os
import re
import statistics
import sys
import urllib.request
from pathlib import Path

SLOP_WORDS = [
    'delve', 'tapestry', 'testament', 'crucial', 'pivotal', 'vibrant', 'seamless',
    'seamlessly', 'leverage', 'leveraging', 'game-changer', 'landscape', 'underscore',
    'underscores', 'moreover', 'furthermore', 'elevate', 'foster', 'fostering',
    'paramount', 'holistic', 'robust', 'streamline', 'empower', 'empowering',
    'harness', 'harnessing', 'nuanced', 'intricate', 'unleash', 'reimagine',
    'revolutionize', 'groundbreaking', 'cutting-edge', 'synergy', 'paradigm',
    'ecosystem', 'realm', 'beacon', 'embark', 'navigate', 'navigating', 'catalyst',
    'comprehensive', 'meticulous', 'meticulously', 'unprecedented', 'transformative',
]

SLOP_PHRASES = [
    'in order to', 'it is important to note', 'it is worth noting', "it's worth noting",
    'let us dive in', "let's dive in", 'dive into', 'at the end of the day',
    'in conclusion', 'in summary', 'not only', 'in today\'s', 'in the ever-evolving',
    'fast-paced world', 'whether you\'re', 'stands as a', 'serves as a',
    'paves the way', 'double-edged sword', 'the bottom line is', 'here\'s the thing',
    'let\'s break it down', 'a closer look at', 'raises an important question',
    'on the other hand', 'plays a crucial role', 'cannot be overstated',
    'beyond the hype', 'the truth is', 'here is why', 'the short answer',
]

AI_TRANSITIONS = [
    'however,', 'additionally,', 'consequently,', 'nonetheless,', 'nevertheless,',
    'importantly,', 'notably,', 'ultimately,', 'essentially,', 'interestingly,',
]


def split_front_matter(text: str):
    m = re.match(r'^---\n(.*?)\n---\n?(.*)$', text, re.S)
    return (m.group(1), m.group(2)) if m else ('', text)


def strip_non_prose(body: str) -> str:
    # Remove raw transcript appendix, fenced code blocks, tables, markdown links URLs, headings
    body = re.split(r'(?m)^## Raw transcript\b', body, maxsplit=1)[0]
    body = re.sub(r'```[\s\S]*?```', ' ', body)
    body = re.sub(r'(?m)^\|.*\|$', ' ', body)
    body = re.sub(r'(?m)^#+\s.*$', ' ', body)
    body = re.sub(r'!\[[^\]]*\]\([^)]*\)', ' ', body)
    body = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', body)
    body = re.sub(r'<[^>]+>', ' ', body)
    return body


def tokenize(text: str):
    text = re.sub(r'\[\d+\]', '', text)
    return re.findall(r"[a-z0-9]+(?:-[a-z0-9]+|'[a-z]+)?", text.lower())


def sentences(text: str):
    cleaned = re.sub(r'\s+', ' ', text).strip()
    parts = [s.strip() for s in re.split(r'(?<=[.!?])\s+', cleaned) if len(tokenize(s)) >= 3]
    return parts


def parse_basically_and_tldr(fm: str):
    b_block = re.search(r'(?ms)^basically:\n((?:\s+[\w-]+: .*\n?)+)', fm)
    basically = dict(re.findall(r'(?m)^\s+([\w-]+): "?(.*?)"?\s*$', b_block.group(1))) if b_block else {}
    t_block = re.search(r'(?ms)^tldr:\n((?:\s+- .*\n?)+)', fm)
    tldr = [m.strip().strip('"\'“”„') for m in re.findall(r'(?m)^\s+- (.*)$', t_block.group(1))] if t_block else []
    return basically, tldr


def call_pangram(text: str):
    key = os.environ.get('PANGRAM_API_KEY')
    if not key:
        return None
    req = urllib.request.Request(
        'https://text.api.pangramlabs.com',
        data=json.dumps({'text': text[:12000]}).encode('utf-8'),
        headers={'Content-Type': 'application/json', 'x-api-key': key},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode('utf-8'))


def call_gptzero(text: str):
    key = os.environ.get('GPTZERO_API_KEY')
    if not key:
        return None
    req = urllib.request.Request(
        'https://api.gptzero.me/v2/predict/text',
        data=json.dumps({'document': text[:12000]}).encode('utf-8'),
        headers={'Content-Type': 'application/json', 'x-api-key': key},
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode('utf-8'))


def analyze_post(path: Path, raw_transcript: str = None, max_added_pct: float = 5.0):
    text = path.read_text(encoding='utf-8')
    fm, body = split_front_matter(text)
    prose = strip_non_prose(body)
    toks = tokenize(prose)
    low = prose.lower()
    sents = sentences(prose)

    em_dashes = prose.count('\u2014')
    semicolons = prose.count(';')
    bold_runs = len(re.findall(r'\*\*[^*]+\*\*', prose))

    word_hits = []
    for w in SLOP_WORDS:
        c = len(re.findall(r'\b' + re.escape(w) + r'\b', low))
        if c:
            word_hits.append((w, c))
    phrase_hits = []
    for p in SLOP_PHRASES:
        c = len(re.findall(r'\b' + re.escape(p) + r'\b', low))
        if c:
            phrase_hits.append((p, c))
    transition_hits = sum(low.count(t) for t in AI_TRANSITIONS)

    # Burstiness: humans mix very short and long sentences; LLMs cluster tightly around 15-22 words
    sent_lens = [len(tokenize(s)) for s in sents]
    mean_len = statistics.mean(sent_lens) if sent_lens else 0.0
    std_len = statistics.pstdev(sent_lens) if len(sent_lens) >= 3 else 0.0
    burstiness = (std_len / mean_len) if mean_len > 0 else 0.0

    # Composite slop risk score (0 = clean human, 100 = heavy AI fingerprint)
    per_1k = 1000.0 / max(len(toks), 100)
    score = 0.0
    score += em_dashes * 10
    score += sum(c for _, c in word_hits) * 8 * per_1k
    score += sum(c for _, c in phrase_hits) * 10 * per_1k
    score += max(0, transition_hits - 1) * 5 * per_1k
    score += max(0, bold_runs - 2) * 3 * per_1k
    if len(sent_lens) >= 6 and burstiness < 0.35:
        score += 18  # flat robotic sentence cadence
    elif len(sent_lens) >= 6 and burstiness < 0.45:
        score += 8
    slop_score = min(100, round(score))

    word_lock = None
    quote_fails = []
    if raw_transcript is not None:
        raw_toks = tokenize(raw_transcript)
        raw_set = set(raw_toks)
        added = [w for w in toks if w not in raw_set]
        exact_pct = round(((len(toks) - len(added)) / max(len(toks), 1)) * 100, 2)
        added_pct = round((len(added) / max(len(toks), 1)) * 100, 2)
        word_lock = {
            'raw_words': len(raw_toks),
            'prose_words': len(toks),
            'exact_match_pct': exact_pct,
            'added_pct': added_pct,
            'added_count': len(added),
            'added_words': sorted(set(added)),
            'pass': added_pct <= max_added_pct,
        }
        raw_norm = ' '.join(raw_toks)
        body_norm = ' '.join(toks)
        basically, tldr = parse_basically_and_tldr(fm)
        for sec_id, q in basically.items():
            qn = ' '.join(tokenize(q))
            if qn and qn not in raw_norm and sec_id not in ('by-the-numbers', 'raw-transcript'):
                quote_fails.append(f'basically.{sec_id} not verbatim in raw transcript: {q[:70]}')
            if qn and qn not in body_norm and sec_id not in ('by-the-numbers', 'raw-transcript'):
                quote_fails.append(f'basically.{sec_id} not verbatim in body: {q[:70]}')
        for idx, q in enumerate(tldr, 1):
            qn = ' '.join(tokenize(q))
            if qn and qn not in raw_norm:
                quote_fails.append(f'tldr[{idx}] not verbatim in raw transcript: {q[:70]}')

    ok = (
        em_dashes == 0
        and len(word_hits) == 0
        and len(phrase_hits) == 0
        and slop_score < 25
        and (word_lock is None or word_lock['pass'])
        and len(quote_fails) == 0
    )

    return {
        'file': str(path),
        'words': len(toks),
        'sentences': len(sent_lens),
        'burstiness': round(burstiness, 3),
        'em_dashes': em_dashes,
        'semicolons': semicolons,
        'bold_runs': bold_runs,
        'slop_words': word_hits,
        'slop_phrases': phrase_hits,
        'ai_transitions': transition_hits,
        'slop_score': slop_score,
        'word_lock': word_lock,
        'quote_fails': quote_fails,
        'pass': ok,
    }


def main():
    ap = argparse.ArgumentParser(description='Reusable AI-slop & voice word-lock detector')
    ap.add_argument('paths', nargs='+', help='Post file [transcript] OR directories when using --audit-all')
    ap.add_argument('--audit-all', action='store_true', help='Scan all native posts under given directories')
    ap.add_argument('--max-added', type=float, default=5.0, help='Max % new words allowed vs raw transcript')
    ap.add_argument('--top', type=int, default=25, help='Max rows to display in --audit-all')
    ap.add_argument('--online', action='store_true', help='Also call Pangram/GPTZero APIs if keys are in env')
    ap.add_argument('--json', action='store_true', help='Output JSON')
    args = ap.parse_args()

    if args.audit_all:
        rows = []
        for d in args.paths:
            for p in sorted(Path(d).rglob('*.md')):
                raw = p.read_text(encoding='utf-8')
                fm, _ = split_front_matter(raw)
                if 'translated_from:' in fm:
                    continue
                rows.append(analyze_post(p))
        rows.sort(key=lambda r: (-r['slop_score'], -r['em_dashes'], r['file']))
        if args.json:
            print(json.dumps(rows[:args.top], indent=2))
            return 0
        flagged = sum(1 for r in rows if r['slop_score'] >= 25 or r['em_dashes'] > 0)
        print(f'Scanned {len(rows)} native posts | flagged={flagged} | clean={len(rows) - flagged}')
        print(f'{"SCORE":>5}  {"EM—":>3}  {"SLOP":>4}  {"BURST":>5}  {"WORDS":>5}  FILE')
        for r in rows[:args.top]:
            hits = sum(c for _, c in r['slop_words']) + sum(c for _, c in r['slop_phrases'])
            print(f'{r["slop_score"]:5d}  {r["em_dashes"]:3d}  {hits:4d}  {r["burstiness"]:5.2f}  {r["words"]:5d}  {r["file"]}')
        return 0

    draft = Path(args.paths[0])
    transcript = Path(args.paths[1]).read_text(encoding='utf-8') if len(args.paths) > 1 else None
    res = analyze_post(draft, transcript, max_added_pct=args.max_added)
    if args.online:
        prose = strip_non_prose(split_front_matter(draft.read_text(encoding='utf-8'))[1])
        res['online'] = {
            'pangram': call_pangram(prose),
            'gptzero': call_gptzero(prose),
        }
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f'file={res["file"]} words={res["words"]} slop_score={res["slop_score"]}/100 burstiness={res["burstiness"]} em_dashes={res["em_dashes"]}')
        if res['slop_words']:
            print('SLOP_WORDS:', ', '.join(f'{w}x{c}' for w, c in res['slop_words']))
        if res['slop_phrases']:
            print('SLOP_PHRASES:', ', '.join(f'"{p}"x{c}' for p, c in res['slop_phrases']))
        if res['word_lock']:
            wl = res['word_lock']
            print(f'WORD_LOCK: {wl["exact_match_pct"]}% exact ({wl["added_pct"]}% new = {wl["added_count"]} words: {wl["added_words"]}) -> {"PASS" if wl["pass"] else "FAIL"}')
        for qf in res['quote_fails']:
            print('QUOTE_FAIL:', qf)
        print('VERDICT:', 'PASS' if res['pass'] else 'FAIL')
    return 0 if res['pass'] else 1


if __name__ == '__main__':
    sys.exit(main())
