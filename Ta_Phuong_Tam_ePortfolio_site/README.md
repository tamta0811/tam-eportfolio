# Ta Phuong Tam (Taylor) — ePortfolio

Static website (no build step). Open `index.html` through any web server, or deploy the folder as is.

## Structure
```
index.html        page content and case studies
style.css         all styles
script.js         navigation, case-study routing, return button, Skill-to-Evidence Explorer,
                  Decision Lab, artefact viewer, CV viewer, music player, video control
assets/images/    portrait, photos, project artefacts, share card
assets/video/     silk.mp4 (hero background) + silk-poster.jpg
assets/audio/     ambient-piano.mp3 (manual play, 25% start volume)
assets/fonts/     Cormorant Garamond, Inter (self-hosted, SIL Open Font License, licence files included)
assets/cv/        Ta_Phuong_Tam_CV.pdf
netlify.toml      publish directory + cache headers
```

## Deploy
- **Netlify:** drag this folder into Deploys, or connect the GitHub repository (publish directory `.`, no build command).
- **GitHub:** push the folder contents to the repository root. GitHub Pages also works (Settings → Pages → root).
- **Google AI Studio:** import the folder or repository; all asset paths are relative.

## Notes
- Case studies use links like `#work/voltara`; they work on any static host.
- Open Graph tags point to `https://taphuongtam.netlify.app/`. Change them if the site lives at another address.
- Opening `index.html` directly from disk (file://) works, but browsers block self-hosted fonts there; use a local server (`python3 -m http.server`) to preview exactly.
- Video and music were generated for this site; no third-party stock media.
