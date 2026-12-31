# 00:00 — A New Year With You 💜

A complete, mobile-first, interactive romantic universe crafted for **Neha** to celebrate **New Year 2027** — featuring a live IST midnight countdown, four magical doors, interactive quizzes, real Canvas scratch cards, a moving-names heart constellation, a seed-to-bloom flower, draggable merging hearts, a Polaroid museum, 12 monthly promise envelopes, a cosmic bucket list, a voice surprise player, a secret password letter, a **31 December 2027 Digital Time Capsule**, and a fireworks Grand Finale.

---

## Project Structure

```text
00-00-A-New-Year-With-You/
├── index.html
├── netlify.toml
├── README.md
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── config.js          <-- Edit ALL personalization here
│   ├── storage.js
│   ├── animations.js
│   ├── countdown.js
│   ├── navigation.js
│   ├── quiz.js
│   ├── scratch-cards.js
│   ├── constellation.js
│   ├── flower.js
│   ├── confession.js
│   ├── letter-wall.js
│   ├── museum.js
│   ├── promises.js
│   ├── bucket-list.js
│   ├── audio-player.js
│   ├── time-capsule.js
│   ├── finale.js
│   └── main.js
├── assets/
│   ├── README-ASSETS.txt
│   └── (add love-message.mp3, background-music.mp3, capsule-message.mp3)
└── images/
    ├── README-IMAGES.txt
    └── (add personal-photo-1.jpg ... personal-photo-5.jpg, capsule-photo.jpg)
```

---

## A. How to Run Locally

Because modern browsers restrict some features on `file://` URLs, run a quick local static server inside the extracted folder:

**Option 1 — Python 3 (Recommended):**
```bash
cd 00-00-A-New-Year-With-You
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

**Option 2 — Node.js:**
```bash
npx serve .
```

**Option 3 — VS Code:**
Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

---

## B. How to Edit `js/config.js`

Open `js/config.js` in any code editor (VS Code, Notepad++, Sublime Text). Every customizable piece of text, name, nickname, quiz answer, promise, bucket-list wish, photo path, audio path, date, and password lives inside `window.APP_CONFIG`:

- `recipient`: Name, nicknames, signature
- `countdown`: Target date (`2027-01-01T00:00:00+05:30`), opening texts
- `relationshipMessages`: Confession lines, reassurance letter, hug message, closing note
- `constellationNames`: Floating glowing names in the galaxy
- `flower`: Opening prompt, blooming message, signature
- `letters`: Floating romantic letter wall cards
- `museum`: Scrapbook chapters, photo paths, captions
- `quiz`: Both the Love Quiz and "How Much Do You Know My Heart?"
- `scratchCards`: 3 scratch-to-reveal messages
- `promises`: 12 monthly promises (January–December)
- `bucketList`: 12 initial wishes
- `audio` & `music`: MP3 file paths & fallback messages
- `password`: Secret word & hidden letter
- `timeCapsule`: 31 December 2027 letter, unlock date, optional photo & second voice note
- `lastDoor` & `finale`: Final question, options, and New Year celebration texts

Save `js/config.js` and refresh your browser to see changes immediately.

---

## C. How to Add Personal Photographs

1. Copy your photos into the `images/` folder (e.g., `personal-photo-1.jpg`, `personal-photo-2.jpg`, `personal-photo-3.jpg`, `personal-photo-4.jpg`, `personal-photo-5.jpg`).
2. Compress large phone photos (~1200px wide, under 400KB) for fast mobile loading.
3. Open `js/config.js` → `museum.sections` to update image paths, captions, or add extra photo objects to any chapter.
4. For an optional photo inside the 2027 Time Capsule, place `capsule-photo.jpg` in `images/` (or update `timeCapsule.personalPhoto` in `js/config.js`).
5. If a photo file is missing, the Museum displays an elegant cosmic Polaroid placeholder automatically instead of a broken image.

---

## D. How to Add `love-message.mp3` (Voice Surprise)

1. Record your voice note on your phone and save/convert it as `love-message.mp3`.
2. Place it inside the `assets/` folder: `assets/love-message.mp3`.
3. It automatically powers both the **Voice Surprise** player (Door 2) and the optional **"Hear my voice too 🎙️"** button in **A Hug From Me** (Door 1).
4. Optional: To add a second voice recording for the 2027 Time Capsule, place `assets/capsule-message.mp3` in `assets/`.

---

## E. How to Add Background Music

1. Place a soft instrumental or romantic MP3 track at `assets/background-music.mp3`.
2. Background music **never autoplays** — Neha can tap the `🎵` button in the top navigation bar at any time to play or pause it, or `🔊` to mute all sound immediately.

---

## F. How to Edit the Secret Password

1. Open `js/config.js` and find `password.secretWord` (default is `"PURPLE"`).
2. Change it to any word you like (matching is case-insensitive) and update `password.hint` if needed.

> **Important Security Note:** Because this is a static client-side website, a password stored in `js/config.js` is **not secure authentication** — anyone inspecting the browser source can view it. Treat it strictly as a playful romantic surprise, never for confidential or sensitive data.

---

## G. How to Edit the Time Capsule Letter

1. Open `js/config.js` → `timeCapsule`.
2. Edit `letter`, `bottomDateLine`, `customSignature`, `additionalHiddenMessage`, `personalPhoto`, or `secondVoiceRecording`.

---

## H. How to Change the Capsule Unlock Date

1. Open `js/config.js` → `timeCapsule.unlockDateIST`.
2. Keep the ISO-8601 format with the `+05:30` IST offset, for example:
   ```js
   unlockDateIST: "2027-12-31T00:00:00+05:30"
   ```
3. Also update `calendarDay` and `calendarMonthYear` to match your chosen date.

> **Client-Side Locking Note:** Date locking in a static website relies on the viewer's browser clock and client-side code. It can be bypassed by changing the device date or inspecting the code. It is designed as a heartfelt romantic experience, not tamper-proof security.

---

## I. How to Activate Developer Preview Mode (Time Capsule)

To preview the unlocked Time Capsule animation (lock opening, fireworks, typing letter) **without** changing the real unlock date or permanently unlocking the capsule:

1. Append `?previewCapsule=true` to your URL:
   - Local: `http://localhost:8080/?previewCapsule=true`
   - Netlify: `https://your-site-name.netlify.app/?previewCapsule=true`
2. A visible **DEVELOPER PREVIEW MODE** banner appears at the bottom with a quick button to jump straight to the Time Capsule preview.
3. Removing `?previewCapsule=true` and refreshing immediately restores the real locked countdown state.

---

## J. How to Deploy on Netlify (Drag-and-Drop — Fastest)

1. Extract `00-00-A-New-Year-With-You.zip` and finish adding your photos, audio files, and `js/config.js` edits.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free account).
3. Drag and drop the entire `00-00-A-New-Year-With-You` folder onto the Netlify upload area.
4. Wait ~15 seconds for Netlify to publish your live HTTPS URL (e.g., `https://00-00-for-neha.netlify.app`).
5. Optionally go to **Site configuration → Change site name** to pick a sweet custom subdomain.

---

## K. How to Deploy Using a GitHub Repository

1. Create a new repository on GitHub (can be private) and push the contents of `00-00-A-New-Year-With-You/`.
2. Log in to [app.netlify.com](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Connect GitHub and select your repository.
4. Leave **Build command** blank and set **Publish directory** to `.` (already configured in `netlify.toml`).
5. Click **Deploy site**. Every future push to GitHub updates the live site automatically.

---

## L. How to Test the Website After Deployment

1. Open the live Netlify HTTPS URL on your **smartphone** (Android Chrome & iOS Safari if possible) and on desktop.
2. Verify the **Midnight Countdown** counts down live to `1 January 2027, 00:00:00 IST`.
3. Tap **Let's Begin 💜**, open all **Four Magical Doors**, and confirm the progress bar updates and persists after refreshing the page.
4. Test **Scratch Cards** with your finger, **Two Draggable Hearts** by dragging them together, **3-Second Hug** by pressing and holding, and **Names Constellation** by touching the stars.
5. Test the **Voice Surprise** player and **Background Music** toggle (`🎵`).
6. Enter `PURPLE` in the **Secret Password Letter**.
7. Verify the **2027 Time Capsule** is locked with a live countdown to 31 December 2027, then open `https://your-site.netlify.app/?previewCapsule=true` to verify the full unlock animation, then remove the query parameter and refresh to confirm it locks again.
8. Open **The Last Door** and watch the **Grand New Year Finale** fireworks, then tap **Replay Finale ✨**.
