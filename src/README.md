# Source Scaffold

This folder is a reconstruction scaffold. The current playable app still runs from the built files in the project root and `assets/`, but new readable logic should move here as the project is rebuilt.

Suggested module map:

- `data/materials.js`: object definitions, categories, thresholds, and notes.
- `data/experiments.js`: mini experiment definitions.
- `data/learningModes.js`: age/grade language variants.
- `ui/overlays.js`: onboarding, prediction, dashboard, and journal UI.
- `engine/matterEngine.js`: temperature, pressure, and state evaluation.
- `runtime/app.js`: PixiJS setup and game loop.

Keep the generated bundle treated as legacy until these modules can fully replace it.
