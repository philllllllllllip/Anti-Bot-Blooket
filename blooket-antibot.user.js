// ==UserScript==
// @name         Blooket Anti-Bot
// @namespace    lemonwop
// @version      1.2.0
// @author       lemonwop
// @description  Kicks bot floods from the Blooket lobby you are hosting.
// @license      MIT
// @match        https://*.blooket.com/*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  clearInterval(window.antiBotTimer);

  const bots = new Set();
  const sent = new Map();
  let room;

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

  function findRoom() {
    const seen = new Set();
    const fibers = new Set();
    let found;

    const look = (value, depth) => {
      if (found || !value || typeof value !== 'object' || depth > 4 || value instanceof Node || seen.has(value)) return;
      seen.add(value);
      try {
        if (typeof value.send === 'function' && value.state?.players) found = value;
        else Object.values(value).forEach((child) => look(child, depth + 1));
      } catch {}
    };

    for (const el of document.querySelectorAll('*')) {
      const key = Object.keys(el).find((k) => k.startsWith('__reactFiber'));
      for (let fiber = key && el[key]; fiber && !found && !fibers.has(fiber); fiber = fiber.return) {
        fibers.add(fiber);
        look(fiber.memoizedProps, 0);
        for (let hook = fiber.memoizedState, i = 0; hook && i < 40; hook = hook.next, i++) look(hook.memoizedState, 0);
      }
      if (found) break;
    }
    return found;
  }

  function scan() {
    if (room?.connection?.isOpen !== true) room = findRoom();
    if (!room || room.state.host?.sessionId !== room.sessionId) return;

    const players = Array.from(room.state.players.values()).filter((p) => p.sessionId && !p.isKicked);

    const counts = new Map();
    for (const { name } of players) {
      const base = baseName(name);
      counts.set(base, (counts.get(base) || 0) + 1);
      if (base.length >= 3 && counts.get(base) >= 3) bots.add(base);
    }

    players
      .filter((p) => bots.has(baseName(p.name)) && Date.now() - (sent.get(p.userID) || 0) > 3000)
      .slice(0, 5)
      .forEach((p) => {
        sent.set(p.userID, Date.now());
        room.send('hostKickPlayer', { userID: p.userID });
        console.log('kicking ' + p.name);
      });
  }

  console.log('%cBlooket Anti-Bot v1%c by lemonwop on Discord', 'font-weight:bold', 'color:gray');
  window.antiBotTimer = setInterval(scan, 250);
})();
