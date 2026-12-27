# Shivanshu Kaushik, portfolio

Live at https://shivanshu-kaushik.github.io

Four independent portfolios in one site, switched from the button in the top bar:

| World | File | Idea |
|---|---|---|
| Spot the mistake | `world-find.js` | A puzzle. Each mistake hides a project |
| The long way round | `world-walk.js` | A line you follow through nine places |
| Two sides | `world-turn.js` | One solid 3D block that reads differently from each side |
| One sheet | `world-fold.js` | A sheet of paper that folds into each project |

Plain HTML, CSS and JavaScript modules with Canvas and WebGL2. No framework and no build step.

- All text and facts live in `data.js`. Change them there and every world follows.
- `shell.js` owns the switch, the transitions and the résumé sheet.

Run it locally with `python3 -m http.server` and open http://localhost:8000
