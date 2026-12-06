// ==UserScript==
// @name         Blooket Anti-Bot
// @namespace    lemonwop
// @version      1.1.0
// @author       lemonwop
// @description  Kicks bot floods from the Blooket lobby you are hosting.
// @license      MIT
// @match        https://*.blooket.com/*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  if (window.antiBot) return;
  window.antiBot = true;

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

  function findRow(el) {
    for (let node = el, depth = 0; node.parentElement && depth < 6; node = node.parentElement, depth++) {
      const twins = [...node.parentElement.children].filter((child) => child.className === node.className);
      if (node.className && twins.length >= 3 && node.querySelector('img')) return node;
    }
  }

  function scan() {
    const lobby = document.querySelector('[class*="_playerArrayContainer_"]');

    const players = [...(lobby || document.body).querySelectorAll('*')]
      .filter((el) => !el.children.length && !el.matches('script, style'))
      .map((el) => ({ el, name: el.textContent.trim() }))
      .filter(({ name }) => name && name.length <= 15);

    const groups = new Map();
    for (const { name } of players) {
      const base = baseName(name);
      if (base.length < 3) continue;
      if (!groups.has(base)) groups.set(base, new Set());
      groups.get(base).add(name);
      if (groups.get(base).size >= 3) bots.add(base);
    }

    for (const { el, name } of players) {
      if (!bots.has(baseName(name))) continue;
      if (lobby) {
        el.click();
      } else {
        const row = findRow(el);
        if (row) row.style.display = 'none';
      }
    }
  }

  console.log('%cBlooket Anti-Bot v1%c by lemonwop on Discord', 'font-weight:bold', 'color:gray');
  setInterval(scan, 300);
})();
