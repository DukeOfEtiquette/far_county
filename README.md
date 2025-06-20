# Far County Character Manager

This project provides a small React/TypeScript web application for creating and managing characters for the *Far County* tabletop role‑playing game. All data is stored in the browser using `localStorage` so you can manage a stable of characters without a backend.

## Features

- Create new characters following the basic rules from *Far County*.
- Track character skills and automatically calculate HP, Guard, and Dodge.
- Mark successes and failures for each skill and improve them according to the rules.
- Maintain multiple characters and switch between them.

## Development

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

## Reference PDFs

The `public/pdfs` directory holds several PDFs for Far County. A simple viewer page is available at `pdfs.html` which embeds each document for quick viewing.
