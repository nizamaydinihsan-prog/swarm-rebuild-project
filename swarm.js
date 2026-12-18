
(() => {
  if (document.getElementById("swarm-rebuild-layer")) return;

  const layer = document.createElement("div");
  layer.id = "swarm-rebuild-layer";

  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: "2147483647",
    overflow: "hidden"
  });

  const cursors = [];

  for (let i = 0; i < 12; i++) {
    const dot = document.createElement("div");

    Object.assign(dot.style, {
      position: "absolute",
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      background: "#35aaff",
      boxShadow: "0 0 10px #35aaff",
      left: "0",
      top: "0",
      opacity: "0"
    });

    layer.appendChild(dot);
    cursors.push({
      element: dot,
      x: 0,
      y: 0
    });
  }

  document.documentElement.appendChild(layer);

  let mouseX = -100;
  let mouseY = -100;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function animate() {
    cursors.forEach((cursor, index) => {
      const angle = (index / cursors.length) * Math.PI * 2;
      const targetX = mouseX + Math.cos(angle) * 30;
      const targetY = mouseY + Math.sin(angle) * 30;

      cursor.x += (targetX - cursor.x) * 0.15;
      cursor.y += (targetY - cursor.y) * 0.15;

      cursor.element.style.transform =
        `translate(${cursor.x}px, ${cursor.y}px)`;

      cursor.element.style.opacity =
        mouseX < 0 ? "0" : "1";
    });

    requestAnimationFrame(animate);
  }

  animate();
})();
