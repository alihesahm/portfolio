/* =========================================================
   Steel portal-frame shed + tower crane, drawn as SVG lines.
   Shared by the home page hero (animated) and print.html (static).
   ========================================================= */
window.drawSteelFrame = function (svg, opts) {
  "use strict";
  const animate = !opts || opts.animate !== false;
  const pendingBays = (opts && opts.pendingBays) || [];
  const NS = "http://www.w3.org/2000/svg";
  let n = 0;
  const line = (x1, y1, x2, y2, cls) => {
    const el = document.createElementNS(NS, "line");
    el.setAttribute("x1", x1); el.setAttribute("y1", y1);
    el.setAttribute("x2", x2); el.setAttribute("y2", y2);
    if (animate) {
      el.setAttribute("pathLength", "1");
      el.setAttribute("class", "draw " + (cls || ""));
      el.style.animationDelay = Math.min(n++ * 0.012, 2.4) + "s";
    } else if (cls) {
      el.setAttribute("class", cls);
    }
    svg.appendChild(el);
  };

  const G = 372;                       // ground
  const L0 = 200, R0 = 420, EAVE = 110, RISE = 40;
  const DX = 32, DY = -17, BAYS = 6;
  const pt = (x, y, i) => [x + DX * i, y + DY * i];
  const frame = (i) => {
    const [lb, lbY] = pt(L0, G, i), [rb] = pt(R0, G, i);
    const eY = lbY - EAVE, rX = (lb + rb) / 2, rY = eY - RISE;
    return { lb, rb, gY: lbY, eY, rX, rY };
  };

  line(16, G, 624, G, "thin");
  for (let i = 0; i <= BAYS; i++) {      // portal frames
    const f = frame(i);
    const cls = i === 0 || i === BAYS ? "" : "thin";
    line(f.lb, f.gY, f.lb, f.eY, cls);
    line(f.rb, f.gY, f.rb, f.eY, cls);
    line(f.lb, f.eY, f.rX, f.rY, cls);
    line(f.rX, f.rY, f.rb, f.eY, cls);
  }
  const a = frame(0), b = frame(BAYS);
  line(a.lb, a.eY, b.lb, b.eY);           // eaves + ridge + base
  line(a.rb, a.eY, b.rb, b.eY);
  line(a.rX, a.rY, b.rX, b.rY);
  line(a.rb, a.gY, b.rb, b.gY, "thin");
  line(a.lb, a.gY, b.lb, b.gY, "thin");
  // purlins, one segment per bay; segments in pendingBays start as dashed "ghost" lines
  const pending = [];
  [1 / 3, 2 / 3].forEach((k, ki) => {
    line(a.rb, a.gY - EAVE * k, b.rb, b.gY - EAVE * k, "thin");   // side girts
    for (let j = 0; j < BAYS; j++) {
      const f = frame(j);
      [[f.lb + (f.rX - f.lb) * k, f.eY + (f.rY - f.eY) * k],
       [f.rX + (f.rb - f.rX) * k, f.rY + (f.eY - f.rY) * k]].forEach(([x, y], side) => {
        if (!pendingBays.includes(j)) return line(x, y, x + DX, y + DY, "thin");
        const el = document.createElementNS(NS, "line");
        el.setAttribute("x1", x); el.setAttribute("y1", y);
        el.setAttribute("x2", x + DX); el.setAttribute("y2", y + DY);
        el.setAttribute("class", "ghost");
        svg.appendChild(el);
        pending.push({ el, x1: x, y1: y, x2: x + DX, y2: y + DY, order: j * 4 + side * 2 + ki });
      });
    }
  });
  pending.sort((p, q) => p.order - q.order);   // front bay first, left slope before right
  [[0, 1], [BAYS - 1, BAYS]].forEach(([i, j]) => {   // wall + roof bracing
    const f = frame(i), g = frame(j);
    line(f.rb, f.gY, g.rb, g.eY, "hl");
    line(f.rb, f.eY, g.rb, g.gY, "hl");
    line(f.lb, f.eY, g.rX, g.rY, "hl");
    line(f.rX, f.rY, g.lb, g.eY, "hl");
  });

  // tower crane
  const M1 = 86, M2 = 104, TOP = 44, JB = 56;
  line(M1, G, M1, TOP); line(M2, G, M2, TOP);
  for (let y = G; y > TOP + 10; y -= 22) { line(M1, y, M2, y - 22, "thin"); line(M1, y - 22, M2, y - 22, "thin"); }
  line(M1, TOP, 95, 8); line(M2, TOP, 95, 8);
  line(M2, TOP, 548, TOP); line(M2, JB, 566, JB); line(548, TOP, 566, JB);
  for (let x = M2; x < 548; x += 18) line(x, JB, x + 9, TOP, "thin"), line(x + 9, TOP, x + 18, JB, "thin");
  line(M1, TOP, 22, TOP); line(M1, JB, 22, JB); line(22, TOP, 22, JB);
  line(26, JB, 26, 76); line(52, JB, 52, 76); line(26, 76, 52, 76);
  line(95, 8, 330, TOP, "thin"); line(95, 8, 30, TOP, "thin");

  // drafting callouts: target point -> elbow -> label
  const callout = (tx, ty, ex, ey, label, anchor) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "callout");
    const shoulder = anchor === "end" ? ex - 14 : ex + 14;
    g.innerHTML =
      `<circle cx="${tx}" cy="${ty}" r="2.2"/>` +
      `<line x1="${tx}" y1="${ty}" x2="${ex}" y2="${ey}"/>` +
      `<line x1="${ex}" y1="${ey}" x2="${shoulder}" y2="${ey}"/>` +
      `<text x="${anchor === "end" ? shoulder - 4 : shoulder + 4}" y="${ey + 3}" text-anchor="${anchor}">${label}</text>`;
    svg.appendChild(g);
  };
  const f0 = frame(0), f5 = frame(BAYS - 1), f6 = frame(BAYS);
  callout(M1, 118, 66, 104, "TOWER CRANE", "end");
  callout((f0.lb + f0.rX) / 2, (f0.eY + f0.rY) / 2, 232, 112, "PORTAL FRAME", "end");
  callout(a.lb + (b.rX - a.lb) * 0.55, a.eY + (b.rY - a.eY) * 0.55 - 6, 400, 96, "ROOF PURLINS", "start");
  callout((f5.rb + f6.rb) / 2, (f5.gY + f6.eY) / 2 + 6, 600, 104, "X-BRACING", "end");

  return { pending, JB };
};
