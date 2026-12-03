# Nuvio-IN

![Providers](https://img.shields.io/badge/providers-20%20working-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

A curated Nuvio plugin repository focused on Indian (Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali), multi-audio, anime, and international streams.

All 20 providers included in `manifest.json` were verified inside a QuickJS-faithful sandbox against real movie and TV titles before release, with TMDB `api.tmdb.org` ISP fallback support and request timeout guards.

---

## Quick Start

### Add to Nuvio

1. Open **Nuvio -> Settings -> Plugins -> Add Repository**.
2. Paste the raw manifest URL:

```text
https://raw.githubusercontent.com/<user>/nuvio-in/main/manifest.json
```

*(If TMDB or provider domains are reset by Indian ISP DNS/TLS filtering, enable Private DNS such as `one.one.one.one` or `dns.adguard-dns.com`.)*

### Validate Locally

Requires Node.js (`>=20`, no npm dependencies needed):

```bash
node scripts/validate.mjs
```

---

## Providers (20)

| Provider | Languages | Types | Notes |
| :--- | :--- | :--- | :--- |
| **Bingr** (`bingr`) | EN, JA, HI, Multi | movie, tv | Fast multi-endpoint aggregator (24–27 streams in ~1.3–1.9s on tested titles) |
| **NetMirror** (`net77`) | EN, HI, TA, TE, ES, FR, DE, JA, Multi | movie, tv | Adaptive HLS across English, Hindi, Tamil, and Malayalam (~1.2–1.6s) |
| **Castle VIP** (`castle`) | HI, EN, TA, TE | movie, tv | Encrypted multi-audio streams for Bollywood, South Indian, and English titles (<1s) |
| **MovieBlast** (`movieblast`) | TE, HI, EN | movie, tv | Direct MP4/MKV streams across EN, HI, TA, and ML (~0.6–1.1s) |
| **HDHub4u** (`hdhub4u`) | EN, HI | movie, tv | Pingora search + HubCloud/PixelDrain resolver (`new17.hdhub4u.cl`, ~1.7–3.6s) |
| **Cinezo** (`cinezo`) | HI, EN, TA, TE | movie, tv | VidNest + ScreenScape backend multi-audio up to 4K (~11–12s) |
| **HDMovie2** (`hdmovie2`) | HI, EN | movie | Bollywood & Hindi-dubbed HLS playlists (`hdmovie2a.asia` / `hdm2.biz`, ~1.4–2.1s) |
| **HiCine** (`hicine`) | HI, EN | movie, tv | Direct `hicine.biz` JSON API across EN, TV, HI, TA, and ML (~1.6–10.3s) |
| **HiStream** (`histream`) | HI, EN, TA, TE, KO, JA | movie, tv | Player network for Bollywood, South Indian, K-Drama, and English (~11–14s) |
| **MoviesDrive** (`moviesdrive`) | EN, HI, BN, TA, TE | movie, tv | Direct `new5.moviesdrive.cyou` + HubCloud/PixelDrain streams (~2.6–4.2s) |
| **Nxsha** (`nxsha`) | EN, HI | movie, tv | Pure-JS AES/MD5 `nxsha.space` backend across all 5 tested languages/types (~1.5–3.2s) |
| **RiveStream** (`rivestream`) | HI, EN, TA, TE, UR, ML, BN | movie, tv | Multi-server TMDB catalog for movies & TV (~11–12s) |
| **ScreenScape** (`screenscape`) | HI, EN, TA, TE, KO, JA | movie, tv | Multi-audio 4K/HD server aggregator (~11–13s) |
| **SSR Movies** (`ssrmovies`) | HI, EN | movie, tv | Dual-audio Hindi/English mirrors (`ssrmovies.surf`, ~14.7s) |
| **Vidbox** (`vidbox`) | HI, EN, TA, TE, UR, ML, BN | movie, tv | Multi-language TMDB catalog backed by Nxsha servers (~13.7s) |
| **Cinejoy** (`cinejoy`) | EN | movie, tv | Adaptive HLS up to 2160p with subtitles (`cinejoy.pk`, ~2.8–4.6s) |
| **VidNest** (`vidnest`) | EN, HI, TA, TE, JA, ES | movie, tv | Pure-JS SHA256/AES-GCM HLS & direct streams (~9.4–10.2s) |
| **MovieLinkBD** (`movielinkbd`) | EN, HI, TA, TE, BN | movie, tv | Direct MP4/HLS streams for South Asian & Hollywood titles (~4.5–5.7s) |
| **Play4u** (`play4u`) | EN, HI, TA, TE, ML, KN | movie, tv | Multi-dubbed 1080p+ HLS streams (`play4u.org`, ~0.7s) |
| **Vidlink** (`vidlink`) | EN | movie, tv | Fast encrypted TMDB API HLS streams (~0.35–0.86s) |

---

## Project Layout

```text
nuvio-in/
├── LICENSE
├── README.md
├── manifest.json
├── providers/
│   ├── bingr.js
│   ├── castle.js
│   ├── cinejoy.js
│   ├── cinezo.js
│   ├── hdhub4u.js
│   ├── hdmovie2.js
│   ├── hicine.js
│   ├── histream.js
│   ├── movieblast.js
│   ├── movielinkbd.js
│   ├── moviesdrive.js
│   ├── net77.js
│   ├── nxsha.js
│   ├── play4u.js
│   ├── rivestream.js
│   ├── screenscape.js
│   ├── ssrmovies.js
│   ├── vidbox.js
│   ├── vidlink.js
│   └── vidnest.js
└── scripts/
    └── validate.mjs
```

---

## Known Dead / To Revisit

These 14 providers failed or returned empty across all tested queries during the 2026-12-03 audit and were excluded from the release manifest:

| Provider ID | Status | Failure Reason |
| :--- | :--- | :--- |
| `allmovieland` | Upstream error | `ECONNRESET` / HTTP `403` on `allmovieland.io` (Cloudflare / TLS blocks on active mirrors) |
| `cinemacity` | Upstream error | HTTP `403` on `cinemacity.cc` |
| `cinestream` | Upstream error | 0 streams on primary queries; HTTP `429` rate limiting on `webstreamr.hayd.uk` |
| `fibwatch` | Upstream error | HTTP `403` on `fibwatch.art` |
| `hindmoviez` | Upstream error | HTTP `404` on `badboysxs-morpheus.hf.space` (newer domains gated behind URL shorteners) |
| `katmoviehd` | Empty | Returned 0 streams without HTTP errors (title/domain/parser mismatch) |
| `kmmovies` | Upstream error | HTTP `404` on `kmmovies.beer` |
| `mallumv` | Upstream error | `ECONNRESET` on `mallumv.gay` (`mallumv.fit` `ENOTFOUND`) |
| `moviebox` | Empty | Returned 0 streams across tested API backends |
| `movies4u` | Empty | Returned 0 streams (`movies4u.fans` / `.build` placeholder or review pages) |
| `movieshubhd` | Upstream error | `ECONNRESET` on `www.movieshubhd.com` and HTTP `523` on `new.vidnest.fun` |
| `pikahd` | Upstream error | 0 streams; `ECONNRESET` / HTTP `302` on `new5.gdflix.io` |
| `videasy` | Upstream error | `AbortError` timeout against `api.videasy.net` |
| `zenix` | Upstream error | HTTP `403` on `embed.vidrift.in` |

---

## Credits

Providers in this repository are maintained/adapted from open community Nuvio plugin projects:

- **ModFlix Team** — `bingr`, `net77`, `castle`
- **TJ-Plugins (`Skywave22`)** — `cinezo`, `histream`, `rivestream`, `screenscape`, `ssrmovies`, `vidbox`
- **Eclipsia** — `hdhub4u` (`qyrvaen`), `hicine` (`solunix`), `moviesdrive` (`vornix`), `nxsha` (`tyvrel`), `cinejoy` (`fendrix`), `vidnest` (`quinox`), `movielinkbd` (`jhaeros`), `play4u` (`phraxis`), `vidlink` (`haylox`)
- **Nuvio Team (`NuvioPlugin_AiO`)** — `movieblast`
- **Kabir** — `hdmovie2`

---

## Disclaimer

These plugins query publicly accessible third-party websites and streaming endpoints that may go offline, change domains, or fail at any time. This repository does not host, store, or distribute any media files. Use at your own risk and comply with your local laws.
