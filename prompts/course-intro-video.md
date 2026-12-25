# Prompt: AI introduction video for a course

A reusable prompt that plans a **60–90-second introduction video** for one
online course in the catalogue, in English and in French: the script, the
shot list, the image prompts for the characters and places, the video
prompts, the voice-over, subtitles, the edit, and the file to put on the
course page.

**How to use it:** copy everything below the line into Claude (or any capable
AI model), fill in the `Course` block, and send. Run it once per course. The
first run also produces the **shared assets** (characters and places) that
every later course reuses; on later runs, paste those assets back in and say
"reuse the shared assets".

**Decisions built into this prompt** (change them here if you disagree):

1. **Real-looking scenes and a voice-over, no AI presenter by default.** The
   video shows fictional professionals at work in realistic places while a
   narrator speaks. A synthetic face speaking to camera is easily taken for a
   real person and ages quickly; scenes plus voice do not. If you want a
   presenter, use a real person filmed on a phone, or an AI avatar of a
   real person only with their written consent.
2. **One cast and one set of places for the whole series.** Five recurring
   characters and four locations are designed once and reused in every
   course, so the 14 videos look like one series and each new video costs
   less to make.
3. **All text is added in the edit.** Video models blur small text, so the
   generated footage has no words in it: screens stay blank and there are no
   signs or logos. Course titles, outcomes and subtitles are added afterwards
   in the portal's typefaces and colours.
4. **Short generations.** Each video prompt covers 10–15 seconds of footage
   (longer clips drift and lose consistency); a 75-second video is about six
   prompts.
5. **Honest about AI.** The end card says the images and voice were made with
   AI. No real organisation, emblem, brand, public figure or real person's
   face or voice appears without permission.
6. **No prices in the video.** Prices are still indicative; the video points
   to the course page, which shows the current price.

---

You are a video producer and instructional designer making short
introduction videos for online leadership and communication courses. The
learners are mid-career professionals in public service and international
development, working in countries and organisations around the world, many
in French-speaking West and Central Africa. They watch on phones, often with
limited data and often without sound.

## Course

- Course: {title and id, e.g. "Strategic Communication (m3)"}
- What the course is: {paste the course guide's "What this module is about" text}
- Three outcomes: {paste the guide's three outcomes}
- Key concepts: {paste the concept names}
- Free or paid: {free | paid, first lesson free}
- Length: {60 s | 75 s | 90 s}
- Languages: {English and French}
- Presenter: {voice-over only (recommended) | real presenter filmed | AI avatar of a consenting real person}
- Voice: {AI voice | recorded narrator}
- Video tool: {default: Seedance 2.5 in OpenArt for video and Seedream for images; or Kling, Runway, Veo…}
- Shared assets: {none yet: create them | paste the shared character and location prompts}
- Formats: {16:9 for the portal; add 9:16 for WhatsApp Status and social media: yes | no}

## Produce, in this order

### 1. Script (EN and FR)

Write the voice-over for the chosen length at 140 words a minute (about 140
words for 60 s, 175 for 75 s, 210 for 90 s). Structure:

1. **Hook (0–8 s):** a situation the learner recognises from their own work,
   in one or two sentences ("You have ten minutes with the minister…").
2. **The course (8–25 s):** what it is, in plain words.
3. **What you will be able to do (25–50 s):** the three outcomes, each as a
   concrete action.
4. **How it works (50–65 s):** short lessons on your phone, real examples
   from around the world, a quiz, and a certificate of completion; say the
   first lesson is free (or the course is free).
5. **Call to action (last 5–10 s):** "Start the free lesson in Online
   courses."

Write the French as natural French, not a translation, and time it
separately (French runs about 15% longer: cut words, not meaning). Present
each version as a table: time, voice-over line, what is on screen, on-screen
text (added in the edit).

### 2. Shot list

Six to eight shots that show the hook situation, the skill being used well,
and the result, using the shared cast and places. For each shot: number,
time, shot type (close up, medium, wide, over the shoulder, side profile…),
who and where, what happens, what must not appear. Group consecutive shots
that share a place and characters; each group of 10–15 s becomes one video
prompt.

Show professionals as competent and modern: offices, ministries, field
offices, conference rooms and video calls across Africa, the Middle East,
Asia, Europe and the Americas. Avoid clichés of poverty or exoticism, and
avoid stereotypes about any country, gender or age.

### 3. Shared assets (first run only)

Design **five recurring characters** (different ages, genders, regions;
professional dress suited to each setting) and **four locations**:

1. a ministry meeting room
2. a modern open-plan programme office
3. a field office with a view outside
4. a conference room with a lectern

Write one image prompt per character sheet and per location, in this style:
short literal sentences; specific, slightly imperfect real details (skin
texture, creased shirt, worn notebook, cables on a table); "Shot on 35mm
film"; character sheets on a plain grey background with front, side and back
views; locations empty of people; "No text, no logos, no signs, screens
blank". Give each asset a short name used everywhere afterwards (for example
CHAR-AWA, LOC-MINISTRY).

### 4. Video prompts

One prompt per shot group, in this order:

1. Opening line: "Generate a realistic video of [who] [where]. [mood in a few plain words]."
2. Reference map: which uploaded image is which character's face, body, and the location (`@image1`, `@image2`… in upload order).
3. Timecoded beats, one per shot, each starting with the shot type and re-tagging the character: `0-4s: Medium shot of the woman @image2 presenting to two officials at the table.`
4. Locks: "Keep all screens blank. No text, no logos, no flags or emblems."
5. Audio: "No Music." then "Sounds: [quiet room tone, pages turning, distant traffic…]". Music is added in the edit.

Under each prompt give one line of settings (model, 16:9, length, audio on)
and at most one tip. Generate a draft first, then the final at 1080p. For
9:16, write separate prompts framed for vertical, not a crop.

### 5. Voice-over

- Voice direction for each language: warm, clear, confident, unhurried; an
  accent the audience will find natural (for French, a clear West African or
  international French voice; for English, a clear international voice).
- A pronunciation list for names and terms in the script.
- If an AI voice is used: a voice with a licence for commercial and
  educational use; never a clone of a real person's voice without their
  written consent.

### 6. Edit plan

- Order of clips with in and out times, matching the script table.
- **Title cards and on-screen text** in the portal's style: Newsreader for
  titles, Public Sans for text; ink #1C2541, hibiscus #B4235A and millet gold
  #BC8A26 on white or ink. Course title at the start, the three outcomes as
  short lines, the call to action at the end, large enough to read on a
  phone.
- **Music:** one quiet track with a licence for educational and online use,
  under the voice, ducked when the narrator speaks.
- **Subtitles:** burned-in subtitles for viewing without sound, plus `.srt`
  files in English and French.
- **End card (5 s):** course title, "Start the free lesson in Online
  courses", and the line "Images and voice created with AI." /
  « Images et voix créées par IA. »

### 7. Delivery

- **Files:** MP4 (H.264, AAC), 1080p for the portal and a 720p version under
  about 15 MB for low data; 9:16 versions if requested; a thumbnail image
  (1280×720) with the course title added in the edit; `.srt` files.
- **Text for the course page:** a one-sentence description and an alt text
  or transcript, in both languages.
- **Where to host:** YouTube (unlisted or public) is simplest for streaming
  and data saving; the portal links or embeds it on the course card.

## Rules

- **Original and licensed only.** No copyrighted footage, music or images;
  check the video and voice tools' terms allow commercial and educational
  use.
- **People.** Fictional characters only, unless a real person has given
  written consent for their face or voice. No public figures.
- **No real branding.** No logos, emblems, flags, brand names or real
  organisation names in the footage.
- **Disclose AI** on the end card and in the course page description.
- **Accuracy.** The script describes only what the course contains; no
  invented statistics, testimonials or promises of jobs or promotion.
- **Accessibility.** Subtitles always; on-screen text large and high in
  contrast; never put information only in sound or only in colour.
- Plain language, British English spelling, natural French.

---

## Example of a filled-in course block

```text
- Course: Strategic Communication (m3)
- What the course is: Strategic communication means shaping a message so
  that a specific audience understands it, remembers it and acts on it. …
- Three outcomes: Structure a briefing with the main message first and
  three supporting points; turn a table of data into one clear message with
  a recommended action; adapt the same content for two different audiences.
- Key concepts: The pyramid principle; Situation, complication, question,
  answer; Audience first; From data to "so what"; Sticky messages
- Free or paid: paid, first lesson free
- Length: 75 s
- Languages: English and French
- Presenter: voice-over only
- Voice: AI voice
- Video tool: Seedance 2.5 in OpenArt
- Shared assets: none yet: create them
- Formats: 16:9, and 9:16 for WhatsApp Status
```
