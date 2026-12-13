![Focus timer by MALZ OFFICIAL](assets/banner.svg)

# Focus timer

Alternate focus sessions with breaks and track your daily totals.

[Open live demo](https://malzofficially-png.github.io/malz-pomodoro/) · [Mobile screenshot](https://malzofficially-png.github.io/malz-pomodoro/screenshots/mobile.png) · [Build status](https://github.com/malzofficially-png/malz-pomodoro/actions)

![Desktop screenshot from Chrome](https://malzofficially-png.github.io/malz-pomodoro/screenshots/desktop.png)

## Features

- Start a focus session, pause it or switch to a break.
- Set custom minutes and apply to restart the current mode.
- Switch between light and dark themes. The browser remembers your choice.
- Use the same tool on a phone, tablet or desktop.

## Tech stack

HTML, CSS and JavaScript with timestamp-based countdowns and localStorage. No build step is required.

## Installation

```sh
git clone https://github.com/malzofficially-png/malz-pomodoro.git
cd malz-pomodoro
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/) in a modern browser.

## Usage

Start a focus session, pause it or switch to a break. Set custom minutes and apply to restart the current mode. The timer uses a deadline to account for background tab throttling. Keep the page open to record a completed session. Daily totals reset on the next local day.

## Folder structure

| Path | Purpose |
| --- | --- |
| `index.html` | Accessible markup, search and social metadata |
| `css/` | Color themes, motion and responsive layout |
| `js/` | Interactions and application logic |
| `assets/` | Original SVG artwork, icon and banner |
| `tests/` | Playwright browser checks |
| `.github/workflows/` | Tests and GitHub Pages deployment |
| `screenshots/` | Generated during deployment by headless Chrome |

## Tests and deployment

Install Node.js 22 and Google Chrome. From the project root, run

```sh
npm install --no-save --ignore-scripts playwright-core@1.55.0
CHROME=$(command -v google-chrome) node tests/browser.cjs
```

Set `CHROME` to the local browser executable if it is installed elsewhere. The workflow checks four viewport widths and both themes. On a successful push to `main`, it deploys the app and screenshots to GitHub Pages with the source set to GitHub Actions.

## License and author

[MIT](LICENSE) · [MALZ OFFICIAL](https://github.com/malzofficially-png).
