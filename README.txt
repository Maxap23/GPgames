G-P Games
=========

What is in this folder (put ALL of it in your GitHub repository, with index.html at the top level):
  index.html, style.css, games.css, extra.css, sw.js, manifest.webmanifest, icons, js/ folder
  netlify.toml            settings for Netlify (nothing to build)
  models/                 optional, only for fully-offline body tracking (see models/README.txt)
  SETUP-GITHUB-NETLIFY.md the step-by-step guide: GitHub -> Netlify -> a link to play, offline too

Open index.html from a web address (for example your Netlify site) in Chrome, Brave or Edge.
Camera play needs https:// (Netlify gives you that).

Body tracking (new)
-------------------
G-P Games uses Google's free, open-source MediaPipe Pose Landmarker (Apache-2.0) to find each
player's body. It runs on the phone. Nothing is recorded or uploaded.

The first time you open the game with internet, it downloads the tracker (about 6 MB) and the
phone keeps it. If it can't download, the games automatically use the older "motion zones" mode.

Optional: work fully offline (host the tracker yourself)
--------------------------------------------------------
Make a folder named  models  next to index.html and put these three things in it:

  models/vision_bundle.mjs            (from npm package @mediapipe/tasks-vision, file vision_bundle.mjs)
  models/wasm/                        (the whole "wasm" folder from the same package)
  models/pose_landmarker_lite.task    (the "lite" pose landmarker model from the MediaPipe site)

When these are present the game uses them first and never needs the internet.

First-time setup with the camera
--------------------------------
1. Pick the number of players and Camera.
2. Prop the phone sideways (landscape) where it can see everyone from head to knees.
3. Press Calibrate. Everyone waves, stretches wide, reaches high and jumps once.
   This teaches the game who is who and how big each person is, so small kids and adults
   both play fairly.
4. You can recalibrate any time from the pause card or Settings.


Saved games (new)
-----------------
Critter Pals now saves each player's critters, hats and treats. On the player screen, tap a player's
picture and choose "New player" (pick an animal and 3 initials) or tap a saved name to come back to it.
"Guest" plays without a saved name. Saves live in the browser on that device (not in the cloud), so use the
same phone/laptop and the same web address, and don't clear the site's data.

What is new in this version
---------------------------
- Every game starts with Buddy showing the move. In camera mode everyone raises a hand to say "I am ready".
- Nobody is knocked out of any game, and wrong answers never buzz or take points away.
- Settings > "Get ready for offline" saves the game and the body tracker and tells you when it is safe to go offline.
- Learning level (Settings): Little = about 4 to 6, Big = about 6 to 7, Super = about 7 to 8. It also sets speed and difficulty in the action games.
