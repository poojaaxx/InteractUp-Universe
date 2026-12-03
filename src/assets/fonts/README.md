# Self-hosted fonts

Acquired 3 December 2026 from Google Fonts for the approved Phase 4A typography. The original downloaded bytes are served locally through `next/font/local`; browsers and production builds do not fetch Google Fonts.

| File | Source | Bytes |
| --- | --- | --- |
| `manrope-latin.woff2` | [Google Fonts Manrope v23 Latin variable subset](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2) | 24,532 |
| `source-sans-3-latin.woff2` | [Google Fonts Source Sans 3 v20 Latin variable subset](https://fonts.gstatic.com/s/sourcesans3/v20/nwpStKy2OAdR1K-IwhWudF-R3w8aZQ.woff2) | 28,872 |

Requested normal variable weights 400–700 using the Google Fonts CSS2 API. These Latin subsets cover the current English interface; other scripts require a separately reviewed font/subset strategy rather than claiming comprehensive language coverage.

Retain `Manrope-OFL.txt` and `SourceSans3-OFL.txt` with these distributions. License sources: [Manrope OFL](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt), [Source Sans 3 OFL](https://github.com/google/fonts/blob/main/ofl/sourcesans3/OFL.txt). No font files were AI-generated or manually modified.
