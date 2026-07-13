# Matter Lab

Matter Lab is a playful states-of-matter simulator for kids. It lets learners place objects, heat or cool them, adjust pressure, watch a molecule cam, hear explainers, complete challenges, make predictions, and save science-journal screenshots.

## Run

For the most reliable browser behavior:

```sh
npm run start
```

Then open:

```text
http://127.0.0.1:4173/
```

The app can also be opened directly with `index.html`, but the local server path is better for audio and canvas behavior across browsers.

## Current Structure

- `index.html`: static shell, styles, and app markup.
- `assets/index-OofpkvLy.js`: original built PixiJS/Howler runtime bundle.
- `assets/matterlab-enhancements.js`: readable enhancement layer for learning modes, predictions, experiments, dashboard, journal screenshots, and accessibility improvements.
- `sprites/`: object, molecule, UI, and FX art.
- `audio/`: narrated explainers plus generated ambient/UI/FX placeholders.
- `src/`: source scaffold for rebuilding the readable app over time.

## Development Notes

The original authored source was not present in this folder, so the current app still depends on the built bundle. New product and learning features live in `assets/matterlab-enhancements.js` and are mirrored conceptually in `src/`.

The best next engineering step is to progressively move runtime concerns out of the bundle and into source modules:

1. Recreate `src/data/materials.js` as the single material source of truth.
2. Move challenges and experiments into `src/data/`.
3. Move UI overlays into `src/ui/`.
4. Replace the patched bundle with a normal Vite/Pixi build when the original project source is recovered or reconstructed.

## Learning Features

- K-2, 3-5, and 6+ learning language modes.
- Prediction prompts for solid/liquid/gas outcomes.
- Mini experiments that encourage observation rather than just task completion.
- Progress dashboard stored in local browser storage.
- Pressure visualization showing the container squeezing or expanding.
- Material facts with melt/boil points and notes about playful vs realistic objects.
- Screenshot journal fields for explaining what happened.

## QA Checklist

- Open via local server and confirm no asset 404s.
- Open via `file://` and confirm the app loads.
- Complete the first challenge and confirm progress reads `1/15`.
- Change pressure and confirm the pressure visual updates.
- Make a prediction, change temperature, and confirm feedback appears.
- Open the dashboard and verify counts update.
- Take a screenshot and verify the journal note appears.
