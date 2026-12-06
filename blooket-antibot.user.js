// ==UserScript==
// @name         Blooket Anti-Bot
// @namespace    lemonwop
// @version      1.0.0
// @author       lemonwop
// @description  Kicks bot floods from the Blooket lobby you are hosting.
// @license      MIT
// @match        https://*.blooket.com/*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const bots = new Set();
  const baseName = (name) => name.toLowerCase().replace(/[^\p{L}]/gu, '');

  const style = document.createElement('style');
  style.textContent = `
    [class*="_idNumberText_"]::after {
      content: "Protected By Anti-Bot";
      display: block;
      text-align: center;
      font: 700 18px Nunito, sans-serif;
      color: rgba(255, 255, 255, 0.75);
      text-shadow: none;
    }
  `;
  document.head.appendChild(style);

  function kickBots() {
    const lobby = document.querySelector('[class*="_playerArrayContainer_"]');
    if (!lobby) return;

    const players = [...lobby.querySelectorAll('*')].filter(
      (el) => !el.children.length && el.textContent.trim()
    );

    const counts = new Map();
    for (const player of players) {
      const base = baseName(player.textContent);
      counts.set(base, (counts.get(base) || 0) + 1);
    }

    for (const player of players) {
      const base = baseName(player.textContent);
      if (base.length >= 3 && counts.get(base) >= 3) bots.add(base);
      if (bots.has(base)) player.click();
    }
  }

  console.log('%cBlooket Anti-Bot v1%c by lemonwop on Discord', 'font-weight:bold', 'color:gray');
  setInterval(kickBots, 300);
})();
