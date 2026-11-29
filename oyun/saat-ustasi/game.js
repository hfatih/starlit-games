(() => {
  "use strict";

  const tau = Math.PI * 2;
  const wrap = n => (n % 6 + 6) % 6;
  const hour = mark => String(wrap(mark) ? wrap(mark) * 2 : 12).padStart(2, "0");
  const benches = [
    { name: "İkiz kadran", target: [0, 3], tune: [0, 0] },
    { name: "Üçlü aktarma", target: [1, 4, 2], tune: [0, 0, 1, 2, 2, 2] },
    { name: "Kule mekanizması", target: [5, 4, 2, 1], tune: [0, 1, 2, 2, 3, 3, 1] }
  ];
  function crank(arr, pick, sign) {
    arr[pick] += sign;
    if (pick > 0) arr[pick - 1] -= sign;
    if (pick + 1 < arr.length) arr[pick + 1] -= sign;
  }
  function box(ctx, x, y, w, h, radius, color) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function ring(ctx, x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function stroke(ctx, points, color, width) {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) {
      if (i === 0) ctx.moveTo(points[i], points[i + 1]);
      else ctx.lineTo(points[i], points[i + 1]);
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function type(ctx, str, x, y, font, color, align = "left") {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
  }
  function gear(ctx, x, y, radius, angle) {
    const count = 16;
    ctx.beginPath();
    for (let tooth = 0; tooth < count; tooth++) {
      for (let corner = 0; corner < 4; corner++) {
        const step = tooth + [0, .13, .57, .71][corner];
        const a = step * tau / count + angle;
        const r = (corner === 1 || corner === 2) ? radius : radius - 5;
        const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
        if (!tooth && !corner) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    const brass = ctx.createLinearGradient(0, y - radius, 0, y + radius);
    brass.addColorStop(0, "#f3ce85");
    brass.addColorStop(.45, "#af8446");
    brass.addColorStop(1, "#79553c");
    ctx.fillStyle = brass;
    ctx.fill();
    ctx.strokeStyle = "#302e29";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  function screw(ctx, x, y) {
    ring(ctx, x, y, 5, "#243a36");
    ring(ctx, x, y - 1, 4, "#b59969");
    stroke(ctx, [x - 2.5, y + 1, x + 2.5, y - 2], "#575a4e", 1.5);
  }
  const names = ["A", "B", "C", "D"];
  const benchY = 217;
  function layout(count) {
    if (count === 2) return { xs: [245, 475], radius: 73 };
    if (count === 3) return { xs: [153, 360, 567], radius: 70 };
    return { xs: [117, 279, 441, 603], radius: 61 };
  }

  window.makeGame = api => {
    let stage = 0, selected = 0, history = [], values, angles;
    let cleared = false, ended = false;
    function resetBench() {
      const spec = benches[stage];
      values = spec.target.slice();
      // Each crank is reversible. Undoing this known sequence constructs a solvable start.
      for (const pick of spec.tune) crank(values, pick, -1);
      angles = values.slice();
      selected = 0;
      cleared = false;
      history = [];
    }
    resetBench();
    api.score(0);
    function turn(pick) {
      if (ended || cleared) return;
      selected = pick;
      history.push(pick);
      crank(values, pick, 1);
      const spec = benches[stage];
      if (!values.every((number, i) => wrap(number) === spec.target[i])) return;
      cleared = true;
      api.score((stage + 1) * 200);
      if (stage === benches.length - 1) {
        ended = true;
        api.end(true, "Üç mekanizmayı da ayarladın. Saat kulesi yeniden çalışıyor!");
      }
    }
    function undo() {
      if (ended || cleared || !history.length) return;
      selected = history.pop();
      crank(values, selected, -1);
    }
    function advance() {
      if (cleared && !ended) {
        stage++;
        resetBench();
      }
    }
    function update(dt) {
      const blend = 1 - Math.exp(-16 * Math.min(.15, dt > 1 ? dt / 1000 : dt));
      for (let i = 0; i < values.length; i++) angles[i] += (values[i] - angles[i]) * blend;
    }
    function key(k) {
      if (ended) return;
      const confirm = k === "enter" || k === " " || k === "space";
      if (cleared) {
        if (confirm) advance();
        return;
      }
      if (k === "arrowleft") selected = (selected + values.length - 1) % values.length;
      else if (k === "arrowright") selected = (selected + 1) % values.length;
      else if (confirm) turn(selected);
      else if (k === "z" || k === "backspace") undo();
      else if (["1", "2", "3", "4"].includes(k) && Number(k) <= values.length) turn(Number(k) - 1);
    }
    function press(x, y) {
      if (ended) return;
      if (cleared) {
        if (x >= 458 && x <= 685 && y >= 371 && y <= 424) advance();
        return;
      }
      if (x >= 547 && x <= 683 && y >= 375 && y <= 423) { undo(); return; }
      const { xs, radius } = layout(values.length);
      for (let i = 0; i < xs.length; i++) {
        const dialHit = Math.hypot(x - xs[i], y - benchY) <= radius + 12;
        const labelHit = Math.abs(x - xs[i]) <= 65 && y >= 281 && y <= 326;
        if (dialHit || labelHit) { turn(i); break; }
      }
    }
    function drawDial(ctx, x, i, radius) {
      const y = benchY, spec = benches[stage];
      const match = wrap(values[i]) === spec.target[i];
      ring(ctx, x, y + 5, radius + 4, "#152a29");
      gear(ctx, x, y, radius, angles[i] * tau / 6);
      if (selected === i) {
        ctx.beginPath();
        ctx.arc(x, y, radius + 5, Math.PI * 1.15, Math.PI * 1.85);
        ctx.strokeStyle = "#f2d99b";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ring(ctx, x, y, radius - 10, "#564d3a");
      const face = ctx.createLinearGradient(0, y - radius, 0, y + radius);
      face.addColorStop(0, "#fff1c9");
      face.addColorStop(1, "#d4b783");
      ring(ctx, x, y, radius - 12, face);
      for (let tick = 0; tick < 30; tick++) {
        const a = tick * tau / 30 - Math.PI / 2, major = tick % 5 === 0;
        const dx = Math.cos(a), dy = Math.sin(a), r = radius - 17;
        stroke(ctx, [x + dx * (r - (major ? 8 : 3)), y + dy * (r - (major ? 8 : 3)), x + dx * r, y + dy * r], "#756646", major ? 2.3 : 1);
      }
      const target = spec.target[i] * tau / 6 - Math.PI / 2;
      const targetX = x + Math.cos(target) * (radius - 22), targetY = y + Math.sin(target) * (radius - 22);
      ctx.save();
      ctx.translate(targetX, targetY);
      ctx.rotate(target);
      ctx.fillStyle = "#207267";
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(2, -5); ctx.lineTo(2, 5); ctx.closePath(); ctx.fill();
      ctx.restore();
      const hand = angles[i] * tau / 6 - Math.PI / 2, dx = Math.cos(hand), dy = Math.sin(hand);
      stroke(ctx, [x - dx * 8, y - dy * 8, x + dx * (radius - 31), y + dy * (radius - 31)], "#b2472d", 4);
      ring(ctx, x, y, 6, "#715e40"); ring(ctx, x, y, 3.5, "#eab47b");
      const labelY = 304;
      box(ctx, x - 58, labelY - 11, 116, 24, 4, match ? "#385d4c" : "#253f3b");
      type(ctx, names[i] + "   " + hour(values[i]) + " → " + hour(spec.target[i]), x, labelY + 1, "bold 13px monospace", match ? "#caf2bc" : "#e2d3ad", "center");
    }
    function draw(ctx) {
      ctx.save();
      const bg = ctx.createLinearGradient(0, 0, 720, 450);
      bg.addColorStop(0, "#614c40"); bg.addColorStop(.52, "#47382e"); bg.addColorStop(1, "#332f2b");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 720, 450);
      for (let row = 0; row < 9; row++) {
        const y = row * 60 + 27;
        stroke(ctx, [0, y, 720, y - 7], "#332e2880", 2);
      }
      box(ctx, 20, 15, 680, 422, 18, "#192d2b");
      box(ctx, 20, 11, 680, 419, 18, "#bb9c67");
      box(ctx, 24, 15, 672, 410, 15, "#e8d7ac");
      box(ctx, 34, 90, 652, 256, 12, "#8e794f");
      box(ctx, 37, 93, 646, 249, 10, "#2f4943");
      const body = ctx.createLinearGradient(0, 100, 0, 338);
      body.addColorStop(0, "#38574f"); body.addColorStop(.6, "#415c51"); body.addColorStop(1, "#304840");
      box(ctx, 41, 97, 638, 241, 8, body);
      [49, 671].forEach(x => [105, 329].forEach(y => screw(ctx, x, y)));
      type(ctx, "SAAT USTASI", 45, 35, "bold 12px monospace", "#685b43");
      type(ctx, benches[stage].name, 44, 63, "bold 28px system-ui", "#29433c");
      type(ctx, "DÜZENEK  " + (stage + 1) + " / 3", 668, 40, "bold 13px monospace", "#4d5746", "right");
      for (let i = 0; i < 3; i++) box(ctx, 596 + i * 25, 56, 21, 5, 2, i <= stage ? "#94713f" : "#c6b795");
      type(ctx, "Kırmızı ibreyi yeşil hedefe getir.", 360, 116, "bold 15px system-ui", "#eeecd1", "center");
      const { xs, radius } = layout(values.length);
      for (let i = 1; i < xs.length; i++) {
        const from = xs[i - 1] + radius - 5, to = xs[i] - radius + 5;
        for (const gap of [-8, 8]) {
          stroke(ctx, [from, benchY + gap, to, benchY + gap], "#243b36", 5);
          stroke(ctx, [from, benchY + gap - 1, to, benchY + gap - 1], "#b39868", 1.5);
        }
        for (let j = from + 4; j <= to - 3; j += 9) {
          stroke(ctx, [j, benchY - 8, j + 5, benchY - 8], "#d9bc81", 2);
          stroke(ctx, [j, benchY + 8, j + 5, benchY + 8], "#d9bc81", 2);
        }
      }
      xs.forEach((x, i) => drawDial(ctx, x, i, radius));
      if (cleared) {
        type(ctx, "Kadranlar eşleşti!", 45, 380, "bold 18px system-ui", "#205e4d");
        type(ctx, history.length + " hamlede ayarlandı.", 45, 404, "14px system-ui", "#495240");
        box(ctx, 459, 373, 219, 43, 7, "#30564b");
        type(ctx, "Sonraki düzenek  →", 568, 394, "bold 15px system-ui", "#fff1cb", "center");
      } else {
        type(ctx, "Bir kadranı çevirince komşuları ters döner.", 43, 365, "bold 15px system-ui", "#31463c");
        type(ctx, "Dokun veya ← → ile seç, Enter ile çevir.", 43, 398, "14px system-ui", "#5b5e4b");
        box(ctx, 551, 378, 126, 36, 6, history.length ? "#526658" : "#c0bc9e");
        type(ctx, "↶  Geri al (Z)", 614, 396, "bold 13px system-ui", history.length ? "#f7edcf" : "#5d604f", "center");
      }
      ctx.restore();
    }
    return { update, draw, press, key };
  };
})();
