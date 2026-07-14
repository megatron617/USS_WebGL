# U.S.S. WebGL

A lightweight, browser-based 3D scene showcasing a stylized starship rendered with Three.js. Intended as a small demo / learning project that demonstrates procedural geometry, lighting, and orbit controls for exploring the scene.

Demo
- Open index.html in a modern browser (Chrome/Firefox/Edge/Safari).

Stack
- Language(s): JavaScript, HTML, CSS
- Framework / runtime: Three.js (r128)
- Notable libraries: three (r128), OrbitControls (Three examples)

How it's organized

```
index.html         # HTML entry that loads Three.js and the app
package.json       # small script: "dev" -> python -m http.server 8000
js/
  main.js          # scene construction, materials, animation loop
css/
  styles.css       # basic page and canvas styling
```

How it works
- index.html pulls Three.js and OrbitControls from CDNs and starts `js/main.js`.
- main.js builds the scene procedurally (saucer, bridge, nacelles, pylons, starfield), sets up lighting, OrbitControls, and a render loop.

How to run

1) Quick (recommended if you have Python installed):

```bash
# from the repository root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

2) Using npm (runs the same server from package.json):

```bash
npm run dev
# then open http://localhost:8000
```

Notes
- The project uses CDN-hosted Three.js (r128) and OrbitControls. If you want to work offline or lock versions, install three via npm and update index.html to load the local build.
- No external model or texture files are required — the ship and stars are generated in code.
- The canvas will fill the browser window; use the on-screen controls: Left click + drag to rotate, right click + drag to pan, scroll to zoom.

Development
- Edit js/main.js to modify geometry, materials, lights, or add new objects.
- If adding local dependencies, consider switching to a small dev server like `serve` (npm) or keeping the current Python server.

Contributing
- This is a small personal/demo project. If you'd like to contribute, open an issue or submit a PR with a short description of the change.

License
- No license is specified. If you'd like this project to be open-source, consider adding an OSI-approved license such as MIT. If you want, I can add a LICENSE file for you.
