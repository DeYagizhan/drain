<div align="center">
  <img src="icon.png" width="96" alt="DRAIN snake emblem">
  <h1>DRAIN</h1>
  <strong>Train to failure!</strong>
  <p>An offline-first workout log that remembers where you left off.</p>
  <a href="docs/README.tr.md">Türkçe</a> · <a href="#run-locally">Run locally</a> · <a href="#how-it-works">How it works</a>
</div>

## Why I built it

My training partner and I used a WhatsApp group to track our lifts. A week later, standing in front of the chest press, we had to scroll through messages to find two numbers: the weight and the seat setting. I built DRAIN to put both numbers next to the exercise, right when we need them.

The interface is in Turkish. The app runs in a browser and can be added to a phone’s home screen.

## Exercise previews

| Plate-loaded chest press | Leg press | EZ-bar preacher curl |
|:---:|:---:|:---:|
| ![Plate-loaded chest press animation](docs/chest-press.gif) | ![Leg press animation](docs/leg-press.gif) | ![Seated curl with an angled pad](docs/preacher-curl.gif) |

These loops come from the app’s exercise library. Open **Açıklama** to see a larger animation, the target muscle and setup cues.

## A workout in DRAIN

1. **Choose a plan.** Start with Hipertrofi Max, full body or an upper/lower split. Customize any day using 111 exercises across 15 muscle groups.
2. **Start the timer.** Check last week’s entry, then log weight, machine seat position and optional sets and reps. Completed exercises move to the bottom.
3. **Add cardio if you want.** Pick one of 12 activities. Treadmill entries include speed, incline and duration. Rest days support cardio too.
4. **Review the week.** Expand a date to inspect the session, or open the profile to see weekly totals and body measurements.

## Run locally

From the repository root, with Python 3 installed:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Open [localhost:8080](http://localhost:8080/). On Windows, use `py -m http.server 8080 --bind 127.0.0.1` if the Python launcher is installed. The site runs directly from these files. The optional checks use Node.js 20+:

```sh
node --test tests/drain.test.cjs
```

## How it works

| File | Responsibility |
| --- | --- |
| [index.html](index.html) and [styles.css](src/styles.css) | Mobile layout, dialogs and forms |
| [app.js](src/app.js) | Workout state, session timing, history, profile and backup flow |
| [catalog.js](src/catalog.js) | Exercise IDs, Turkish cues, target regions and program data |
| [anatomy.js](src/anatomy.js) and [assets](assets) | Muscle illustrations and locally bundled animation data |
| [sw.js](sw.js) and [manifest](manifest.webmanifest) | Offline cache and home-screen configuration |

Exercise IDs connect the catalog to saved workouts. Append new IDs to keep old logs readable. Load the animation bundles in the order listed in the HTML.

### Storage and estimates

DRAIN stores records in localStorage on the current device and origin. Export a JSON backup before clearing site data, switching domains or moving to a new device. Backups can contain photos and body measurements. Keep them private.

Active calories are estimates based on logged body weight, duration and activity type. Strength sessions use set-weighted activity factors. Treadmill estimates also use speed and incline. The app does not measure fat loss.

### Deployment

Serve the repository root over HTTPS, including the asset folders. For GitHub Pages, select the main branch and root directory. For Cloudflare Pages, deploy the static files at the site root. After changing cached files, change the cache version in `sw.js`. Open the site online once and allow the service worker to finish installing before testing airplane mode.

### Development

Designed and field-tested by [Yağızhan Demir](https://github.com/DeYagizhan). Developed with AI-assisted coding and original programmatic exercise animations.
