# L'Établi ("The Workbench")

**[Open the website](https://anubis-ch.github.io/atelier-robots/?lang=en)** · **[Lire en français](README.md)**

L'Établi is a free website that teaches electronics, Python and robotics from zero. You play, you wire things up, you make mistakes, and the site explains why. At the end there are fifteen robots to build for real, and before them Coucou, a cardboard box that waves.

It is available in French, English, German, Spanish and Italian. It works offline, with no account and no ads. Nothing is sent anywhere: your progress stays in your browser.

## What it does

- **School**: thirty animated lessons, from your first battery to a complete robot. Each has something to play with, a small game, corrected questions and a real-life example.
  - Eight challenges, one per world, with no help.
  - Printable sheets for each lesson, with separate answers for parents and teachers.
- **Coucou, a first robot to build**: a cardboard box with two eyes, a nose that is a button and a waving arm. No soldering, no 3D printer. Shopping list, full-scale template, hole-by-hole wiring, and a check at every step.
- **Python**: a 41-chapter guide with a real Python 3.14 running inside the page.
  - 215 programs you can run and change, with nothing to install.
  - Step-by-step mode: go line by line and watch the variables change.
  - Errors explained in plain words: which line, why, and what to do.
  - 52 automatically corrected exercises. In nine of them, your program drives a robot on the screen. The checker tries your program with several values and tells you what is wrong.
  - 8 animations, 93 questions, a 129-word glossary.
- **Lab**: 25 guided circuits, plus ten free exercises where you get only a goal and choose the parts. The site computes the current, reports short circuits, wrong voltage, reversed polarity or missing ground, and suggests a fix.
- **Robots**: fifteen plans with 3D assembly, shopping list, STL files for 3D printing, wiring, code and troubleshooting.
- **AI**: train a small artificial intelligence in the page, then ten projects to improve a robot's.
- **Troubleshoot**: answer one or two questions to find out why something does not work.
- **Also**: a small robot mascot, dark mode, sounds, and your progress saved to a file you can take to another computer.
- **Guide, Boards, Open projects, Compare**: soldering and tools, nine boards in 3D, 25 community robots, and which board to choose.

## Use it offline

Click **Code**, then **Download ZIP**. Unzip it and double-click `L'Établi.html`. Keep `python-moteur.js` next to it: it contains Python.

## Good to know

- The robots, Coucou included, have not been built yet. The 3D parts were checked by computer, not printed, and the programs have not run on real robots.
- The lab uses simplified electricity. It does not replace a multimeter.
- The translations were made by an AI and spot-checked. The code examples stay in French. If a sentence sounds odd, please open an issue.
- Prices are estimates in Swiss francs.

Batteries, soldering irons and motors can injure you or start a fire. You build at your own risk.

## Change it

You need [Node.js](https://nodejs.org).

    npm install
    npm run construire   # rebuild L'Établi.html, index.html and site/
    npm test             # check lessons, circuits and Python programs

To fix a translation, edit `langues/ajouts.txt` or `langues/corrections.py`, run `python langues/corrections.py` and rebuild. The [French README](README.md) describes every file.

## Licence

MIT: use it, change it, share it, even sell it, as long as you keep the licence text. Third-party components, including Python and three.js, are listed in [MENTIONS-TIERS.md](MENTIONS-TIERS.md).
