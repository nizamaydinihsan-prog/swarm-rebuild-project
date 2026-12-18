
(() => {
  if (document.getElementById("leri-swarm")) return;

  const layer = document.createElement("div");
  layer.id = "leri-swarm";

  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: "9999",
    overflow: "hidden"
  });

  document.body.appendChild(layer);

  const style = document.createElement("style");
  style.textContent = `
    #leri-title {
      position: absolute;
      top: 28%;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      white-space: pre;
      font-family: Arial, sans-serif;
      font-weight: 800;
      font-size: clamp(20px, 5vw, 42px);
      letter-spacing: 2px;
      color: white;
      text-shadow: 0 0 18px #35aaff;
    }

    .leri-letter {
      opacity: 0;
      transform: translateY(12px);
      transition: opacity .15s, transform .2s;
    }

    .leri-letter.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .leri-cursor {
      position: absolute;
      width: 15px;
      height: 21px;
      background: #35aaff;
      clip-path: polygon(0 0, 0 100%, 35% 73%, 57% 100%, 72% 91%, 50% 65%, 100% 60%);
      filter: drop-shadow(0 0 5px #35aaff);
      will-change: transform;
    }
  `;

  document.head.appendChild(style);

  const title = document.createElement("div");
  title.id = "leri-title";

  const letters = [..."LERI CANDLESTIK"];

  letters.forEach(char => {
    const span = document.createElement("span");
    span.className = "leri-letter";
    span.textContent = char;
    title.appendChild(span);
  });

  layer.appendChild(title);

  const spans = [...title.children];
  const cursors = [];

  spans.forEach((span, i) => {
    if (span.textContent === " ") return;

    const cursor = document.createElement("div");
    cursor.className = "leri-cursor";
    layer.appendChild(cursor);

    cursors.push({
      element: cursor,
      letter: span,
      index: i
    });
  });

  const start = performance.now();

  function animate(now) {
    const cycle = (now - start) % 5200;
    const progress = Math.min(cycle / 1100, 1);

    const rect = title.getBoundingClientRect();

    cursors.forEach((cursor, i) => {
      const target = cursor.letter.getBoundingClientRect();

      const tx = target.left + target.width / 2;
      const ty = target.top + target.height / 2;

      const angle = i * 2.4;
      const radius = 120 + (i % 4) * 55;

      const sx = window.innerWidth / 2 +
        Math.cos(angle) * radius;

      const sy = window.innerHeight / 2 +
        Math.sin(angle) * radius;

      let x, y;

      if (cycle < 1100) {
        x = sx + (tx - sx) * progress;
        y = sy + (ty - sy) * progress;
      } else {
        const wave = Math.sin(cycle / 180 + i) * 12;
        x = tx + wave;
        y = ty + wave;
      }

      if (cycle > 1100 && cycle < 4000) {
        cursor.letter.classList.add("visible");
      }

      if (cycle >= 4000) {
        cursor.letter.classList.remove("visible");
        x += Math.sin(cycle / 100 + i) * 90;
        y -= (cycle - 4000) * 0.18;
      }

      cursor.element.style.transform =
        `translate(${x}px, ${y}px) rotate(${angle}rad)`;

      cursor.element.style.opacity =
        cycle >= 4000 ? "0" : "1";
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
