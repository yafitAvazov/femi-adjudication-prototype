# FEMI Adjudication Prototype

Tiny static prototype for a clinical adjudicator workflow.

## What It Shows

- Hebrew RTL case list with pending/reviewed tabs.
- AI recommendation badges for approval or dispute.
- Case recommendation screen comparing medical summary and invoice summary.
- Full document review screen with recommendation approval.
- FEMI-inspired healthcare visual language: teal header, clean white cards, clear green/red decision states.

## Run Locally

Open `index.html` directly in a browser, or run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## GitHub Pages

This project has no build step. Push the files to a GitHub repository and configure:

`Settings -> Pages -> Build and deployment -> Source: Deploy from a branch -> Branch: main -> Folder: /(root)`

## Scope

This is a UX/process prototype only. It does not perform real AI analysis, document extraction, authentication, uploads, or persistence.
