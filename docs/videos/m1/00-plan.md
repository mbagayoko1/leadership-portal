# Self-Awareness & Personal Brand: video production plan

French: **Connaissance de soi et image personnelle**. Module `m1`, free course.

> Generated from [source.txt](source.txt) by `npm run videos:build`. Shared assets and settings: [series kit](../series-kit.md). Prompt: [module-video-tutorials.md](../../../prompts/module-video-tutorials.md).

## Lessons

| # | Lesson | Leçon | EN | FR | Scenes | Script |
|---|---|---|---|---|---|---|
| 1 | What this module is about | De quoi parle ce module | 2:00 | 2:05 | S1 | [m1-01-what.md](m1-01-what.md) |
| 2 | Internal and external self-awareness | Connaissance de soi interne et externe | 1:43 | 1:56 | S2 | [m1-02-c0.md](m1-02-c0.md) |
| 3 | The Johari window | La fenêtre de Johari | 1:58 | 2:04 | S3 | [m1-03-c1.md](m1-03-c1.md) |
| 4 | Core values | Valeurs fondamentales | 1:48 | 1:51 | S4, S5 | [m1-04-c2.md](m1-04-c2.md) |
| 5 | Situation, behaviour, impact (SBI) | Situation, comportement, impact (SCI) | 1:53 | 2:09 | S6 | [m1-05-c3.md](m1-05-c3.md) |
| 6 | Personal brand | Marque personnelle | 2:05 | 2:16 | S7 | [m1-06-c4.md](m1-06-c4.md) |
| 7 | Worked examples | Exemples commentés | 3:16 | 3:34 | S8, S9, S10 | [m1-07-examples.md](m1-07-examples.md) |
| 8 | Step-by-step practice | Pratique pas à pas | 2:46 | 2:42 | none | [m1-08-steps.md](m1-08-steps.md) |
| | **Total** | | **17:29** | **18:37** | 10 clips | |

## Assets this module needs

- Characters: CHAR-AMINATA, CHAR-ARJUN, CHAR-TOMAS, CHAR-LEILA, plus extras as described in each scene
- Places: LOC-WORKSHOP, LOC-OFFICE, LOC-MEETING
- Slide masters, voice and music from the series kit.

## Scene clips

| Clip | Lesson | Length | Who | Where |
|---|---|---|---|---|
| S1 | 1 | 8 s | CHAR-AMINATA, extras (workshop participants) | LOC-WORKSHOP |
| S2 | 2 | 9 s | CHAR-ARJUN | LOC-OFFICE |
| S3 | 3 | 8 s | CHAR-TOMAS, extras (five team members) | LOC-MEETING |
| S4 | 4 | 8 s | CHAR-LEILA | LOC-OFFICE |
| S5 | 4 | 8 s | CHAR-LEILA, her manager (woman in her 50s) | LOC-OFFICE |
| S6 | 5 | 9 s | CHAR-TOMAS, extras (four colleagues) | LOC-MEETING |
| S7 | 6 | 8 s | extras (four colleagues), an empty chair | LOC-MEETING |
| S8 | 7 | 8 s | CHAR-AMINATA, extras (workshop participants) | LOC-WORKSHOP |
| S9 | 7 | 10 s | CHAR-AMINATA, extras (workshop participants) | LOC-WORKSHOP |
| S10 | 7 | 9 s | CHAR-ARJUN, extras (five team members) | LOC-MEETING |

## Production order

1. **Series kit** (first module only): slide masters, character sheets and place images, voice choice, sting.
2. **Scene clips:** generate each clip in the table above (draft, then 1080p) and keep the best take.
3. **Slides:** build each lesson's slides from the Slide column, in both languages.
4. **Voice-over:** record or generate each script, one file per lesson and language.
5. **Edit:**
   - lay the voice first, then slides and clips on top, following the Time column
   - add on-screen text and the burned-in subtitles
   - export `.vtt` captions
6. **Check each video:**
   - the length is within about 10% of the plan
   - text is readable on a phone
   - no text or logos appear in the generated footage
   - subtitles match the voice
   - the end card carries the AI credit
7. **Upload** to YouTube as unlisted, with captions and the chapter list.
8. **Send back** the YouTube ID and real length of each lesson and language. They go into `src/tutorials.js`, using [entries.json](entries.json), and the videos appear in the module guide.
