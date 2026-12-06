<div align="center">

# Blooket Anti-Bot

**Kicks bot floods out of the Blooket lobby you're hosting.**

<img src="screenshots/bot-flood.png" alt="A Blooket host lobby filled with 60 bots named flood1, flood2 and so on" width="640">

</div>

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, you may also need to turn on **Allow User Scripts** in the extension's settings.
2. Create a new script, paste in [`blooket-antibot.user.js`](blooket-antibot.user.js) and save.
3. Reload your host page. **Protected By Anti-Bot** appears under the game code.

## How it works

When 3 or more players have look-alike names, such as `flood1`, `flood2` and `flood3`, they're all kicked.

Bots with unrelated names aren't caught, and real players with matching names are kicked too.

## License

[MIT](LICENSE). Made by **lemonwop** on Discord. Not affiliated with Blooket.
