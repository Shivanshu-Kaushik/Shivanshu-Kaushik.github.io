# Shivanshu Kaushik, portfolio

Live at https://shivanshu-kaushik.github.io

Five independent portfolios in one site, switched from the button in the top bar. One sheet always opens first.

| World | File | Idea |
|---|---|---|
| One sheet | `world-fold.js` | A sheet of paper that folds into each project. Opens as a table of paper pieces you can pick up, a plane that flies, and a sheet you can crumple |
| Follow the thread | `world-thread.js` | An embroidered kingfisher, and the orange thread it pulls through the page |
| Two sides | `world-turn.js` | A solid 3D block that reads differently from each side |
| The long way round | `world-walk.js` | Nine letters, each built from something I've done |
| Spot the mistake | `world-find.js` | A puzzle. Each mistake hides a project |

HTML, CSS and JavaScript modules with Canvas and WebGL2. No framework.

## Changing it

Edit the files in `src/`, never the ones in the main folder: those are built from it.

```
npm install
npm run build
python3 -m http.server
```

Then open http://localhost:8000, and commit both `src/` and the built files.

- Text and facts for four of the worlds live in `src/data.js`. Follow the thread has its own words, in `src/thread-page.js`.
- `src/icons.js` holds one set of icons. Each world makes them from its own material: cut paper, stitches, turning blocks, flat shapes, two inks.
- `src/fold-scene.js` builds the paper journey from Mysuru to Noida, and the small props beside each project in One sheet.
- `src/shell.js` owns the switch, the transitions and the résumé sheet.
- `src/img/first/` holds a picture of One sheet for each screen shape. It shows while the page loads, so replace it if that first view changes.
- Add `?theme=thread`, `turn`, `walk` or `find` to the address to link straight to one world.
