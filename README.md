# VĀṆĪ / SVARA LAB

## Live demos

| Experience | GitHub Pages | Offline source |
| --- | --- | --- |
| VĀṆĪ / Svara Lab — Sanskrit voice, articulation and vocal scene | [Launch VĀṆĪ](https://aggredicus.github.io/Svara-Lab/) | [index.html](./index.html) |
| Svara Play v1.8 — Mobile Flow, rāga, tāla, Sanskrit keyboard and Gāyatrī library | [Launch Svara Play](https://aggredicus.github.io/Svara-Lab/studio/) | [studio/index.html](./studio/index.html) |

These Pages paths correspond to the two applications on `main`; deployment availability may vary. If a hosted page is unavailable, download its HTML source and open it locally (retain the studio directory for companion data). See [Studio documentation](./studio/README.md) for release history.


Offline, touch-first Sanskrit formant synthesizer and two-thumb gesture composer.

## Vocal Scene — editable looping piano roll (2026-12-12)

Open **♫ Scene** to load an original eight-beat mantra, svara ascent, or pitch-glide study. Press **Loop** to hear the on-device voice and watch the synchronized playhead. Drag note blocks horizontally for timing and vertically for pitch; drag the right edge for length. Choose **Pitch draw** and drag along the selected note to change its five interpolated bend anchors (±200 cents). Double-click empty grid space to insert a vowel note, or use **＋ Note** on touch devices. The note inspector supports editable Sanskrit/IAST lyrics, MIDI pitch (48–71), beat and length, and shows the parsed phonemes. The PCM waveform lane fills as the engine renders notes.

Edits do not restart the transport: pitch and curve changes retune sounding notes using Web Audio detune; new note triggers are rendered with pitch curves inside the source/filter oscillator, preserving vowel formant centers. Timing, duration and lyric edits affect upcoming note triggers. Deleting a sounding note fades it out. BPM changes preserve beat phase; already sounding durations are not rescaled. Loading a demo or importing typed Sanskrit replaces the scene and stops the current loop. The scene supports up to 24 notes, quarter-beat snapping, browser-local persistence and JSON export. Use **From typed text** to turn up to 16 parsed Sanskrit syllables into a starter melody.

No online voice models, recordings, dependencies or uploads are used. This is an experimental synthesized Sanskrit voice, not an Audimee-quality neural singer or arbitrary-language lyrics engine. Live detune of a currently sounding buffer can temporarily alter formants and duration; the next trigger is rendered at the edited pitch. The waveform lane displays rendered PCM amplitude, not a microphone recording. There is no scene JSON import or scene WAV export in this version.

Regression: `node qa/2026-12-12/test_live_scene.mjs` exercises actual inline source and DSP with a simulated DOM and Web Audio clock. The 23 checks cover score bounds, curve interpolation, finite/nonzero PCM, scheduling, active detune, edits, phase-preserving tempo, stopping and persistence. Browser rendering, mobile interaction, subjective vocal quality and existing full browser regression suites require separate verification.

## Articulation Studio — timed anatomy and contrast synthesis (2026-11-13)

**◎ Voice** is the default home screen and retains the existing compact Sanskrit keyboard under **⌨ Type**. The sagittal human head, teeth, palate, nasal cavity, tongue, velum, epiglottis, pharynx, larynx and vocal folds are redrawn as an original SVG (no licensed anatomical image copied). Its geometry is an **anatomically informed instructional approximation**; it is **not scaled or registered from an individual human CT/MRI scan**.

Tap any of the 25 Sanskrit varga consonants. An audio-clock-driven gestural score animates the tongue, labial closure, velum, visible glottal opening and oral/nasal airflow through stop closure, burst, aspiration and following vowel. The **⇄ Compare** button alternates a consonant with its adjacent voicing/aspiration contrast; nasals compare with the corresponding voiced stop. Vowels adjust tongue height/backness in the visualization. The tracing waveform is read from Web Audio's analyser.

A revised deterministic **on-device source/filter speech renderer** now uses spectral burst-place differences (velar, palatal affricate, retroflex, dental, bilabial), weak prevoicing for voiced stops, aspiration duration, breathy/murmured voicing for voiced aspirates, nasal place-dependent resonances with approximate antiresonances, and consonant-to-vowel formant transitions. The audio and SVG share timing metadata. This intentionally remains an *acoustically informed model*, not a physically calibrated simulation, native-speaker reference recording, or production-quality Sanskrit TTS. **Listening validation with Sanskrit experts is essential** before teaching precise pronunciation.

All source remains a **single offline index.html** without remote runtime dependencies, user uploads or analytics. The user-provided image concept was treated as a visual reference; the shipped anatomical SVG is independently authored. CHIMERA Vocal Synth remains an architectural reference; neither its Rust FDTD engine nor its external assets are bundled.

**Automated checks:** `node qa/2026-11-13/test_articulation.mjs` and `node qa/2026-11-13/test_phoneme_dynamics.mjs`. A CI-only Playwright/Chromium mobile test exercises live geometry, audio, comparison and 390px viewport. Tests cannot verify native pronunciation authenticity.

Sources, licensing, phonetic choices, limitations and upgrade plans: [CHIMERA integration report](docs/CHIMERA_ARTICULATION_INTEGRATION.md).

## Quick start

Open **[index.html](./index.html)** in a modern browser. No account, network access, build step, installation, or package manager is needed. The audio engine needs a user tap to start in many browsers. For GitHub Pages, deploy the repository root on the default branch after reviewing and merging this release.

## What is included (v1.2)

- **Compose**: editable Devanāgarī field, paste/type Sanskrit text, IAST transliteration, two-thumb consonant/vowel flick keyboard, conjunct joining, undo and text export.
- **Play text**: render typed Devanāgarī or IAST to an experimental offline consonant-and-vowel audio sequence; play, stop, change pace and export one WAV.
- **Perform**: 14 Sanskrit vowel pads, expressive pitch/intensity XY controller, hold/latch sustain, optional MIDI keyboard input.
- **Shape**: live voice presets, envelope, formants, source settings, and adjustable synthesis controls.
- **Export**: batch WAV/ZIP sample generation, sampler loop metadata and patch presets.
- **Help**: built-in usage guide for typing, gesture chords, playback, sustain, shaping and export.

### Two-thumb gestures

Tap a consonant-family key with one thumb and a vowel-family key with the other. Swipe up/down/left/right from a key for related letters. The direction compass is revealed during interaction rather than printed over crowded key faces. Use **JOIN (्)** to make conjuncts; independent vowels and dependent vowel signs are handled in the composer.

### Voice performance

Press and hold **HOLD VOICE** to sustain. Move on the XY area while holding for pitch bend (X) and loudness intensity (Y), or use the fixed controls at the bottom. Other knobs remain usable during sustain. The fixed size of the gate and its labels avoids nearby layout movement.

## Technical limitations

**This is an experimental sound instrument, not a native-speaker-validated Sanskrit TTS engine.** Vowels use formant synthesis. Text speech assembles approximate consonant transients/noise/nasals and vowels; natural coarticulation, prosody, Vedic pitch accents, consonant aspiration distinctions and phonetic precision are incomplete. The sound may be robotic by design. Vedic accents are not interpreted in the text speech output. Sampler-style pitch bending may shift formants. Use native-speaker comparison before linguistic publication.

### Privacy and security

The default experience runs entirely on-device. No analytics, audio upload, cloud APIs or third-party JavaScript dependencies. Typed text is stored locally in the browser for convenience (clear the text and/or site data to remove it). Downloaded WAV/ZIP exports stay on your device unless you share them.

## Validation

Browser regression checks passed **48/48** across 390px mobile and 1440px desktop viewports. Checks covered text editing, Devanāgarī and IAST parsing, consonant conjuncts (e.g., कृष्ण), visarga, synthesis bounds, playback, voice source continuity, hold-button dimensions/label stability, WAV header integrity, Help panel, mobile overflow and JavaScript errors. See [QA.md](./QA.md). Validation does not replace ear testing on Android/iOS devices.

## License

GNU General Public License v3.0. See [LICENSE](./LICENSE) for terms.

## Consonant recovery (v1.4)

The interactive consonant keyboard now auditions consonants through the local phrase PCM renderer (a short consonant + inherent-a sample), and swipes reliably select a directional alternative. The touch handler records movement, handles pointer release outside its key, and uses last-known coordinates when release locations are unavailable. A direction with no assigned consonant produces **no letter** rather than accidentally selecting the key center. A **Letter map** reveals all available gestures, and the **Test every consonant** button checks all 34 traditional/extended Sanskrit consonants for proper glyphs, transliteration, and nonzero synthetic audio. Original left-consonants/right-vowels is preserved; switch on *InScript-inspired hands* for the standard-like vowel-left/consonant-right arrangement. This is NOT identical to the 101-key desktop InScript layout.

**QA:** 12 synthetic persona/viewport sessions × 45 automated assertions each = 540/540 checks. Browser-generated real multi-touch sequence produced `का`, rightward KA swipe produced `घ`, and in-browser DSP/WAV/ZIP integrity remained 15/15. Synthetic audio accuracy and real-device touch ergonomics are not validated by people. See [v1.4 QA review](./qa/2026-10-26/CONSONANT_AUDIT_v1.4.md) and [C-DAC InScript reference](https://cdac.gov.in/index.aspx?id=print_page&print=mc_s_inscript).

## v1.5 — recorded-audio feedback response

A user-supplied WAV revealed metallic, repetitive consonant speech. The source-code audit also found double-trigger risk in live consonant preview. **Single-shot audition now begins only after releasing a chosen consonant**; a consonant+vowel chord rapidly entered on both thumbs is coalesced into one utterance. Transitions use short gain fades; consonants have modest articulation-family spectral differences but remain robotic approximations.

The Consonant Atlas now opens by default and its **34 buttons** directly type or audition each character. Use **Practice** to audition without filling the text box; use the **Conjunct Builder** for examples such as क्ष = क् + ष. Existing flick keys still work. See [the v1.5 audio audit](./qa/2026-10-26/AUDIO_INPUT_AUDIT_v1.5.md).

Testing: 60/60 responsive/gesture/audio checks, 34/34 direction mappings, 1 native-browser touch swipe with exactly one sound source start, and 15/15 engine tests. **Actual phone touch comfort, phonetic realism and acoustic quality are not validated.** No user recording is published.

## Responsive Cockpit 1.6

The online-ready `index.html` now provides a **no-page-scroll active studio**: Type (two-thumb keyboard + text speech), Play (vowel pads + XY expression), Shape (nine knobs or formants), Export (samples or paged QA), Help (six topical lessons), and Home. The 34-consonant atlas and conjunct examples appear as a full-stage overlay; infrequently used settings stay accessible through in-stage menus. The original synthesis engine, patch loader, and WAV exporter remain operational.

**Validation:** 122/122 automated functional tests passed in five viewport profiles, plus 15/15 built-in audio integrity tests. Nine viewport sizes checked for page overflow. See [responsive QA](./qa/2026-10-26/RESPONSIVE_COCKPIT_v1.6.md). Chromium only; physical device, Safari/WebKit and Firefox checks remain outstanding.

**Privacy:** The public repository contains only the generic synthesizer. Any personalized voice calibration remains in a separate **private local HTML** provided directly to its owner, not in `index.html` or GitHub history.

## Mobile keyboard control (v1.7)

In **Type**, the **Phone keys ON/OFF** switch lets touch devices keep the custom Sanskrit flick keyboard visible. OFF (touchscreen default) temporarily prevents editing the text field so the OS keyboard does not appear; ON restores typing and paste. On desktop, ON is the default. When the system keyboard reduces the visible viewport, the layout compacts without hiding the two Sanskrit thumb pads where space permits. The toggle has been regression-tested even while the composer retains focus and the simulated OSK is open.

See [Phone keyboard guide](./docs/KEYBOARD_GUIDE_v1.7.md), [v1.7 QA report](./qa/2026-10-27/QA_REPORT.md), and [reproducible Playwright keyboard test](./qa/2026-10-27/test_keyboard_public.py). Browser simulation is not a substitute for testing a real phone's installed keyboard. Speaker-reference data and personalized voice parameters remain outside the public repository.

## Svara Beat vocal score bridge

Open **Scene** and expand **Svara Beat vocal score**. Import a local
`SvaraVocalTrajectory` v1 file exported from Svara Beat's Research panel.
Choose any vowel, then Sing score; WAV exports the actual existing formant
synthesis with continuous cents and rests. Commanded F0 CSV exports the
pitch control reference, not acoustically measured ground truth. Use both
files in Svara Beat's paired or stress benchmark; the file stays local and
is not persisted. Clear removes the imported score and cached PCM.

The bridge supports up to 60 seconds, 20,000 points and 65–1100 Hz; split
longer songs into passages. The rendition is vowel-only, not lyric transcription,
voice cloning or validated singing. The original Scene editor is unchanged.
Run `node qa/2026-12-17/test_vocal_trajectory.mjs` for native renderer tests.
