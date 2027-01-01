# love-bombed

A checklist and diary for spotting love-bombing and romance scams. Tick the behaviours you recognise, note down when they happened, and watch the warning level.

- Ticks, diary entries and view settings are stored only in this browser (`localStorage`), unencrypted. Clearing the site data deletes them, and anyone using the same browser profile can read them.
- The warning level is a weighted sum of the ticked items, plus one point for each of their diary entries. Texts and weights live in `src/app/constants/checklist-item.ts`.

## Development

- `npm start` – dev server at `http://localhost:4200/`
- `npm run build` – production build in `dist/`
- `npm test` – unit tests
- `npm run lint` – linter

Every push to `master` publishes the app to GitHub Pages (`.github/workflows/pages.yml`).
