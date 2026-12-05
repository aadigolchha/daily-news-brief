# daily-news-brief-agent

Every morning at 8am, the agent goes over headlines from a wide variety of news sources, covering politics, business, sports, tech/science, and more, and picks the stories that best match your specified interests. It reads the relevant articles and sends the summaries to your phone.

## Example

```
Did AI rediscover a cryptographic attack NSA had known since 2015?
The NSA announced new discoveries affecting some elliptic curve cryptography in use, not RSA. The author speculates this is a rediscovery of a weakness NSA has known since 2015, possibly enabling decryption of captured traffic, but this is unconfirmed opinion.
https://an.dywa.ng/ecc.html

Theoretical physicists brace for AI's impact
AI agents solved up to 86 percent of 50 unpublished theoretical physics problems, sometimes by catching expert errors. Physicists expect AI to transform their field, raising concerns about access and training but also opportunities for ambitious research.
https://www.sciencenews.org/article/theoretical-physics-ai-calculation

Chrome will stop trusting popular HTTPS certificates in March
Google's Chrome will stop trusting certification authority keys that use ECDSA P-256 on March 15, 2027, and sites whose certificate chains still rely on them will show a full-page warning. The change matters because about 27.5% of new TLS certificates issued in November 2026 relied on P-256 CAs, and Google is pushing toward post-quantum cryptography amid unconfirmed reports that P-256 may be broken.
https://arstechnica.com/security/2026/12/chrome-will-stop-trusting-popular-https-certificates-in-march/

BetterSPICE is a free, open-source SPICE circuit simulator
BetterSPICE lets engineers watch circuits run live, simulate microcontrollers, and import KiCad, LTspice, Altium and Multisim files. Its results match ngspice on 455 test circuits, helping engineers check designs before building.
https://bspicesim.com/

European Space Agency releases Gaia data, its most comprehensive census of the Milky Way yet
The European Space Agency released the first major batch of data from its Gaia spacecraft, which ended its mission in January 2025, covering 2.8 billion stars, thousands of possible exoplanets, and 23 dormant black holes. The data helps astronomers study how stars and planetary systems form and evolve.
https://www.smithsonianmag.com/smart-news/european-space-agency-unveils-unprecedented-catalog-of-stars-black-holes-and-potential-exoplanets-spotted-by-its-gaia-spacecraft-180989978/
```

## Run it

Needs [Node 24](https://nodejs.org) or newer, an Anthropic API key, and the [ntfy](https://ntfy.sh) app subscribed to a topic name you make up.

```bash
export ANTHROPIC_API_KEY=your-key
export NTFY_TOPIC=your-topic
npm install
npm run build
npm start
```

Leave it running and the brief goes out at 8 am Pacific. To get one right away, run `npm run dev` and ask it to send today's brief.

## Change what you get

List your interests in `agent/instructions/interests.md`, one topic per line.

The sources are in `agent/lib/sources.ts`. They cover tech, science, world news, politics, business, culture, sports, health and climate, and every one is a free feed whose articles load without a paywall. Add or remove a line to change them.

The time is in `agent/schedules/morning.md`.

## How it works

The main agent reads the headlines and picks up to seven candidates. It hands each one to a second agent, `reader`, which opens the article and writes a short summary. The readers run at the same time, and the main agent keeps the five best stories they could read.

Built with [eve](https://eve.dev).
