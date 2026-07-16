# Romantic Birthday Gift Page

This is a simple static web page you can share with your girlfriend.

## How to send it to her phone

### Easiest option: GitHub Pages (recommended)
1. Create a GitHub account if you do not have one.
2. Create a new repository.
3. Upload these files: index.html, style.css, script.js.
4. Open the repository settings, then go to Pages.
5. Choose Deploy from branch and select main/root.
6. GitHub will give you a public link. Send that link to her.

### Quick option: send the folder
1. Compress the folder into a ZIP file.
2. Send it via WhatsApp, Telegram, or email.
3. She can open the HTML file in her browser.

> For the best experience on a phone, GitHub Pages is the easiest and most reliable way.

## Adding custom songs

I placed song placeholders with these filenames under `music/`:

- `next_to_you_instrumental.mp3` — "Next to You" (instrumental)
- `cause_i_wanna_love_you_instrumental.mp3` — "Cause I Wanna Love You" (instrumental)
- `nahap_kita_amiel_sol.mp3` — "Nahap Kita" (Amiel Sol)

Please add your MP3 files with exactly those filenames into a `music` folder next to `index.html`.

If you prefer I can also replace them with public streaming links (YouTube or another host) if you provide the links.

Note: the page will also try a fallback to a `.vscode/` path if it cannot find the files in `music/`. If you accidentally pasted the MP3s into the hidden `.vscode` folder (VS Code sometimes uses it), the page should still play them. For the cleanest structure, put them in a `music` folder.
