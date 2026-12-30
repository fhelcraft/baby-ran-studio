# Baby Ran Studio

A web app that runs on your own PC and makes stick-figure content for your page: short videos (9:16) for Facebook
Reels, TikTok and YouTube Shorts, and still pictures for your feed. You choose what you want and click one button.
Claude writes the script, ElevenLabs voices it, and the app draws, animates and renders everything on your computer.

Nothing is uploaded anywhere. Your videos, pictures and keys stay on your PC.

---

## 1. What you need

| | |
|---|---|
| **Computer** | Windows 10 or 11. Mac and Linux are not supported in this version. |
| **Claude** | Your own paid Claude plan (Pro or Max), used through Claude Code. |
| **ElevenLabs** | Your own account and API key, for the voices. Pictures do not need it. |
| **Browser** | Google Chrome, installed in the usual place. |
| **Access** | An invitation to this private repository, accepted from the email GitHub sends you. |

## 2. Install the tools (one time)

Open **PowerShell** (Start menu, type "PowerShell") and run these one at a time. If Windows asks for permission,
click **Yes**.

```
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

**Close PowerShell and open it again**, then check that both work:

```
node -v
git --version
```

`node -v` must show v20 or higher. If `winget` is not recognised, install Node.js from https://nodejs.org and Git
from https://git-scm.com/download/win with the default options.

Now install Claude Code and sign in with your own Claude account:

```
npm install -g @anthropic-ai/claude-code
claude
```

The second command opens a sign-in. Finish it, then type `/exit` or close the window.

## 3. Get the Studio and start it

```
git clone https://github.com/fhelcraft/baby-ran-studio.git
cd baby-ran-studio
npm run studio
```

The first start installs everything and builds the app. This takes a few minutes. When it is ready, your browser
opens **http://127.0.0.1:4321**.

Keep that PowerShell window open while you use the Studio. To stop the Studio, press **Ctrl+C** in it.

**Every time after that:** double-click **Start Studio.cmd** in the folder, or run `npm run studio` again.

## 4. Set it up (one time, in the Studio)

Open **Settings**:

1. **Page name:** type the name of your page and save. It appears at the top of every video and picture.
2. **ElevenLabs API key:** paste your key and save. Get one at https://elevenlabs.io under your profile, "API keys".
3. **Logo** (optional): upload your own logo for the app.
4. **Studio language** (optional): switch the app's menus from Tagalog to English.
5. **Machine status:** every line should have a green check. If one does not, see "If something goes wrong".

## 5. Make a video

1. Open **Gumawa** (Create).
2. Pick a **video type**: trivia, traditions, current issue, funny meme trivia, funny story, mindset, or your own topic.
3. Pick an **animation style**: Dark Stickman, Makasaysayan (historical) or Makulay na Pop.
4. Optional: type your idea. You can also paste (Ctrl+V), drop or upload reference pictures.
5. Choose the **length** (30 seconds to 5 minutes), the **language** (Tagalog, Taglish or English), the ending, the
   tone and the narrator's voice.
6. Click **Gawin ang video**.

The page shows each step as it happens: research, script, voice, animation, check, render. You can leave the page;
it keeps working. A 45-second video takes roughly 15 to 25 minutes. Long videos take much longer.

When it is done you get the video, a **Download** button, and a title, caption and hashtags ready to copy.

## 6. Make pictures

1. Open **Larawan** (Pictures).
2. Type what the posts are about, or click one of the ready-made ideas.
3. Choose **how many** (1 to 8), the **size** (feed post, square, story or cover), and the **goal** (comments, tags,
   shares, saves, or a mix).
4. Click the yellow button.

You get a gallery. Each picture has its own Download button and its own caption and hashtags.

## 7. Change something after it is made

Every finished video and picture set has an edit box. Describe the change in plain words, for example:

- "Palitan ang punchline sa dulo."
- "Line 2 is too slow, shorten it."
- "Picture 3: change the headline."

You can paste a screenshot to show what you mean. Only the part you asked about is redone, so an edit is much
faster than a new video.

## 8. The Library

**Library** lists everything you made, with tabs for **All**, **Videos** and **Pictures**. Files are saved in the
`out` folder inside the Studio folder. "Open folder" on any item shows the file in Windows.

## 9. What it costs to run

- **Claude:** each video or picture set uses part of your Claude plan's usage limit. It is not an extra charge. The
  page of each item shows how many tokens it used and what share of your limits it took.
- **ElevenLabs:** a short video uses about 400 to 800 characters of your monthly credits. Long videos use more.
  Pictures use none.
- **Rendering:** free. It happens on your PC.

Only one job runs at a time. Start the next one when the current one finishes.

## 10. Getting updates

When you are told a new version is available, stop the Studio (Ctrl+C), then:

```
cd baby-ran-studio
git pull
npm run studio
```

Your videos, pictures, settings and key are not touched by an update.

## 11. If something goes wrong

| What you see | What to do |
|---|---|
| "Before the Studio can start" | It names what is missing (Node.js, Git or Claude Code). Install that, open a new PowerShell, and run `npm run studio` again. |
| `git clone` says "Repository not found" | Accept the invitation in the email from GitHub first, and make sure you are signed in to that same GitHub account. |
| A red line under Machine status | Read the text beside it. "Claude Code" means run `claude` and sign in. "Chrome" means install Google Chrome. "ElevenLabs key" means paste your key in Settings. |
| A job stops with "usage limit" | Your Claude plan's limit was reached. Wait for it to reset and try again. |
| The voice step fails | Check your ElevenLabs key and remaining credits. |
| "May ginagawa pang video" | Another job is still running. Wait for it or cancel it. |
| A job says "Naputol" (interrupted) | The Studio was closed while it was working. Start the job again. |
| The page does not open | Make sure the PowerShell window is still open, then go to http://127.0.0.1:4321 yourself. |
| A new page or button is missing after an update | Press Ctrl+F5 in the browser. |

## 12. Good to know

- **Always watch a video with sound before posting.** The app checks the pictures frame by frame, but no one has
  listened to the voice.
- **Do not use commercial songs** as background music unless you have the rights. Platforms mute or claim them.
- **Facts:** for trivia and issue videos the sources are listed under the video. Check them before posting.
- The characters are in the **Tauhan** page. You can ask for a specific one by name in your idea.
- The Studio only answers on your own PC (127.0.0.1). It is not reachable from the internet.
- Your ElevenLabs key is saved in a file named `.env` in the Studio folder. Do not share that file.

## 13. Licence

The animation engine underneath is an open-source project under the MIT licence; its notice is in the `LICENSE`
file and must stay there. The engine's own technical guide is in `docs/ENGINE.md`.
