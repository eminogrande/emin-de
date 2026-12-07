---
title: "Why I Started Writing Articles With My Voice"
seo_title: "Why I Started Writing Articles With My Voice | emin.de"
description: "Dictating a 6-minute voice note instead of letting AI finish bullet points, backing my claims with research, and publishing the raw transcript."
date: 2026-11-29
updated: 2026-12-07
lang: en
translations: {}
category: agents-ai
format: essay
author: emin
provenance: transcript
ai_assisted: true
reviewed_by_human: true
tags: ["writing", "voice", "ai-slop", "watermarking", "model-collapse", "provenance", "workflow"]
source_links:
  - { title: "Shumailov et al., AI models collapse when trained on recursively generated data (Nature 631, 2024)", url: "https://doi.org/10.1038/s41586-024-07566-y", note: "Shows recursive training on synthetic outputs degrades distribution tails and model quality." }
  - { title: "Dathathri et al. (Google DeepMind), Scalable watermarking for identifying large language model outputs (Nature 634, 2024)", url: "https://doi.org/10.1038/s41586-024-08025-4", note: "SynthID-Text evaluated across ~20 million live Gemini responses." }
  - { title: "Kirchenbauer et al., A Watermark for Large Language Models (ICML 2023)", url: "https://arxiv.org/abs/2301.10226", note: "Statistical green-list/red-list token watermarking for detecting LLM text." }
  - { title: "Emi & Spero (Pangram Labs), Technical Report on the Pangram AI-Generated Text Classifier (2024)", url: "https://arxiv.org/abs/2402.14873", note: "Classifier trained with synthetic mirrors; reports 38x lower error rates and no non-native English penalty." }
  - { title: "Ahrefs, What Percentage of New Content is AI-Generated? (2025)", url: "https://ahrefs.com/blog/what-percentage-of-new-content-is-ai-generated/", note: "900,000 new English webpages analyzed: 74.2% include AI content (71.7% mixed, 2.5% pure AI, 25.8% pure human)." }
  - { title: "Graphite, More Articles Are Now Created by AI Than Humans (2025, updated with data to Q1 2026)", url: "https://graphite.io/five-percent/more-articles-are-now-created-by-ai-than-humans", note: "Common Crawl tracking: AI-written articles passed human-written ones in November 2024. The page now points to a newer study with data to Q1 2026, about 3 points lower, so roughly level." }
  - { title: "Graphite, How Does AI-Generated Content Perform in Search and Answer Engines? (2025)", url: "https://graphite.io/research/ai-content-in-search-and-llms", note: "86% of articles ranking in Google Search are human-written, 14% are AI-generated." }
  - { title: "Ahrefs, AI-Generated Content and Google Rankings Study (2025)", url: "https://ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings/", note: "600,000 top-ranking pages: the correlation between a page's AI share and its ranking position is 0.011, effectively zero." }
  - { title: "Radford et al. (OpenAI), Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, 2022)", url: "https://arxiv.org/abs/2212.04356", note: "Open-weights speech recognition trained on 680,000 hours of multilingual audio, runnable locally." }
  - { title: "PROUD Magazine Berlin", url: "https://proud.de", note: "Berlin print magazine, archived in the German National Library." }
  - { title: "PROUD Magazine Archive on Issuu", url: "https://issuu.com/proud", note: "Digital issue archive from Berlin print runs." }
tldr:
  - "I didn't enjoy to read my own writing anymore. And obviously others also didn't."
  - "The output I generate is partially AI generated and therefore also loses in value."
  - "Whenever I try something that requires deep thought and some personal touch, I cannot use artificial intelligence."
  - "I look at them a little bit from the eyes of an opinionated piece mixed with facts."
  - "I definitely want that it does not change my words."
  - "Not try to make it sound like a native, because I am not."
  - "Together with this article I will also publish the full transcript."
basically:
  ai-slop-caught-up-on-me: "I didn't enjoy to read my own writing anymore. And obviously others also didn't."
  synthetic-content-loses-value: "The output I generate is partially AI generated and therefore also loses in value."
  creative-feel-vs-code: "Whenever I try something that requires deep thought and some personal touch, I cannot use artificial intelligence."
  opinion-backed-by-sources: "I look at them a little bit from the eyes of an opinionated piece mixed with facts."
  rearrange-without-rewriting: "I definitely want that it does not change my words."
  keep-my-non-native-voice: "Not try to make it sound like a native, because I am not."
  from-hand-transcripts-to-open-proof: "Together with this article I will also publish the full transcript."
  by-the-numbers: "What the cited studies say about AI-written content, detection and local transcription."
  raw-transcript: "The speech-to-text transcript of the recording, as it came out."
---

## AI slop caught up on me

This is the first article I've written with voice. I really do like writing, but over the past years, AI slop even caught up on me. I started to only write a few bullet points and let AI finish the job. But what happened is that I didn't enjoy to read my own writing anymore. And obviously others also didn't. So writing became more an engine for search engine optimization, or being indexed and found for certain facts and words for all those crawlers crawling the web and filling up the content for ChatGPT, Gemini and co.

## Synthetic content loses value

The problem in all of this is that the output I generate is partially AI generated and therefore also loses in value. It starts poisoning the models to this degree that big labs started to fingerprint text the same way like they fingerprint code. Google is the one that published how it does it in production, with SynthID-Text on Gemini ([Nature 2024](https://doi.org/10.1038/s41586-024-08025-4)), and the idea itself comes out of research like [Kirchenbauer et al., ICML 2023](https://arxiv.org/abs/2301.10226). The idea of that fingerprinting is that a crawler from one of the studios identifies if this is genuine, new and authentic human generated content or if it's synthetic content. That is the idea. No outsider can do that reliably today. Pangram, one of the better detectors, reports 38 times lower error rates than the tools it was tested against ([Pangram technical report, 2024](https://arxiv.org/abs/2402.14873)). The issue in synthetic content is that even though we might think it works for now, we still believe that training our models on synthetic content, content they generated themselves, doesn't make them smarter and in the worst case, even destroys the training set in a degree that it gets worse ([Shumailov et al., Nature 2024](https://doi.org/10.1038/s41586-024-07566-y)).

## Creative feel vs code

Also, what happened to me over the past few years is that I started to get into an iterative loop, especially in text or presentations or anything creative. In code, when I produce an app, I often focus on what's right and wrong, what's true and false, if it's working or not working, at least in the back-end. The moment where it comes to front-end, and I'm trying to translate what's in my mind into a user interface, it just always fails. I never get a result that I'm totally happy with. And I think this is the same with other creative processes, where you need a combination of senses, where you need to understand how it feels to go through the user interface, and where you get stuck or what looks aesthetic and what doesn't. The same is obviously with AI-generated music, AI-generated text, and even an AI-generated pitch deck. So whenever I try something that requires deep thought and some personal touch, I cannot use artificial intelligence.

## Opinion backed by sources

So here I am trying something new. I am going to let AI transcribe everything I say here, and then I will ask AI to please correct my grammar, punctuation, and so on. What I will also ask is to find sources and resources that prove my points and link to articles, research, and places that put some weight on what I'm saying. I believe AI is great to write articles that are more defendable, and I look at them a little bit from the eyes of an opinionated piece mixed with facts, or at least mixed with other sources claiming the same. This makes every piece of work a little bit more like a small thesis that you have to present in school to your professors.

## Rearrange without rewriting

This is why I'm searching for ways, and this is one of my first tries to generate genuine input, keep it as close to myself and my words, and then extract interesting parts out of it for the post, the short on YouTube, and maybe also my other areas of work. I will ask the artificial intelligence to split my text in pieces, maybe even reorder without changing my words and my grammar, finding pieces that fit together into one paragraph. So just rearranging what I already have. Every paragraph and section, I want one very short quote that stands for itself and describes what's inside the paragraph, that I could use to post online, or as a headline for a short YouTube video, Instagram, TikTok video and comparable. I definitely want that it does not change my words or make myself more eloquent or something similar.

## Keep my non-native voice

This text now is dictated not in my mother tongue, but in English, meaning I will also publish it English first. And then I will ask it to make a translation that basically stays as close to the original as possible. Even if it sounds a little bit funny, I want it to choose the same words, the same style of sentences, and not try to make it sound like a native, because I am not. The same with this article, these are things that I definitely want to try and do, and I will publish everything and my skill and workflow. Because I really believe that, for example, if I now publish this in Swahili, in Turkish, in German for my mother, and in some other languages, actually that is something you couldn't do before AI.

## From hand transcripts to open proof

I also come from a time with [PROUD Magazine](https://proud.de) in Berlin, where we did lots of interviews, sometimes one hour long, that I had to transcribe by hand. These times are over, and now we have even locally running perfect help ([Whisper, Radford et al. 2022](https://arxiv.org/abs/2212.04356)) to actually take my audio clip and get the full transcript. Together with this article, I will also publish the full transcript just to show what the source was or is and the result. I will also publish my audio clip to see that the audio and the transcript actually fit to each other. I hope that this inspires others, and I hope it will also be seen as genuine human-made content and not synthetic one.

## By the numbers

| Metric | Value | Source |
| --- | --- | --- |
| Recording length | 6 min 23 sec | Stated in the recording |
| New English webpages with AI content | 74.2% (2.5% pure AI, 71.7% mixed) | [Ahrefs 2025](https://ahrefs.com/blog/what-percentage-of-new-content-is-ai-generated/) (900,000 pages) |
| New Common Crawl articles written by AI | Passed human-written ones in November 2024 | [Graphite](https://graphite.io/five-percent/more-articles-are-now-created-by-ai-than-humans) |
| Articles ranking in Google Search written by AI | 14% | [Graphite](https://graphite.io/research/ai-content-in-search-and-llms) |
| Live Gemini replies in the SynthID watermark test | ~20 million | [Google DeepMind, Nature 2024](https://doi.org/10.1038/s41586-024-08025-4) |
| Multilingual audio behind local Whisper ASR | 680,000 hours | [Radford et al. 2022](https://arxiv.org/abs/2212.04356) |

## Raw transcript

The speech-to-text transcript of the recording, as it came out:

> This is the first article I've read with voice. I really do like writing, but over the past years, AI slop even caught up on me. I started to only write a few bullet points and let AI finish the job. But what happened is that I didn't enjoy to read my own writing anymore. And obviously others also didn't. So writing became more an engine for search engine optimization or being indexed and found for certain facts and words for all those crawlers crawling the web and filling up the content for ChatGPT, Gemini and co. The problem in all of this is that the output I generate is partially AI generated and therefore also loses in value. It starts poisoning the models to this degree that big labs like ChatGPT, OpenAI and Trophic Cloud and many others started to fingerprint text the same way like they fingerprint code. The idea of that fingerprinting is that a crawler from one of the studios immediately identifies if this is genuine, new and authentic human generated content or if it's synthetic content. The issue in synthetic content is that even though we might think it works for now, we still believe that training our models on synthetic content, content they generated themselves doesn't make them smarter and in the worst case, even destroys the training set in a degree that it gets worse. So here I am trying something new. AI, because I am going to let AI transcribe everything I say here, and then I will ask AI to please correct my grammar, punctuation, and so on. What I will also ask is to find sources and resources that prove my points and link to articles, research, and places that put some weight on what I'm saying. I believe AI is great to write articles that are more defendable, and I look at them a little bit from the eyes of an opinionated piece mixed with facts, or at least mixed with sources, other sources claiming the same. This makes every piece of work a little bit more like a small thesis that you have to present in school to your professors. Also, what happened to me over the past few years is that I started to get into an iterative loop, especially when it comes to text or presentations or anything creative. In code, when I produce an app, I often focus on what's right and wrong, what's true and false, if it's working or not working, at least in the back-end. The moment where it comes to front-end, and I'm trying to translate what's in my mind into a user interface, it just always fails. I never get a result that I'm totally happy with. And I think this is the same with other creative processes, where you need a combination of senses, where you need to understand how it feels to go through the user interface, and where you get stuck or what looks aesthetic and what doesn't. The same is obviously with AI-generated music, AI-generated text, and even an AI-generated pitch deck. So whenever I try something that requires deep thought and some personal touch, I cannot use artificial intelligence. This is why I'm searching for ways, and this is one of my first try to generate genuine input, keep it as close to myself and my words, and then extract interesting parts out of it for the post, the short on YouTube, and maybe also my other areas of work. So this is now my first try, and I'm 6 minutes and 23 in, and my next step will be to have this transcribed, have it corrected, have it underlined with interesting research and links. I will ask the artificial intelligence to split my text in pieces, maybe even reorder without changing my words and my grammar, but removing dimensions or finding pieces that fit together into one paragraph. So just rearranging what I already have. Every paragraph and section, I want to come up with a basic little section. So one sentence that stands for itself and to describe what's inside the paragraph. I might rewrite them, but I will give this task also to an artificial intelligence. Maybe, or even better, if the AI just picks for every paragraph, one very short quote that I could use to post online, or as a headline for a short youtube video instagram tiktok video and comparable i definitely want that it does not change my words make me might make myself more eloquent or something similar this text now is dictated not in my mother tongue but in english meaning i will also publish it english first and then i will ask it to make a translation that basically stay as close to the original as possible even if it sounds a little bit funny i wanted to choose the same words the same style of sentences and not make it not try to make it sound like a native because i am not the same with this article um but these are things that i definitely want to try and do and i will publish everything and my skill and workflow because i really believe that for example if i now publish this in suahili in turkish in german for my mother and in some other languages actually that is something you couldn't do before ai i also come from a time with proud magazine in berlin proud.de where we did lots of interviews sometimes one hour long that i had to transcribe by hand also those these times are over and now we have even locally running perfect help to actually take my audio clip and get the full transcript together with this article i will also publish the full transcript just to show what the source was or is and the result i will also publish my audio clip to see that the audio and the transcript actually fit to each other and i hope that this inspires others and i hope it will also seen as genuine human-made content and not synthetic one
