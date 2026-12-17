// The single source of the About body. The page renders this through
// renderHtml(); the Markdown mirror returns the same string behind an H1.
// Bullets only: facts with one source link each, no prose biography.
import { AUTHOR_SAME_AS, CONTACT } from '../lib/site.mjs';

export function aboutMarkdown() {
	return `Emin Henri Mahrt. German-Turkish product engineer and founder, Berlin. In Bitcoin since 2012. I build self-custody and agent-payment infrastructure and write the long version here.

## Now

- CEO of Nurisoft Development OÜ, Tallinn. Team of three, as the [trust page](https://nuri.com/trust) states.
- Rebuilding [nuri.com](https://nuri.com) as a self-custody Bitcoin wallet: passkey PRF keys we never store, MuSig2 2-of-2 with a co-signature that decays on a 77-day timelock, offline [recovery tool](https://github.com/nuri-com/local-nuri-prf-passkey-recovery-tool). Not a bank.
- Agent payments: x402 pay-per-call access, MCP servers, and sites legible to both crawlers and agents.

## Before

- 2009 to 2014: co-founder and publisher of *proud*, a Berlin monthly, circulation 20,000 ([Fachzeitungen.de](https://www.fachzeitungen.de/zeitschrift-magazin-proud-magazine)), legal deposit [DNB 992028108](https://d-nb.info/992028108).
- 2013 to 2014: co-founder of Dropspot, news pushed to your phone near the place it was about. Axel Springer became a shareholder in 2014 ([BILD](https://www.bild.de/digital/smartphone-und-tablet/dropspot/app-zeigt-nachrichten-in-der-naehe-36168566.bild.html)). I left in April 2014.
- 2013 to 2016: co-founder and CTO of Abend, automated Facebook event ads. More than a thousand clubs and festivals used it ([The Hundert](https://web.archive.org/web/2020/https://the-hundert.com/startups/abend-the-berlin-facebook-event-promotion-startup)).
- 2017 to 2019: æternity COO, then CPO, then foundation board ([foundation blog](https://medium.com/aeternity-crypto-foundation/%C3%A6ternity-crypto-foundation-names-emin-mahrt-board-member-we-are-now-preparing-for-developer-f0f07b5cad86)). Governance, state channels, developer tooling.
- 2021 to 2022: Chief Product Officer at Börse Stuttgart Digital Exchange ([Bank Blog](https://www.der-bank-blog.de/geburt-dezentrales-finanzsystem/technologie/37690031/)).

## In the open

- [github.com/eminogrande](https://github.com/eminogrande).
- [Passkey PRF smartcard](https://github.com/nuri-com/nuri-passkey-prf-smartcard): Java Card applet that works as a FIDO2 authenticator and a Bitcoin co-signer, MIT licensed.
- The habit since the Room 77 days: run the thing, read the code, write down what happened.

## What others say about me

From Gemini, the AI assistant I use, paraphrased from our [public conversation](https://share.gemini.google/87l8bKJsINTO):

- Strips things down to the mechanics: WebAuthn PRF, MuSig2, Java Card applets, a rooted phone as a home server.
- Hides complex machinery behind simple interfaces; no patience for jargon or marketing fluff.
- Wide range: cryptography, payment rails, manual f/0.95 glass, vintage audio repair.
- Fair criticism: too many side quests at once, and sometimes hours engineering around what an off-the-shelf tool solves in five minutes.

Subjective AI assessment, paraphrased. AI can make mistakes.

## Talks

- CoinAgenda Europe 2018, Malta: [After the ICO: The New Rules of Governance](https://www.youtube.com/watch?v=qjCT2coz1o4).
- BlackSeaChain 2, Varna, 28 July 2018: [Governance](https://www.youtube.com/watch?v=h3aQeZT-C4I).
- æternity Universe One, Prague, September 2019: [The State of æternity Development](https://www.youtube.com/watch?v=WCvpL262CXQ).
- CAC22A, Frankfurt, 4 April 2022: [CeFi vs DeFi](https://www.youtube.com/watch?v=eDYt0Bynze8).
- More stages and interviews on the [talks page](/talks).

## Elsewhere

${AUTHOR_SAME_AS.filter((url) => /medium\.com|substack\.com|proud\.de/.test(url)).map((url) => `- [${new URL(url).hostname.replace(/^www\./, '')}](${url})`).join('\n')}
- Free speech: nothing here is censored. The rules are on the [principles page](/principles).

## Contact

${CONTACT.email} · [X](${CONTACT.x}) · [LinkedIn](${CONTACT.linkedin}) · [Signal](${CONTACT.signal})
`;
}
