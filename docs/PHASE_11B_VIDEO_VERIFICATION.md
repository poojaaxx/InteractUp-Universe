# Phase 11B — automated walkthrough production and verification

Poojaa · 6 December 2026 (Asia/Kolkata). **Actual playable video produced**, not another recording plan. Owner authorized autonomous final capture, synthetic narration, editing and local submission preparation. No final Word document or external upload/sharing is performed.

## Final local deliverables

All five files are in ignored `tmp/competition-submission/`:

1. `InteractUp_Universe_Walkthrough_Poojaa.mp4`
2. `InteractUp_Universe_Subtitles.srt`
3. `InteractUp_Universe_Thumbnail.png`
4. `InteractUp_Universe_Narration.txt`
5. `InteractUp_Universe_Video_Production_Report.md`

The MP4 is captioned; the SRT is separately supplied. The thumbnail is an actual finished-video opening frame, not generated website imagery. Upload only the reviewed deliverables, never the `intermediate/` directory, which holds working tools, source takes and diagnostics. Nothing in this artifact folder is committed to Git. A clean clone will not contain these local files.

## Measured final media

| Property | Actual result |
| --- | --- |
| Duration | 405.000 seconds — 6:45 |
| Container / codecs | MP4 / H.264 video / AAC audio |
| Dimensions / aspect | 1920 × 1080 / 16:9 / square pixels |
| Frame rate / decoded video frames | 30 FPS constant / 12,150 |
| Audio | 48 kHz / stereo / 160 kbps target; voice-only |
| File size | 16,095,435 bytes / 15.35 MiB |
| SHA-256 | `089bcc08c2966438459e155793aea108a53fe432bfa01ca30712176d98e5935f` |
| English subtitle cues | 109 / non-overlapping / within video duration |
| Narration | 714 spoken words / 15 individually generated segments |

The approved 726-word foundation was retained in meaning, with the representative audience sentence changed from professional to founder to match the montage and the closing shortened from 30 to 18 words for a readable URL hold. The exact final spoken text is supplied in the narration TXT. Titles/subtitles/metadata use **Poojaa**. Synthetic speech is not Poojaa's actual recorded voice and no voice was cloned.

## Genuine content shown

| Video time | Content and real action |
| --- | --- |
| 00:00–00:20 | Live deployed Confluence sculpture; real goal changes; project and Poojaa attribution |
| 00:20–00:45 | Original-site review opportunity explained as an independent design response |
| 00:45–01:10 | Living Weave identity and actual static-artwork control, synchronized to narration |
| 01:10–01:35 | Confidence/connection/ideas goal controls and changed visual/context |
| 01:35–01:55 | Actual Students audience choice and homepage guidance |
| 01:55–02:25 | Constellation selection, related paths, directory/search, explicit save/review |
| 02:25–02:45 | Professionals, communities, Students and founders montage; six entrances established |
| 02:45–03:10 | Genuine Navigator generation and deliberate local plan save |
| 03:10–03:45 | Full unaccelerated 30-second practice; measured wall-clock completion 30,347 ms |
| 03:45–04:10 | Genuine earned Passport state, saved reference/plan, next action and reload |
| 04:10–04:30 | Institutional and company guides, verified-source and contact boundaries |
| 04:30–05:25 | Separate authenticated private local Supabase segment: navigation, save, plan, reload and stored prototype request |
| 05:25–05:50 | Labeled Chrome mobile emulation: homepage, menu, directory, real save and Passport |
| 05:50–06:30 | Animated explanatory architecture: public guest and private persistence paths separated |
| 06:30–06:45 | Original hero artwork in an editorial closing frame, Poojaa credit and live URL |

Public footage is from https://interact-up-universe.vercel.app. Project repository remains private at https://github.com/poojaaxx/InteractUp-Universe. Capture checkout: `9721ce8a526ad901a1cffffbd45e450134518c16`; application source is unchanged from verified `691c8fe5187741c5dcd88c4d436e77da831b85bb` (the focused compatibility application was introduced at `4d9edb0`). Source parity was checked; this phase is not a new deployment-source audit or website implementation.

## Capture, voice and editing pipeline

- Playwright drove installed headless Google Chrome and recorded genuine viewport video. Desktop footage is 1600 × 900 CSS pixels, device scale 1; mobile is 390 × 844, separate fresh guest session. Desktop 3D uses the automation environment's software GPU; this is not a new physical-device performance result. Playwright WebM capture is composed into the required 1080p/30 FPS output; no claim of native physical-camera 30 FPS is made.
- The connected public Students/Fluency save → review → Navigator → real timer → Passport/reload core uses actual activity in the same fresh guest context. Early hero/artwork and audience B-roll use genuine separate takes. No seeded achievement, mocked response, clock fast-forward or fabricated interaction is used.
- Private sign-in used an existing dedicated synthetic account in an **unrecorded** browser context. Authenticated cookie state was passed in memory into the recorded context; no authentication page, token URL, account-email page, environment file or provider dashboard was recorded. Passwords/session state were not saved as video artifacts. Reflections stayed closed.
- The private segment really confirmed account save/reload with an authenticated own-state HTTP 200 and matching saved reference/plan, then stored one synthetic prototype request. The newly created request was deleted through the existing ownership-bound application endpoint afterward. No counters were reset, no account identity was deleted and no existing unrelated data was cleared. The dedicated account's latest synthetic saved reference/plan remains. No request was sent to InteractUp.
- Narration: **Microsoft Edge `en-IN-NeerjaNeural`**, female Indian English, accessed through the free `edge-tts` utility. Only public project narration was sent to the online speech service, never credentials or account data. No paid API, account credit purchase, external paid media plugin or voice cloning was used. Windows SAPI David/Zira were inspected as fallbacks; no suitable local neural engine was already installed.
- Fifteen audio files permit timing each paragraph independently. Native per-segment speech rates were adjusted; the entire video was not accelerated. Technical names use pronunciation-friendly speech tokens (including Interact Up, Supa base, Ver sell, spelled GSAP and PostgreSQL), while captions retain correct written technology names.
- Python, Pillow, FontTools/Brotli and FFmpeg (via imageio-ffmpeg) produced editorial frames, title fades, architecture crossfades, restrained cuts, mobile composition, captions and the MP4. Existing Manrope/Source Sans 3 OFL fonts were converted locally for video use. No application dependency/source/style was changed; utilities live only under ignored artifacts. MoviePy was absent and unnecessary.
- Captions use neural word-boundary timestamps, mapped back to the punctuated final narration with explicit technology-name normalization. Non-overlap is validated. Burned-in captions occupy the outside lower band rather than website controls; the SRT provides a sidecar.
- Assets are actual approved website footage/artwork and original code-rendered editorial diagrams/titles, not fabricated screenshots or AI-generated photos/video. No music or third-party song is included.

Tool references: [Playwright video recording](https://playwright.dev/docs/videos), [edge-tts](https://github.com/rany2/edge-tts), [imageio-ffmpeg](https://github.com/imageio/imageio-ffmpeg), [local Faster Whisper](https://github.com/SYSTRAN/faster-whisper). Runtime/package versions and detailed logs are retained in ignored intermediate files; these production tools are not website features.

## Verification beyond rendering exit status

1. PyAV stream inspection (FFprobe-equivalent; FFprobe CLI was initially unavailable) verified the MP4 container, H.264/AAC, dimensions, square pixels, exact 405-second stream duration, constant 30 FPS, 12,150 video frames and a real audio stream. FFmpeg fully decoded the actual final video/audio without decode errors. Installed Chrome also played the actual local MP4 at 0, 195 and 402 seconds, with advancing playback time, correct dimensions/duration and no media error.
2. Black-frame detection found **zero** intervals at the recorded thresholds (duration ≥0.3s, pixel threshold 0.02, picture fraction 0.98). A 37-frame beginning/middle/end contact sheet and full-size critical private/mobile/architecture/closing frames are reviewed. No unintended blank or exposed credential was observed in that scoped review; it is not a claim that every frame was individually inspected by a human.
3. Artwork and timer pixel changes were measured inside the website area, excluding captions; capture assertions verify actual state changes and completion. Steady demand-rendered pages, the quiet real-time practice hold and the closing still are intentional, not failed interactions. Freeze detector reports are retained rather than blindly classifying every still as a defect.
4. Final audio analysis reports integrated loudness around −16 LUFS and a true peak safely below 0 dBFS; exact measurement is in the evidence excerpt below. No clipping/error was observed in measured decoding. All fifteen prescribed segment starts were checked against the actual rendered soundtrack using 20ms RMS envelopes; minimum source/finished correlation exceeds 0.9999. Local Faster Whisper tiny.en screened all narration segments and rendered-audio windows for intelligibility. Proper nouns can be mistranscribed by this small recognizer; ASR is not claimed as a human listening test or perfect phonetic certification. A clip-timestamp ASR diagnostic had misleading seek offsets; directly extracted rendered windows were used for alignment checks instead.
5. Subtitle cues are monotonic, non-overlapping and within the finished duration. Correct Poojaa spelling, source URL and private/mobile labels are checked in the presentation artifacts and reviewed frames. Visible-text guards checked private captures against the actual dedicated login/password values; none was present. The only visible contact email is reserved synthetic `walkthrough@example.com`, not a login identity or personal email.
6. Reviewed edits corrected recorder selectors/readiness assumptions, subtitle punctuation/overlap, fallback/narration timing, audience montage ordering, cropped title remnants, an unsupported arrow glyph replaced by readable ASCII separators, and final constant-FPS/sample-aspect-ratio assembly. These were production corrections, not fixes to the website; earlier diagnostics stay separate from final passing evidence.

### Actual audio analysis excerpt

```text
Summary:

  Integrated loudness:
    I:         -16.2 LUFS
    Threshold: -26.5 LUFS

  Loudness range:
    LRA:         3.3 LU
    Threshold: -37.2 LUFS
    LRA low:   -19.0 LUFS
    LRA high:  -15.7 LUFS

  True peak:
    Peak:       -4.3 dBFS
```

Evidence: `tmp/competition-submission/intermediate/` contains public/private/mobile/identity manifests, genuine timer/save events, narration metadata, source and rendered ASR checks, subtitle evidence, render/decode logs, `final-verification.json` and `final-review/`. Media hash above identifies the reviewed output. No secret values are included in this report.

## Public/private boundaries and remaining limits

The public deployment intentionally supports guest/local progress only; account signup, recovery and prototype storage are unavailable there. The private segment is labeled **Private development demonstration — Supabase backend** throughout, using the existing local application connected to the real development Supabase project. Neither segment claims official registration, enquiry forwarding, partnership, attendance, qualification, skill scoring or endorsement.

Mobile footage says **Mobile browser emulation**. Physical Windows/Chrome results are the owner's previously confirmed results, not newly performed by this automation. Physical mobile and actual Safari remain untested. This production phase makes no new security-certification or field-performance claim.

The video is technically complete for Poojaa's review and subsequent manual upload; no owner recording or editing is required. Official competition duration/file/AI-narration and asset rules still need owner confirmation. Synthetic voice/technical-name preference and the final export should receive the owner's review before external submission. No external upload/sharing, repository visibility change, SMTP, signup/security setting change, purchase, new major feature or Word submission is performed. The normal documentation push may activate existing CI/Vercel automation; no manual deployment or application change is initiated.
