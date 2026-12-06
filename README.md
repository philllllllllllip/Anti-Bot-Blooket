<div align="center">

# Blooket Anti-Bot

**Kicks bot floods out of the Blooket lobby you're hosting.**

<img src="screenshots/bot-flood.png" alt="A Blooket host lobby filled with 60 bots named flood1, flood2 and so on" width="640">

</div>

## Paste into a running game

1. On the host tab, open the console (`Cmd+Option+J` on Mac, `Ctrl+Shift+J` on Windows). Don't reload.
2. Copy all of [`console.js`](console.js), paste it and press Enter. If Chrome blocks the paste, type `allow pasting` first.

## Install as a userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, you may also need to turn on **Allow User Scripts** in the extension's settings.
2. Create a new script, paste in [`blooket-antibot.user.js`](blooket-antibot.user.js) and save.
3. Reload your host page. **Protected By Anti-Bot** appears under the game code.

## How it works

Players count as bots when 3 or more have look-alike names, such as `flood1`, `flood2` and `flood3`.

| When | What happens |
|---|---|
| Lobby | Bots are kicked |
| Mid-game | Bots are hidden from your screen. They stay in the game |

Bots with unrelated names aren't caught, and real players with matching names are treated as bots.

## License

[MIT](LICENSE). Made by **lemonwop** on Discord. Not affiliated with Blooket.
