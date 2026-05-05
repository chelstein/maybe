# FCC ECFS API Explorer

Fresh web UI for the FCC ECFS Public API.

## Features

- Supports all documented endpoints:
  - `/filings`
  - `/filing/{id_submission}`
  - `/proceedings`
  - `/documents`
  - `/inbox`
- Configurable API key and base URL
- Custom JSON query params
- One-click `type=downloadplan` requests
- Request preview + formatted JSON output

## Run locally

Open `index.html` in a browser.

For a local server:

```bash
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.
