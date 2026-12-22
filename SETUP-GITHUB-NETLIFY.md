# G-P Games: get your own link and play offline

GitHub keeps your files. Netlify turns them into a web link. Your phone or laptop saves the game from that link, and then it works with no internet.
Do steps 1 and 2 on a **laptop** (dragging folders is much easier there). About 15 minutes.

## 1. Put the game on GitHub

1. Unzip `GP-Games.zip` and open the `GP-Games` folder. You should see `index.html` and a folder called `js`.
2. Sign in at https://github.com (or sign up, it is free).
3. Click **+** (top right) > **New repository**. Name it `gp-games`. Choose **Private** or **Public** (both work). Click **Create repository**.
4. On the new page click the link **uploading an existing file**. (Later on, the same thing is **Add file > Upload files**.)
5. Select everything INSIDE the `GP-Games` folder and drag it onto the page. Use Chrome or Edge, so the `js` and `models` folders come along.
6. Wait until the files are listed, then click **Commit changes**.
7. Check: `index.html` must be on the first page of the repository, next to `js`. If you see only a `GP-Games` folder, you dragged the folder itself. Delete it and drag what is inside.

## 2. Make the link with Netlify

1. Sign in at https://app.netlify.com and choose **GitHub** to sign in.
2. Click **Add new project > Import an existing project > GitHub**. Allow access and pick `gp-games`.
3. Leave **Build command** empty. **Publish directory** is `.` (a dot). The `netlify.toml` file already says this.
4. Click **Deploy** and wait about a minute.
5. **IMPORTANT: click "Make public".** Netlify teams created since July 28, 2026 start every project private, so the link asks for a Netlify login until you do this.
   In the same place you can rename it, for example `smith-family-games`, which makes the link `https://smith-family-games.netlify.app`.
6. Free projects made since August 19, 2026 show a small "Powered by Netlify" badge. If it sits on top of a game button, turn it off in the project's configuration settings.

What it costs: the free plan has 300 credits a month and each update of the live site uses 15, so that is at most about 20 updates a month. Playing uses very little. Change several files in ONE commit to save credits.

## 3. Save it for offline (once on each phone, tablet or laptop, with internet on)

1. Open your link in Chrome, Edge or Brave.
2. Tap the gear (Settings) > **Get ready for offline**. Wait for **"Ready! You can turn the internet off now."**
   - If it says to reload and press again, do that once.
3. Install it so it has its own icon:
   - Android: menu (three dots) > **Add to Home screen** or **Install app**
   - Laptop: the small install icon at the right end of the address bar
4. Test before you travel: turn on airplane mode, open the icon, start a game with Camera.

If the body tracker was not saved, the camera still works offline with simpler motion tracking, and touch always works.
Phones can delete saved website data when storage is very low. Open the game once with internet now and then, and press the button again before a trip.

## 4. Changing the game later

- Small change: open the file on GitHub > pencil icon > edit > **Commit changes**.
- New version from a zip: **Add file > Upload files**, drag everything in again, **Commit changes**. Same names are replaced.
- Netlify updates the link by itself. On the phone, open the game twice with internet: the first time downloads the new version, the second time shows it.
- Something broke? In Netlify open **Deploys**, pick an older one and choose **Publish deploy**. Going back is free.

## 5. No Netlify at all? Laptop only

Open a terminal in the `GP-Games` folder, run `python3 -m http.server 8000`, then open `http://localhost:8000` in Chrome. The camera is allowed there. (Python must be installed.)

## 6. For the best camera tracking

- Everyone wears a **different colour shirt**. This matters more than anything else when children run around.
- Put the phone or laptop at a child's chest height, about 2 to 3 metres (7 to 10 feet) away, with light on the children and no bright window behind them.
- Head to knees should be visible. Feet visible too is best for jumping games.
- Do the 10-second "wave, arms wide, reach up, jump" set-up again whenever the players change.
- Start with 2 players. Three or four works too, but needs a wider space.

## 7. Saved games

Critter Pals saves by itself under each player's initials, on that device and in that browser only. Keep using the same link, and do not clear the site's data.
