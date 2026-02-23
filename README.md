# Meme Generator

A single-page meme generator: upload an image, add top and bottom text, choose text size and color, then download the meme as PNG.

- **Tech:** Vanilla HTML, CSS, and JavaScript (no build step).
- **Run:** Open `index.html` in a browser, or serve the folder (e.g. `python -m http.server 8081`) and visit http://localhost:8081.

## Features

- Select an image as template
- Top and bottom text (white by default, black outline)
- Adjustable text size and text color
- Download meme as PNG

For file upload to work, use the app over HTTP (e.g. via a local server), not by opening the file directly from disk.
