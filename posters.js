// One silent foreground shared by the active poster. All positions are
// derived from elapsed time, so a slow device never has to catch up on frames.
(() => {
  const mobile = matchMedia("(max-width: 720px), (pointer: coarse) and (max-width: 960px) and (max-height: 500px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector("#motion");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  const tau = Math.PI * 2;
  const palette = ["#ff5786", "#ffe276", "#84fff2", "#bf91ff", "#fff6bb"];
  const points = Array.from({ length: 160 }, () => ({
    u: Math.random(), v: Math.random(), depth: Math.random(),
    phase: Math.random() * tau, rate: .65 + Math.random() * .75,
  }));
  let card, effect, frame, last, width, height, scale;
  let elapsed = 0;
  let paused = reduced.matches;

  function glow(x, y, r, color) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + "00");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function streak(x, y, dx, dy, size, color) {
    ctx.lineWidth = size;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }

  function spark(x, y, size, color) {
    glow(x, y, size * 1.7, color);
    ctx.fillStyle = "#fffefa";
    ctx.beginPath();
    for (let i = 0; i < 8; ++i) {
      const r = i % 2 ? size * .21 : size;
      ctx.lineTo(x + r * Math.cos(i * tau / 8), y + r * Math.sin(i * tau / 8));
    }
    ctx.closePath();
    ctx.fill();
  }

  function petals(p, i, t, depth) {
    const phase = p.phase + t * p.rate;
    const y = (p.v + t * .064 * p.rate * depth) % 1;
    const x = (p.u + .065 * Math.sin(phase) + y * .32) % 1;
    ctx.save();
    ctx.translate(x * (width + 52) - 26, y * (height + 64) - 32);
    ctx.rotate(phase * .72 + Math.sin(phase));
    ctx.scale(depth * scale, depth * scale * (.25 + .75 * Math.abs(Math.cos(phase))));
    if (effect === "confetti" || effect === "candy") {
      ctx.fillStyle = palette[i % palette.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 1.9, 0, 0, tau);
      ctx.fill();
    } else if (effect === "maple") {
      ctx.fillStyle = i % 2 ? "#d64119" : "#ae1510";
      ctx.beginPath();
      for (const [x, y] of [[0,-10],[2,-4],[6,-7],[4,-1],[9,-2],[6,2],[8,4],[1,6],[0,10],[-1,6],[-8,4],[-6,2],[-9,-2],[-4,-1],[-6,-7],[-2,-4]]) {
        ctx.lineTo(x, y);
      }
      ctx.fill();
    } else {
      ctx.fillStyle = effect === "meadow" ? "#c4e866" : i % 2 ? "#ffb1d0" : "#fff2f3";
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.bezierCurveTo(-3, -7, 7, -6, 8, 0);
      ctx.bezierCurveTo(3, 4, 0, 6, -8, 0);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    const rain = effect === "rain";
    const rush = effect === "dash" || effect === "coins" || effect === "plasma";
    const flutter = ["petals", "meadow", "maple", "candy", "confetti"].includes(effect);
    const light = { frost: "#afffff", pixels: "#b2ff51", jade: "#90ffdc", flare: "#ff7730", embers: "#ff9b26", fireflies: "#ffc144" }[effect] || "#ffdb7b";
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (rain) {
      ctx.globalAlpha = .42 + .12 * Math.sin(t * 3.8);
      glow(width * .64, height * .422, 42 * scale, "#ffd37f");
    } else if (effect === "petals" || effect === "jade" || effect === "flare") {
      ctx.globalAlpha = .26 + .16 * Math.sin(t * 2.8);
      glow(width * .59, height * (effect === "flare" ? .25 : .57), 77 * scale, "#ffbf46");
    }
    ctx.restore();

    for (let i = 0; i < (rain ? 160 : rush ? 42 : 34); i++) {
      const p = points[i];
      const d = .38 + 1.13 * p.depth;
      const phase = t * p.rate;
      const pulse = .5 + .5 * Math.sin(p.phase + phase * 2.6);
      ctx.globalAlpha = .34 + .56 * p.depth;
      if (rain) {
        const fall = (p.v + phase * (.45 + .62 * d)) % 1;
        const x = ((p.u + 1 - fall * .43) % 1) * width;
        ctx.globalAlpha = .14 + .32 * p.depth;
        streak(x, fall * height, 5 * d, -22 * d, .7 * d, "#e8f9ff");
      } else if (rush) {
        const progress = (p.v + phase * .42) % 1;
        const radius = .15 + progress ** 2 * .94;
        const x = width * radius * Math.cos(p.phase);
        const y = height * radius * Math.sin(p.phase);
        const sx = width * .5 + x, sy = height * .42 + y;
        ctx.globalAlpha = .72 * Math.sin(progress * Math.PI);
        if (effect === "coins" && i % 4 === 0) {
          const r = 13 * progress * scale;
          ctx.beginPath();
          ctx.ellipse(sx, sy, r * (.15 + .85 * Math.abs(Math.cos(phase * 4))), r, -.3, 0, tau);
          ctx.fillStyle = "#ffc235";
          ctx.fill();
          ctx.lineWidth = 1.3;
          ctx.strokeStyle = "#fff294";
          ctx.stroke();
        } else {
          const color = effect === "coins" ? "#ffe19b" : i % 2 ? "#e9feff" : "#52ceff";
          streak(sx, sy, x * .14, y * .14, d * 1.25, color);
        }
      } else if (flutter && i < 17) {
        petals(p, i, t, d);
      } else if (effect === "splash" || (effect === "meadow" && i > 19)) {
        const f = (phase * .7 + p.v) % 1;
        const x = width * (.5 + (p.u - .5) * (1 + .3 * f));
        const y = height * (.64 - f * (1 - f) * d * .65);
        ctx.globalAlpha = .82 * Math.sin(f * Math.PI);
        streak(x, y, 1.5 * (p.u - .5), (f - .5) * 9, 1.8 * d, "#ecfcff");
      } else if (effect === "comets" && i < 8) {
        const f = (phase * .33 + p.u) % 1;
        const x = width * (1.5 - f * 1.8), y = height * (p.v * .58 + f * .46 - .22);
        streak(x, y, d * 33, -d * 19, d, "#ffcb91");
        spark(x, y, d * 5, "#ff8b35");
      } else {
        const f = (p.v + phase * .085 * d) % 1;
        const x = width * p.u + Math.sin(phase * 1.17 + p.phase) * 21;
        const y = height * (1 - f);
        ctx.globalAlpha = pulse * Math.sin(f * Math.PI);
        const size = d * scale * (1.1 + 3 * pulse);
        if (effect === "pixels") {
          ctx.fillStyle = light;
          ctx.fillRect(x, y, size, size);
        } else if (effect === "dust" || effect === "embers" || effect === "flare") {
          glow(x, y, size * 1.75, light);
          streak(x, y, -d * 1.3, d * 4, d, "#ffefba");
        } else {
          spark(x, y, size, light);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function animate(now) {
    if (!last || now - last >= 32) {
      if (last) elapsed += Math.min(.1, (now - last) / 1000);
      draw(elapsed);
      last = now;
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    const visible = card && mobile.matches && !document.body.classList.contains("overview");
    const playing = visible && !paused && !document.hidden;
    toggle.hidden = !visible;
    toggle.dataset.paused = String(paused);
    toggle.setAttribute("aria-label", paused ? "播放封面动效" : "暂停封面动效");
    card?.classList.toggle("in-view", Boolean(visible));
    card?.classList.toggle("moving", Boolean(playing));
    if (!visible) {
      canvas.remove();
      return;
    }
    const cover = card.querySelector(".card-cover");
    if (playing && ctx) {
      if (canvas.parentElement !== cover) cover.append(canvas);
      const ratio = Math.min(devicePixelRatio, 1.5);
      width = cover.clientWidth;
      height = cover.clientHeight;
      scale = Math.min(1.3, Math.max(.8, width / 390));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      frame = requestAnimationFrame(animate);
    }
  }

  window.setPoster = next => {
    if (next !== card) {
      card?.classList.remove("in-view", "moving");
      canvas.remove();
      card = next;
      effect = card?.dataset.effect;
      elapsed = 0;
    }
    sync();
  };
  toggle.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("resize", sync);
})();
