let patches = [];

let palettes = [
  ['#c0392b', '#e67e22', '#f1c40f', '#2c3e50'],
  ['#2980b9', '#1abc9c', '#ecf0f1', '#34495e'],
  ['#8e44ad', '#e84393', '#fdcb6e', '#2d3436'],
  ['#27ae60', '#f39c12', '#2c3e50', '#dfe6e9'],
  ['#d63031', '#00b894', '#fab1a0', '#0984e3'],
  ['#e17055', '#6c5ce7', '#ffeaa7', '#00cec9']
];

function setup() {
  createCanvas(windowWidth, windowHeight); // fill the window
  generateGrid();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  generateGrid(); // rebuild layout to fit new size
}

function generateGrid() {
  patches = [];
  let y = 0;
  while (y < height) {
    let rowH = random(35, 55);
    if (y + rowH > height) rowH = height - y;

    let x = 0;
    while (x < width) {
      let colW = rowH * random(0.85, 1.15);
      if (x + colW > width) colW = width - x;
      if (colW < 15) colW = width - x;

      patches.push({
        x, y, w: colW, h: rowH,
        jx: random(-colW * 0.03, colW * 0.03),
        jy: random(-rowH * 0.03, rowH * 0.03),
        jw: colW * random(1.02, 1.12),
        jh: rowH * random(1.02, 1.12),
        paletteSeq: [random(palettes), random(palettes), random(palettes)],
        phase: random(TWO_PI),
        speed: random(0.25, 0.5)
      });
      x += colW;
    }
    y += rowH;
  }
}

function draw() {
  background(20);
  let t = frameCount * 0.02;

  for (let p of patches) {
    let cycle = ((t * p.speed + p.phase) % TWO_PI) / TWO_PI * 3;
    let idx = floor(cycle) % 3;
    let nextIdx = (idx + 1) % 3;
    let localAmt = cycle - floor(cycle);
    let amt = localAmt * localAmt * (3 - 2 * localAmt);

    push();
    translate(p.x + p.w / 2 + p.jx, p.y + p.h / 2 + p.jy);
    noStroke();

    let steps = 4;
    for (let i = 0; i < steps; i++) {
      let cA = color(p.paletteSeq[idx][i]);
      let cB = color(p.paletteSeq[nextIdx][i]);
      let c = lerpColor(cA, cB, amt);

      let sw = p.jw * (1 - i * 0.2);
      let sh = p.jh * (1 - i * 0.2);
      fill(c);
      rectMode(CENTER);
      rect(0, 0, sw, sh, 3);
    }
    pop();
  }
}
