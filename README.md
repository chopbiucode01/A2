# The Other Side

An interactive artwork contrasting destruction with cleaner transport and energy. Falling objects and spreading pixel fire lead into a train journey toward the other side.

## Run

Open `index.html` directly, or serve this folder using any static web host. All runtime libraries and artwork are included. No installation or build step is required.

## Controls

- Click the train when it stops on the left to travel to the other side. Enter/Space also activates the focused train.
- Open the three-dot menu for Pause/Resume, Restart, and Save as PNG.
- PNG export saves the visible artwork at twice the viewport resolution, including paused frames and transitions, without the controls.
- Space pauses/resumes and R restarts when a button is not focused. Escape closes the menu.

## Files

| File or folder | Purpose |
|---|---|
| `index.html` | Scenes, clickable train, and controls. |
| `style.css` | Layout and presentation. |
| `sketch.js` | Settings, fire, physics, transitions, animation, and PNG export. |
| `assets/` | Original PNG illustrations and two outlined headline SVGs. |
| `asset-data.js` | Embedded artwork for direct-file opening. |
| `bundle-assets.cjs` | Rebuilds embedded artwork with `node bundle-assets.cjs` after asset changes. |
| `vendor/` | p5.js, p5play, Planck, and their licences. |
| `LICENSE` | Existing repository licence. |

The two headline SVGs preserve Neue Haas Grotesk Text Pro 55 Roman as vector artwork. No font software is distributed. Update both the SVG artwork and its text label in `SETTINGS.otherSide.lines` when changing a headline, then rebuild the embedded assets.

## Credits

Forest-fire algorithm adapted from Jeff Thompson, **FOREST FIRE** (2011/21), [jeffreythompson.org](https://www.jeffreythompson.org/). The artwork extends it with seed preparation, cached drawing, and reverse playback.

Libraries: p5.js 1.11.4, p5play 3.35.5, and Planck 1.4.2. Their separate licence terms remain in `vendor/`.
