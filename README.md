# Sanctum Vault — your repo PWA

This IS a real PWA: installable to home screen, own icon,
opens full-screen, works offline. Members tap INSTALL THE VAULT
(Android/Chrome) or Share > Add to Home Screen (iPhone).

IMPORTANT: PWAs only install over HTTPS. GitHub Pages is HTTPS, fine.
Opening index.html as a local file will NOT install.

## Each month, do only this
1. Save the month image into `images/` with the name in config.js
   - January = `images/january.jpg`
   - February = `images/february.jpg`
2. Open `config.js`, edit that month: `topic`, `line`, `prompts`
3. Commit / push

Done. On the 1st of that month the site switches by itself.
You can load Feb, Mar, Apr in advance — future months stay hidden
until their 1st arrives.

## Files
- `config.js`  <- the ONLY file you edit each month
- `images/`    <- drop month images here
- `index.html` <- design/layout. Leave it unless changing the look

## Honest limits of this repo version
- Workbook saves in the member's own browser (localStorage),
  not in a shared database. You cannot see their answers.
- 1:1 button opens WhatsApp to you with their request pre-filled.
- Anyone with the link can open it. Payhip gates who gets the link.
