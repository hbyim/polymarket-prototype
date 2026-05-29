# Prediction Market Prototype

Static prediction-market web app prototype for Netlify.

## Deploy on Netlify

- Drag this folder into Netlify Drop, or
- Connect the repository and set the base directory to `polymarket-prototype`.

The included `netlify.toml` publishes the current folder and adds basic security and cache headers.

## Local preview

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173`.
