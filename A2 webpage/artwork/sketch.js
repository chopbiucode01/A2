'use strict';

const SETTINGS = {
  reference: { width: 614, height: 346 },
  physicsStep: 1000 / 120,
  gravity: 250,
  spawnInterval: 175,
  spawnJitter: 0.45,
  horizontalSpeed: 0,
  angularSpeed: 1.2,
  startingAngle: 0,
  bounce: 0.07,
  maxFallSpeed: 12,
  maxHorizontalSpeed: 6,
  maxAngularSpeed: 1.4,
  drag: 0,
  friction: 0.24,
  maxAirborne: 5,
  itemScale: 0.24,
  mapBlur: 2.6,
  restoration: {"duration":2400,"background":[[0,"#083aa8"],[0.03125,"#083aa8"],[0.0625,"#083ba8"],[0.09375,"#0a3ca9"],[0.125,"#0b3da9"],[0.15625,"#0d3eaa"],[0.1875,"#0e40aa"],[0.21875,"#1142ab"],[0.25,"#1345ac"],[0.28125,"#1648ad"],[0.3125,"#194bae"],[0.34375,"#1e4eaf"],[0.375,"#2252b0"],[0.40625,"#2756b2"],[0.4375,"#2d5bb3"],[0.46875,"#3360b5"],[0.5,"#3a65b7"],[0.53125,"#416ab9"],[0.5625,"#4971bb"],[0.59375,"#5076bd"],[0.625,"#597dc0"],[0.65625,"#6385c3"],[0.6875,"#6c8bc5"],[0.71875,"#7793c8"],[0.75,"#829ccb"],[0.78125,"#8ca3ce"],[0.8125,"#98acd1"],[0.84375,"#a4b4d4"],[0.875,"#b0bed8"],[0.90625,"#bec9db"],[0.9375,"#cad2de"],[0.96875,"#d9dde2"],[1,"#e8e9e6"]],"map":[{"min":625,"max":899,"stops":[[235,235,229],[235,235,229],[231,233,226],[226,230,223],[221,227,220],[216,224,217],[210,220,214],[204,216,210],[198,212,206],[192,209,203],[185,204,198],[177,200,194],[170,195,189],[162,190,184],[154,185,179],[150,183,177],[150,183,177]]},{"min":37,"max":590,"stops":[[235,235,229],[222,227,221],[213,222,216],[203,216,209],[216,224,217],[204,217,210],[198,213,207],[184,204,198],[172,196,190],[161,189,184],[146,181,175],[133,172,167],[119,164,159],[110,157,153],[82,140,136],[65,129,125],[58,125,121]]},{"min":259,"max":682,"stops":[[235,235,229],[208,219,213],[202,215,209],[195,211,205],[188,206,200],[182,202,197],[175,198,192],[170,195,190],[166,193,187],[160,189,183],[154,185,179],[149,182,177],[143,178,173],[136,174,169],[128,169,164],[118,163,158],[118,163,158]]},{"min":1640,"max":1943,"stops":[[235,235,229],[195,211,205],[191,208,202],[188,206,200],[183,203,197],[177,199,194],[175,198,192],[170,195,189],[164,192,186],[160,189,183],[155,185,180],[149,182,176],[143,178,173],[137,174,169],[131,171,166],[129,170,165],[129,170,165]]},{"min":750,"max":1299,"stops":[[235,235,229],[229,232,225],[226,230,223],[223,228,222],[220,226,220],[217,224,218],[214,222,216],[210,220,214],[207,218,212],[203,216,209],[199,213,207],[195,211,205],[191,208,202],[186,205,199],[183,203,197],[177,200,194],[173,197,191]]},{"min":751,"max":1916,"stops":[[235,235,229],[224,229,222],[217,224,218],[209,219,213],[200,214,208],[190,207,201],[179,201,195],[168,194,188],[157,187,181],[144,179,174],[132,171,166],[118,163,158],[104,154,149],[90,145,140],[75,136,132],[59,125,122],[50,120,117]]}]},
  gas: {
    color: '#ff794f',
    treeDensity: 60,
    ensureSpread: true,
    cellSize: 3,
    maxCells: 300000,
    stepsPerSecond: 48,
    delay: 700,
    regionSize: 90,
    regionCoverage: 0.22,
    regionSeedInterval: [140, 320]
  },
  zone: { left: 157, right: 449, top: 49, bottom: 257 },
  selection: {
    settledFor: 900, textDuration: 900, openDuration: 1100,
    handLower: 22, handRotation: 12, bounce: 0.9,
    fadeDuration: 550, reverseDuration: 850, handGasDuration: 850, particleGravity: 260,
    zone: { left: 95, right: 519, top: 32, bottom: 280 }
  },
  hands: {
    x: 117.5, y: 178, scale: 0.32, width: 1146, height: 416,
    parts: [{"file":"hand-left.png","side":"left","sourceX":-2,"sourceY":-2,"x":0,"y":0,"scale":1,"rotation":0},{"file":"hand-right.png","side":"right","sourceX":648,"sourceY":6,"x":0,"y":0,"scale":1,"rotation":0}]
  },
  items: [
    { file: 'bicycle.png', category: 'positive', count: [2, 3], name: 'Bicycle', scale: 1.15, levelAngle: -21.17, origin: [147.4464,107.6527], hitbox: [[[86,48],[128,38],[140,39],[156,114],[154,125],[146,135],[127,145],[113,138],[95,125]],[[128,32],[131,19],[138,19],[140,39],[128,38]],[[236,49],[239,46],[257,39],[267,42],[267,50],[260,57],[242,62]],[[231,70],[236,49],[242,62],[245,76],[239,107],[232,106]],[[110,7],[112,0],[160,19],[160,25],[116,16]],[[95,125],[73,141],[45,144],[24,136],[11,124],[0,96],[1,79],[11,58],[27,44],[45,38],[67,39],[86,48]],[[176,152],[184,130],[202,113],[217,107],[232,106],[239,107],[255,112],[269,123],[282,150],[282,169],[277,184],[259,204],[239,212],[209,209],[189,195],[177,172]],[[231,70],[233,86],[156,114],[140,39]]] },
    { file: 'oil-barrel.png', category: 'negative', count: [1, 3], name: 'Oil barrel', scale: 1.15, levelAngle: 15.53, origin: [66.1984,80.039], hitbox: [[[0,28],[35,12],[88,0],[97,2],[131,130],[118,141],[90,152],[41,158],[34,153]]] },
    { file: 'fuel-can.png', category: 'negative', count: [1, 3], name: 'Fuel can', scale: 1.15, levelAngle: 19.95, origin: [75.4932,55.2275], hitbox: [[[27,27],[0,20],[29,17]],[[27,27],[29,17],[43,22],[47,28],[37,39],[30,37]],[[36,49],[37,39],[52,14],[89,0],[97,5],[125,87],[114,95],[62,111],[57,107]]] },
    { file: 'motorcycle.png', category: 'negative', count: [1, 2], name: 'Motorcycle', scale: 1.15, levelAngle: 0.5, origin: [137.8657,102.3483], hitbox: [[[155,27],[173,0],[202,12],[200,29],[175,39],[168,38]],[[159,77],[175,39],[186,34],[202,65]],[[0,47],[1,39],[127,45],[134,59],[120,88],[52,82],[34,78],[10,63]],[[52,82],[136,89],[183,93],[193,109],[190,128],[184,135],[158,141],[94,141]],[[183,93],[213,85],[246,81],[259,85],[275,98],[284,117],[284,136],[275,156],[264,166],[245,173],[213,166],[202,156],[193,136]],[[260,73],[261,77],[237,76],[232,62]],[[232,62],[237,76],[213,85],[183,93],[136,89],[159,77],[202,65]],[[7,111],[23,90],[52,82],[94,141],[81,163],[61,173],[40,173],[19,162],[5,137]]] },
    { file: 'waste-bag.png', category: 'negative', count: [3, 5], name: 'Waste bag', crop: { x: 28, y: 0, width: 131, height: 147 }, scale: 1.15, levelAngle: 1.9, origin: [61.454,84.4076], hitbox: [[[40,15],[50,0],[73,2],[69,15],[56,27]],[[10,24],[22,7],[30,7],[56,27],[56,34],[32,47]],[[0,123],[4,74],[32,47],[56,34],[74,33],[110,45],[129,76],[128,108],[108,134],[91,145],[24,147],[13,141]]] },
    { file: 'train.png', category: 'positive', count: [1, 1], name: 'Train', levelAngle: 33.68, scale: 1.2, origin: [223.682,149.2263], hitbox: [[[422,0],[468,6],[468,23],[29,319],[8,323],[1,317],[8,284],[36,232],[377,5]]] },
    { file: 'wind-turbine.png', category: 'positive', count: [1, 3], name: 'Wind turbine', levelAngle: -28.65, origin: [108.951,176.9724], hitbox: [[[10,354],[3,348],[6,339],[140,102],[149,118],[24,358]],[[0,93],[140,87],[137,96],[101,102],[11,101],[4,100]],[[167,107],[165,115],[159,119],[149,118],[140,102],[137,96],[140,87],[155,88]],[[159,119],[168,127],[172,139],[199,240],[191,242],[149,118]],[[140,87],[172,56],[244,0],[252,4],[155,88]]] }
  ]
};

let engine;
let artwork = {};
let items = [];
let walls = [];
let layout;
let backgroundLayer;
let restoredBackgroundLayer;
let restoredMap;
let ready = false;
let physicsClock = 0;
let spawnClock = 0;
let nextSpawnDelay = 0;
let blockedClock = 0;
let finished = false;
let runTargets = new Map();
let gas;
let gasPattern;
let gasLayers;
let sceneCanvas;
let instruction;
let endingText;
let controls;
let ambientAudio;
let contactAudio = { buffer: null, loading: null, sources: new Set() };
let correctAudio = { buffer: null, loading: null, sources: new Set() };
let incorrectAudio = { buffer: null, loading: null, sources: new Set() };
let apocalypseAudio = { buffer: null, loading: null, sources: new Set() };
let soundEnabled = false;
let audioStarting = false;
let savingPng = false;
let localArtwork;
let handGas;
let fallout = [];
let viewportGas;
let viewportGasPattern;
const HAND_GAS_DATA = {"left":{"columns":84,"rows":69,"data":[[0,5,7],[1,2,17],[2,1,20],[3,0,36],[4,0,39],[5,0,42],[6,1,45],[7,1,47],[8,2,48],[9,2,50],[10,3,50],[11,4,50],[12,6,49],[13,8,48],[14,10,47],[15,20,37],[16,21,37],[17,23,36],[18,25,34],[19,27,33],[20,28,33],[21,29,33],[22,29,33],[23,28,35],[24,28,36],[25,28,37],[26,28,38],[27,27,41],[28,27,43],[29,27,45],[30,26,46],[31,25,48],[32,24,49],[33,23,50],[34,21,53],[35,20,54],[36,19,55],[37,19,55],[38,18,56],[39,17,57],[40,16,59],[41,16,59],[42,16,59],[43,15,60],[44,15,60],[45,15,60],[46,15,60],[47,14,61],[48,14,62],[49,14,16,31,45],[50,14,15,32,44],[51,15,13,31,48],[52,16,10,31,51],[53,18,6,31,51],[54,31,52],[55,31,52],[56,31,52],[57,31,15,47,35],[58,31,14,47,35],[59,32,12,47,34],[60,32,11,48,32],[61,34,8,48,29],[62,37,2,48,19,69,4],[63,48,17],[64,49,15],[65,49,13],[66,50,11],[67,51,8]]},"right":{"columns":84,"rows":69,"data":[[0,71,7],[1,64,17],[2,62,20],[3,47,36],[4,44,39],[5,41,42],[6,37,46],[7,35,47],[8,33,48],[9,31,50],[10,30,50],[11,29,50],[12,28,49],[13,27,48],[14,26,47],[15,26,38],[16,25,37],[17,24,36],[18,24,34],[19,23,34],[20,22,33],[21,22,32],[22,21,33],[23,20,35],[24,19,36],[25,18,37],[26,17,39],[27,15,41],[28,13,43],[29,12,44],[30,11,46],[31,10,48],[32,10,49],[33,10,51],[34,9,53],[35,9,54],[36,9,55],[37,9,56],[38,9,56],[39,9,57],[40,9,58],[41,9,58],[42,8,60],[43,8,60],[44,8,60],[45,8,60],[46,8,61],[47,8,61],[48,7,62],[49,7,45,53,16],[50,7,44,54,15],[51,4,48,55,13],[52,1,51,57,10],[53,1,51,59,7],[54,0,53],[55,0,53],[56,0,53],[57,1,35,37,15],[58,1,35,38,14],[59,2,34,39,12],[60,4,32,40,11],[61,6,29,41,9],[62,10,5,17,18,44,3],[63,18,17],[64,19,16],[65,21,13],[66,22,11],[67,24,8]]}};
const HAND_PARTICLE_ROWS = [[30,20,6,27,3,75,5],[31,20,14,68,13],[32,20,16,65,15],[33,21,16,64,15],[34,26,12,63,15],[35,28,10,62,11],[36,29,10,61,11],[37,28,12,60,12],[38,28,14,59,13],[39,28,15,58,14],[40,26,17,57,16],[41,25,18,57,17],[42,25,18,57,18],[43,24,19,57,19],[44,24,19,57,6,64,12],[45,24,5,30,14,57,19],[46,25,2,29,17,55,16,72,4],[47,29,5,35,11,54,17],[48,30,4,35,10,54,11,66,5],[49,35,6,56,9,67,3],[50,35,4,60,5],[51,62,2]];
let interaction = { phase: 'falling', opening: 0, pointer: { present: false } };
const HAND_REST_POSES = SETTINGS.hands.parts.map(hand => ({ x: hand.x, y: hand.y, rotation: hand.rotation }));

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load ' + file));
    if (window.location.protocol === 'file:') {
      localArtwork ||= JSON.parse(document.getElementById('local-artwork').textContent);
      image.src = localArtwork[file];
    } else image.src = 'assets/' + file;
  });
}

function setup() {
  pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent('artwork');
  canvas.attribute('aria-label', 'Illustrated objects falling into two hands');
  engine = Matter.Engine.create({
    enableSleeping: true,
    positionIterations: 8,
    velocityIterations: 8
  });
  Matter.Events.on(engine, 'collisionStart', handleItemContacts);
  setupSelection(canvas.elt);
  setupProductControls();
  const files = ['ending-message.svg', 'world-map.png', ...SETTINGS.hands.parts.map(hand => hand.file), ...SETTINGS.items.map(item => item.file)];
  Promise.all(files.map(async file => {
    artwork[file] = await loadImageElement(file);
  })).then(() => {
    for (const asset of SETTINGS.items) {
      const image = artwork[asset.file];
      asset.crop ||= { x: 0, y: 0, width: image.width, height: image.height };
    }
    for (const hand of SETTINGS.hands.parts) hand.fingers = makeFingerLayer(hand);
    restoredMap = makeRestoredMap();
    rebuildLayout();
    ready = true;
    restartScene();
    controls.reload.disabled = false;
    controls.save.disabled = false;
  }).catch(error => {
    const message = document.getElementById('load-error');
    message.textContent = error.message;
    message.hidden = false;
  });
}

function getLayout() {
  const scale = Math.min(width / SETTINGS.reference.width, height / SETTINGS.reference.height);
  const x = (width - SETTINGS.reference.width * scale) / 2;
  const y = (height - SETTINGS.reference.height * scale) / 2;
  const progress = smoothStep(interaction.opening || 0);
  const zone = {};
  for (const key of ['left', 'right', 'top', 'bottom']) {
    zone[key] = SETTINGS.zone[key] + (SETTINGS.selection.zone[key] - SETTINGS.zone[key]) * progress;
  }
  return {
    x, y, scale,
    left: x + zone.left * scale, right: x + zone.right * scale,
    top: y + zone.top * scale, bottom: y + zone.bottom * scale
  };
}

function traceFingers(context) {
  context.moveTo(74, 332);
  context.lineTo(84, 281);
  context.bezierCurveTo(89, 244, 109, 215, 128, 205);
  context.bezierCurveTo(157, 196, 178, 205, 184, 226);
  context.bezierCurveTo(191, 246, 176, 278, 163, 294);
  context.lineTo(184, 299);
  context.bezierCurveTo(221, 254, 267, 211, 293, 209);
  context.bezierCurveTo(321, 206, 337, 228, 327, 255);
  context.bezierCurveTo(317, 286, 297, 316, 283, 333);
  context.lineTo(286, 347);
  context.bezierCurveTo(326, 311, 370, 277, 394, 267);
  context.bezierCurveTo(417, 258, 442, 265, 450, 280);
  context.bezierCurveTo(455, 290, 453, 300, 450, 307);
  context.bezierCurveTo(482, 302, 500, 322, 496, 340);
  context.lineTo(510, 430);
  context.lineTo(60, 430);
  context.closePath();
}

function makeFingerLayer(hand) {
  const image = artwork[hand.file];
  const layer = document.createElement('canvas');
  layer.width = image.width; layer.height = image.height;
  const context = layer.getContext('2d');
  context.beginPath();
  context.save();
  context.translate(-hand.sourceX, -hand.sourceY);
  if (hand.side === 'right') {
    context.translate(SETTINGS.hands.width, 8);
    context.scale(-1, 1);
  }
  traceFingers(context);
  context.restore();
  context.clip();
  context.drawImage(image, 0, 0);
  return layer;
}

function rebuildLayout() {
  const previous = layout;
  layout = getLayout();
  if (previous) {
    const ratio = layout.scale / previous.scale;
    for (const item of items) {
      Matter.Body.scale(item.body, ratio, ratio);
      Matter.Body.setPosition(item.body, {
        x: layout.x + (item.body.position.x - previous.x) * ratio,
        y: layout.y + (item.body.position.y - previous.y) * ratio
      });
      Matter.Body.setVelocity(item.body, {
        x: item.body.velocity.x * ratio,
        y: item.body.velocity.y * ratio
      });
      if (interaction.phase !== 'ready') Matter.Sleeping.set(item.body, false);
    }
  }
  syncWalls(true);
  engine.gravity.y = 1;
  engine.gravity.scale = selectionActive() ? 0 : SETTINGS.gravity * layout.scale / 1000000;
  physicsClock = 0;
  spawnClock = 0;
  nextSpawnDelay = randomSpawnDelay();
  blockedClock = 0;
  finished = interaction.phase !== 'falling';
  cacheBackground();
  if (gas) rebuildGas(gas);
  if (viewportGas) rebuildViewportGas(viewportGas);
}

function drawHands(context, foreground = false, scene = layout, gasOnly = false) {
  if (gasOnly && (!handGas || handGas.progress <= 0)) return;
  const opacity = gasOnly ? 1 - smoothStep(interaction.restoration || 0) : 1;
  if (opacity <= 0) return;
  const hands = SETTINGS.hands;
  for (const [index, hand] of hands.parts.entries()) {
    const image = gasOnly ? handGas.layers[index][foreground ? 'fingers' : 'full'] :
      foreground ? hand.fingers : artwork[hand.file];
    const x = hands.x + (hand.sourceX + image.width / 2) * hands.scale + hand.x;
    const y = hands.y + (hand.sourceY + image.height / 2) * hands.scale + hand.y;
    const scale = hands.scale * hand.scale * scene.scale;
    context.save(); context.globalAlpha *= opacity;
    context.translate(scene.x + x * scene.scale, scene.y + y * scene.scale);
    context.rotate(hand.rotation * Math.PI / 180);
    context.drawImage(image, -image.width * scale / 2, -image.height * scale / 2,
      image.width * scale, image.height * scale);
    context.restore();
  }
}

function makeRestoredMap() {
  const image = artwork['world-map.png'], canvas = document.createElement('canvas');
  canvas.width = image.width; canvas.height = image.height;
  const context = canvas.getContext('2d'); context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, image.width, image.height), data = pixels.data;
  const colors = SETTINGS.restoration.map.map(region => {
    const table = new Float32Array(image.width * 3);
    for (let x = 0; x < image.width; x++) {
      const t = Math.max(0, Math.min(1, (x - region.min) / (region.max - region.min))) * (region.stops.length - 1);
      const a = Math.floor(t), b = Math.min(region.stops.length - 1, a + 1);
      for (let c = 0; c < 3; c++) table[x * 3 + c] = region.stops[a][c] + (region.stops[b][c] - region.stops[a][c]) * (t - a);
    }
    return table;
  });
  const ease = value => smoothStep(Math.max(0, Math.min(1, value)));
  for (let y = 0; y < image.height; y++) {
    const south = ease((y - 500) / 140), africa = ease((y - 430) / 220), australia = ease((y - 740) / 100);
    for (let x = 0; x < image.width; x++) {
      const index = (y * image.width + x) * 4;
      if (!data[index + 3]) continue;
      const greenland = x > 600 && x < 900 && y < 230 && y + x * 0.65 < 750;
      const west = x < 720, africaMix = africa * (1 - ease((x - 1200) / 140));
      const australiaMix = australia * ease((x - 1580) / 100);
      for (let c = 0; c < 3; c++) {
        const offset = x * 3 + c;
        let color;
        if (greenland) color = colors[0][offset];
        else if (west) color = colors[1][offset] + (colors[2][offset] - colors[1][offset]) * south;
        else {
          color = colors[5][offset] + (colors[4][offset] - colors[5][offset]) * africaMix;
          color += (colors[3][offset] - color) * australiaMix;
        }
        data[index + c] = Math.round(color);
      }
    }
  }
  context.putImageData(pixels, 0, 0);
  return canvas;
}

function cacheBackground() {
  backgroundLayer = makeBackgroundLayer(false);
  restoredBackgroundLayer = makeBackgroundLayer(true);
}

function makeBackgroundLayer(restored) {
  const density = pixelDensity(), layer = document.createElement('canvas');
  layer.width = Math.round(width * density); layer.height = Math.round(height * density);
  const context = layer.getContext('2d');
  context.setTransform(density, 0, 0, density, 0, 0);
  const gradient = context.createLinearGradient(0, 0, 0, height);
  const stops = restored ? SETTINGS.restoration.background : [[0, '#020202'], [0.35, '#020202'], [1, '#031d52']];
  for (const [position, color] of stops) gradient.addColorStop(position, color);
  context.fillStyle = gradient; context.fillRect(0, 0, width, height);
  const map = restored ? restoredMap : artwork['world-map.png'];
  context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high';
  context.save(); context.filter = 'blur(' + SETTINGS.mapBlur * layout.scale * density + 'px)';
  context.drawImage(map, layout.x, layout.y + 11 * layout.scale,
    SETTINGS.reference.width * layout.scale, SETTINGS.reference.width / map.width * map.height * layout.scale);
  context.restore();
  return layer;
}

function verticalRange(vertices, left, right) {
  let top = Infinity, bottom = -Infinity;
  const add = y => { top = Math.min(top, y); bottom = Math.max(bottom, y); };
  for (let index = 0; index < vertices.length; index++) {
    const a = vertices[index], b = vertices[(index + 1) % vertices.length];
    if (a.x >= left && a.x <= right) add(a.y);
    if (a.x === b.x) continue;
    for (const x of [left, right]) {
      const t = (x - a.x) / (b.x - a.x);
      if (t >= 0 && t <= 1) add(a.y + (b.y - a.y) * t);
    }
  }
  return { top, bottom };
}

function collisionParts(body) {
  return body.parts.length > 1 ? body.parts.slice(1) : body.parts;
}

function inletProfile() {
  const columns = 100;
  const heights = new Array(columns).fill(layout.bottom);
  const span = layout.right - layout.left;
  const cell = span / columns;
  for (const item of items) {
    for (const part of collisionParts(item.body)) {
      const first = Math.max(0, Math.floor((part.bounds.min.x - layout.left) / cell));
      const last = Math.min(columns - 1, Math.floor((part.bounds.max.x - layout.left) / cell));
      for (let column = first; column <= last; column++) {
        const left = layout.left + column * cell;
        heights[column] = Math.min(heights[column], verticalRange(part.vertices, left, left + cell).top);
      }
    }
  }
  return { heights, span, columns, cell };
}

function assetScale(asset) {
  return SETTINGS.itemScale * (asset.scale || 1) * layout.scale;
}

function artworkAngle(asset, angle) {
  return angle + asset.levelAngle * Math.PI / 180;
}

function rotatedHitbox(asset, angle) {
  const scale = assetScale(asset);
  const rotation = artworkAngle(asset, angle);
  const cosine = Math.cos(rotation), sine = Math.sin(rotation);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const parts = asset.hitbox.map(polygon => polygon.map(([px, py]) => {
    const x = (px - asset.origin[0]) * scale, y = (py - asset.origin[1]) * scale;
    const point = { x: x * cosine - y * sine, y: x * sine + y * cosine };
    minX = Math.min(minX, point.x); maxX = Math.max(maxX, point.x);
    minY = Math.min(minY, point.y); maxY = Math.max(maxY, point.y);
    return point;
  }));
  return { parts, minX, minY, maxX, maxY };
}

function hasLandingSpace(shape, x, profile, gap) {
  let landing = layout.bottom - shape.maxY - gap;
  for (const polygon of shape.parts) {
    const first = Math.max(0, Math.floor((x + Math.min(...polygon.map(p => p.x)) - gap - layout.left) / profile.cell));
    const last = Math.min(profile.columns - 1, Math.floor((x + Math.max(...polygon.map(p => p.x)) + gap - layout.left) / profile.cell));
    for (let column = first; column <= last; column++) {
      const left = layout.left + column * profile.cell - x;
      const range = verticalRange(polygon, left - gap, left + profile.cell + gap);
      if (range.bottom !== -Infinity) landing = Math.min(landing, profile.heights[column] - range.bottom - gap);
    }
  }
  return landing + shape.minY >= layout.top + gap;
}

function createItemBody(asset, x, y, angle) {
  const options = {
    friction: SETTINGS.friction, frictionStatic: 1, frictionAir: SETTINGS.drag / 60,
    restitution: SETTINGS.bounce, density: 0.002, sleepThreshold: 60,
    collisionFilter: { group: 0, category: 1, mask: 3 }
  };
  const parts = rotatedHitbox(asset, 0).parts.map(vertices =>
    Matter.Body.create({ ...options, position: Matter.Vertices.centre(vertices), vertices }));
  const body = parts.length > 1 ? Matter.Body.create({ ...options, parts }) : parts[0];
  Matter.Body.setAngle(body, angle);
  Matter.Body.setPosition(body, { x, y });
  return body;
}

function randomSpawnDelay() {
  return SETTINGS.spawnInterval * (1 + (Math.random() * 2 - 1) * SETTINGS.spawnJitter);
}

function trySpawn() {
  if (items.filter(item => !item.admitted).length >= SETTINGS.maxAirborne) return null;
  const counts = currentCounts();
  const choices = SETTINGS.items.filter(asset => (counts.get(asset) || 0) < runTargets.get(asset));
  for (let index = choices.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [choices[index], choices[other]] = [choices[other], choices[index]];
  }
  const gap = 3 * layout.scale;
  const profile = inletProfile();
  for (const asset of choices) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const angle = attempt === 39 ? Math.min(90, SETTINGS.startingAngle) * Math.PI / 180 : attempt === 38 ? 0
        : (Math.random() * 2 - 1) * SETTINGS.startingAngle * Math.PI / 180;
      const shape = rotatedHitbox(asset, angle);
      if (shape.maxX - shape.minX + gap * 2 > profile.span ||
          shape.maxY - shape.minY + gap > layout.bottom - layout.top) continue;
      const leftEdge = layout.left + gap - shape.minX;
      const rightEdge = layout.right - gap - shape.maxX;
      const x = leftEdge + Math.random() * (rightEdge - leftEdge);
      if (!hasLandingSpace(shape, x, profile, gap)) continue;
      const body = createItemBody(asset, x, -shape.maxY - 20 * layout.scale, angle);
      Matter.Body.setVelocity(body, {
        x: (Math.random() * 2 - 1) * SETTINGS.horizontalSpeed * layout.scale,
        y: (0.5 + Math.random() * 1.5) * layout.scale
      });
      Matter.Body.setAngularVelocity(body, (Math.random() * 2 - 1) * SETTINGS.angularSpeed * Math.PI / 180);
      Matter.Composite.add(engine.world, body);
      const item = { asset, category: asset.category, body, admitted: false, age: 0, contactPlayed: false };
      body.plugin.sceneItem = item;
      items.push(item);
      return true;
    }
  }
  return false;
}

function updatePhysics(elapsed) {
  if (selectionActive()) { updateFloatingPhysics(elapsed); return; }
  physicsClock += Math.min(elapsed, 50);
  while (physicsClock + 1e-8 >= SETTINGS.physicsStep) {
    for (const item of items) {
      const body = item.body;
      if (body.isSleeping) continue;
      const horizontalLimit = SETTINGS.maxHorizontalSpeed * layout.scale;
      const verticalLimit = SETTINGS.maxFallSpeed * layout.scale;
      if (Math.abs(body.velocity.x) > horizontalLimit || Math.abs(body.velocity.y) > verticalLimit) {
        Matter.Body.setVelocity(body, {
          x: Math.max(-horizontalLimit, Math.min(horizontalLimit, body.velocity.x)),
          y: Math.max(-verticalLimit, Math.min(verticalLimit, body.velocity.y))
        });
      }
      const angularLimit = SETTINGS.maxAngularSpeed * Math.PI / 180;
      if (Math.abs(body.angularVelocity) > angularLimit) {
        Matter.Body.setAngularVelocity(body, Math.sign(body.angularVelocity) * angularLimit);
      }
    }
    Matter.Engine.update(engine, SETTINGS.physicsStep);
    for (const item of items) {
      item.age += SETTINGS.physicsStep;
      if (!item.admitted && item.body.bounds.min.y >= layout.top + layout.scale) {
        item.admitted = true;
        for (const part of item.body.parts) part.collisionFilter.mask |= 4;
      }
    }
    physicsClock -= SETTINGS.physicsStep;
  }
  for (let index = items.length - 1; index >= 0; index--) {
    const item = items[index];
    if (!item.admitted && item.age > 6000 && item.body.isSleeping) {
      Matter.Composite.remove(engine.world, item.body);
      items.splice(index, 1);
    }
  }
  if (!finished && targetsReached()) {
    if (items.every(item => item.admitted && item.body.isSleeping)) finished = true;
  } else if (!finished) {
    spawnClock += Math.min(elapsed, 50);
    if (spawnClock >= nextSpawnDelay) {
      const interval = nextSpawnDelay;
      spawnClock -= interval;
      nextSpawnDelay = randomSpawnDelay();
      const result = trySpawn();
      if (result === true) blockedClock = 0;
      else if (result === false) blockedClock += interval;
      if (blockedClock >= 2600 && items.every(item => item.admitted && item.body.isSleeping)) finished = true;
    }
  }
}

function drawItem(context, item) {
  const body = item.body, crop = item.asset.crop;
  const scale = assetScale(item.asset);
  context.save();
  if (item.removing) context.globalAlpha *= 1 - smoothStep(Math.min(1, item.fadeAge / SETTINGS.selection.fadeDuration));
  context.beginPath();
  context.rect(layout.left, item.admitted ? layout.top : 0,
    layout.right - layout.left, layout.bottom - (item.admitted ? layout.top : 0));
  context.clip();
  context.translate(body.position.x, body.position.y);
  context.rotate(artworkAngle(item.asset, body.angle));
  context.drawImage(artwork[item.asset.file], crop.x, crop.y, crop.width, crop.height,
    -item.asset.origin[0] * scale, -item.asset.origin[1] * scale, crop.width * scale, crop.height * scale);
  context.restore();
}

function draw() {
  const context = drawingContext;
  if (!ready) {
    context.fillStyle = '#020202';
    context.fillRect(0, 0, width, height);
    return;
  }
  if (document.hidden) {
    physicsClock = 0;
    spawnClock = 0;
    return;
  }
  const elapsed = Math.min(deltaTime, 50);
  updateSelection(elapsed);
  updatePhysics(elapsed);
  if (interaction.phase === 'falling') updateGas(elapsed);
  else if (!interaction.handsBroken) updateReverseGas(elapsed);
  updateViewportGas(elapsed);
  updateEndingMessage(elapsed);
  updateHoveredItem();
  context.clearRect(0, 0, width, height);
  context.drawImage(backgroundLayer, 0, 0, width, height);
  if (interaction.restoration > 0) {
    context.save(); context.globalAlpha = smoothStep(interaction.restoration);
    context.drawImage(restoredBackgroundLayer, 0, 0, width, height); context.restore();
  }
  drawGasLayer(context, gasLayers.map);
  drawViewportGas(context);
  if (!interaction.handsBroken) {
    drawHands(context);
    drawHands(context, false, layout, true);
  }
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  for (const item of items) drawItem(context, item);
  if (!interaction.handsBroken) {
    drawHands(context, true);
    drawHands(context, true, layout, true);
  }
  drawHandFallout(context);

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight, true);
  if (ready) rebuildLayout();
}

function smoothStep(value) {
  return value * value * (3 - 2 * value);
}

function selectionActive() {
  return ['floating', 'cleared', 'shattering', 'flooding', 'flooded'].includes(interaction.phase);
}

function setupSelection(canvas) {
  sceneCanvas = canvas;
  instruction = document.getElementById('selection-instruction');
  endingText = document.getElementById('ending-message');
  sceneCanvas.addEventListener('pointermove', event => {
    updatePointer(event);
    if (interaction.phase === 'ready' && insideSelectionArea(interaction.pointer)) startFloating();
    updateHoveredItem();
  });
  sceneCanvas.addEventListener('pointerleave', () => {
    interaction.pointer.present = false;
    interaction.hovered = null;
    sceneCanvas.style.cursor = 'default';
  });
  sceneCanvas.addEventListener('pointerdown', event => {
    if (event.button !== undefined && event.button !== 0) return;
    updatePointer(event);
    if (interaction.phase === 'ready' && insideSelectionArea(interaction.pointer)) startFloating();
    if (!selectionActive()) return;
    const item = pickItem(interaction.pointer);
    if (item && discardItem(item)) event.preventDefault();
    updateHoveredItem();
  });
}

function updatePointer(event) {
  const rectangle = sceneCanvas.getBoundingClientRect();
  interaction.pointer = {
    x: (event.clientX - rectangle.left) * width / rectangle.width,
    y: (event.clientY - rectangle.top) * height / rectangle.height,
    present: true
  };
}

function insideSelectionArea(point) {
  return point.present && point.x >= layout.left && point.x <= layout.right &&
    point.y >= layout.top && point.y <= layout.bottom;
}

function pickItem(point) {
  if (!point.present) return null;
  for (let index = items.length - 1; index >= 0; index--) {
    const item = items[index];
    if (!item.removing && Matter.Query.point([item.body], point).length) return item;
  }
  return null;
}

function updateHoveredItem() {
  interaction.hovered = canDiscard() ? pickItem(interaction.pointer) : null;
  sceneCanvas.style.cursor = interaction.hovered ? 'pointer' : 'default';
}

function resetSelection() {
  interaction = {
    phase: 'falling', quiet: 0, textAge: 0, textOpacity: 0, opening: 0, restoration: 0,
    apocalypseTriggered: false, endingAge: 0, endingOpacity: 0,
    negativesTotal: 0, discarded: 0, positivesTotal: 0, positiveDiscarded: 0,
    pendingShatter: false, handsBroken: false, pointer: { present: false }, hovered: null
  };
  handGas = null; fallout = []; viewportGas = null; viewportGasPattern = null;
  SETTINGS.hands.parts.forEach((hand, index) => Object.assign(hand, HAND_REST_POSES[index]));
  if (instruction) {
    instruction.hidden = true;
    instruction.style.opacity = '0';
    instruction.textContent = 'Pick out the items that cause gas emissions.';
  }
  if (endingText) { endingText.hidden = true; endingText.style.opacity = '0'; }
  if (sceneCanvas) sceneCanvas.style.cursor = 'default';
  engine.enableSleeping = true;
  layout = getLayout();
  syncWalls(true);
  engine.gravity.scale = SETTINGS.gravity * layout.scale / 1000000;
}

function prepareSelection() {
  interaction.phase = 'ready';
  interaction.negativesTotal = items.filter(item => item.category === 'negative').length;
  interaction.positivesTotal = items.filter(item => item.category === 'positive').length;
  gas.reverseCursor = gas.history.length;
  gas.reverseGoal = gas.history.length;
  gas.reverseClock = 0;
  instruction.hidden = false;
}

function startFloating() {
  if (interaction.phase !== 'ready') return false;
  interaction.phase = 'floating';
  finished = true;
  engine.enableSleeping = false;
  engine.gravity.scale = 0;
  for (const item of items) {
    const angle = -Math.PI + Math.random() * Math.PI;
    const speed = (0.45 + Math.random() * 0.25) * layout.scale;
    item.body.friction = 0;
    item.body.frictionStatic = 0;
    item.body.frictionAir = 0;
    item.body.restitution = SETTINGS.selection.bounce;
    Matter.Sleeping.set(item.body, false);
    Matter.Body.setVelocity(item.body, { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed });
    Matter.Body.setAngularVelocity(item.body, (Math.random() * 2 - 1) * 0.004);
  }
  for (const wall of walls) {
    wall.friction = 0;
    wall.restitution = SETTINGS.selection.bounce;
  }
  return true;
}

function discardItem(item) {
  if (!canDiscard() || item.removing) return false;
  item.removing = true;
  item.fadeAge = 0;
  for (const part of item.body.parts) part.collisionFilter.mask = 0;
  if (item.category === 'negative') {
    playEffectSound(correctAudio);
    interaction.discarded++;
    gas.reverseGoal = Math.floor(gas.history.length *
      Math.max(0, interaction.negativesTotal - interaction.discarded) / interaction.negativesTotal);
    if (interaction.discarded === interaction.negativesTotal) interaction.phase = 'cleared';
  } else {
    playEffectSound(incorrectAudio);
    interaction.positiveDiscarded++;
    handGas.target = interaction.positiveDiscarded / interaction.positivesTotal;
    if (interaction.positiveDiscarded === interaction.positivesTotal) interaction.pendingShatter = true;
  }
  return true;
}

function updateSelection(elapsed) {
  const options = SETTINGS.selection;
  const restore = interaction.negativesTotal > 0 && interaction.discarded === interaction.negativesTotal &&
    !interaction.pendingShatter && !interaction.handsBroken;
  interaction.restoration = Math.max(0, Math.min(1, interaction.restoration +
    (restore ? 1 : -1) * elapsed / SETTINGS.restoration.duration));
  if (interaction.phase === 'falling') {
    if (finished && gas.complete && items.every(item => item.admitted && item.body.isSleeping)) {
      interaction.quiet += elapsed;
      if (interaction.quiet >= options.settledFor) prepareSelection();
    } else interaction.quiet = 0;
  } else {
    interaction.textAge += elapsed;
    const hiding = interaction.phase === 'cleared' || interaction.handsBroken || interaction.pendingShatter;
    const target = hiding ? 0 : 0.7 * smoothStep(Math.min(1, interaction.textAge / options.textDuration));
    interaction.textOpacity += (target - interaction.textOpacity) * Math.min(1, elapsed / 100);
    instruction.style.opacity = interaction.textOpacity.toFixed(3);
    if (hiding && interaction.textOpacity < 0.005) instruction.hidden = true;
  }
  if (selectionActive()) {
    updateHandGas(elapsed);
    interaction.opening = Math.min(1, interaction.opening + elapsed / options.openDuration);
    const opening = smoothStep(interaction.opening);
    SETTINGS.hands.parts.forEach((hand, index) => {
      hand.y = HAND_REST_POSES[index].y + options.handLower * opening;
      hand.rotation = HAND_REST_POSES[index].rotation +
        (hand.side === 'left' ? -1 : 1) * options.handRotation * opening;
    });
    layout = getLayout();
    syncWalls();
    for (let index = items.length - 1; index >= 0; index--) {
      const item = items[index];
      if (!item.removing) continue;
      item.fadeAge += elapsed;
      if (item.fadeAge >= options.fadeDuration) {
        Matter.Composite.remove(engine.world, item.body);
        items.splice(index, 1);
      }
    }
    if (interaction.pendingShatter && !interaction.handsBroken && handGas.progress === 1 &&
        !items.some(item => item.category === 'positive')) startHandShatter();
    updateHandFallout(elapsed);
  }
}

function updateFloatingPhysics(elapsed) {
  physicsClock += Math.min(elapsed, 50);
  while (physicsClock + 1e-8 >= SETTINGS.physicsStep) {
    for (const item of items) {
      const body = item.body, speed = Math.hypot(body.velocity.x, body.velocity.y);
      const min = 0.16 * layout.scale, max = 1.05 * layout.scale;
      if (speed < min || speed > max) {
        const angle = speed > 1e-6 ? Math.atan2(body.velocity.y, body.velocity.x) : Math.random() * Math.PI * 2;
        const target = speed < min ? min : max;
        Matter.Body.setVelocity(body, { x: Math.cos(angle) * target, y: Math.sin(angle) * target });
      }
      if (Math.abs(body.angularVelocity) > 0.018) Matter.Body.setAngularVelocity(body, Math.sign(body.angularVelocity) * 0.018);
    }
    Matter.Engine.update(engine, SETTINGS.physicsStep);
    physicsClock -= SETTINGS.physicsStep;
  }
}

function updateReverseGas(elapsed) {
  if (gas.reverseCursor <= gas.reverseGoal) return;
  const rate = gas.history.length / Math.max(1, interaction.negativesTotal) / (SETTINGS.selection.reverseDuration / 1000);
  gas.reverseClock += elapsed * rate / 1000;
  const count = Math.min(Math.floor(gas.reverseClock), gas.reverseCursor - gas.reverseGoal);
  if (!count) return;
  gas.reverseClock -= count;
  const context = gasPattern.getContext('2d');
  for (let erased = 0; erased < count; erased++) {
    const index = gas.history[--gas.reverseCursor];
    gas.cells[index] = GAS_GROUND;
    gas.spreadCount--;
    context.clearRect(index % gas.columns, Math.floor(index / gas.columns), 1, 1);
  }
  if (gas.reverseCursor === gas.reverseGoal) gas.reverseClock = 0;
  refreshGasLayers();
}

function canDiscard() {
  return interaction.phase === 'floating' || interaction.phase === 'cleared';
}

function pushGrowthNode(queue, node) {
  let index = queue.length; queue.push(node);
  while (index > 0) {
    const parent = Math.floor((index - 1) / 2);
    if (queue[parent].cost <= node.cost) break;
    queue[index] = queue[parent]; index = parent;
  }
  queue[index] = node;
}

function popGrowthNode(queue) {
  const first = queue[0], last = queue.pop();
  if (queue.length) {
    let index = 0;
    while (index * 2 + 1 < queue.length) {
      let child = index * 2 + 1;
      if (child + 1 < queue.length && queue[child + 1].cost < queue[child].cost) child++;
      if (queue[child].cost >= last.cost) break;
      queue[index] = queue[child]; index = child;
    }
    queue[index] = last;
  }
  return first;
}

function createHandGrowthOrder(data, random) {
  const { columns, rows } = data, count = columns * rows;
  const allowed = new Uint8Array(count), costs = new Float32Array(count);
  for (const [y, ...runs] of data.data) for (let run = 0; run < runs.length; run += 2) {
    for (let x = runs[run]; x < runs[run] + runs[run + 1]; x++) allowed[y * columns + x] = 1;
  }
  for (let index = 0; index < count; index++) costs[index] = random() < 0.6 ? 0.2 + random() : 3 + random() * 9;
  const distances = new Float64Array(count).fill(Infinity), visited = new Uint8Array(count), queue = [], order = [];
  const state = { columns, rows, cells: allowed };
  const seeds = Array.from({ length: count }, (_, index) => index).filter(index => allowed[index]);
  seeds.sort((a, b) => Math.hypot(a % columns - columns / 2, Math.floor(a / columns) - rows * 0.45) -
    Math.hypot(b % columns - columns / 2, Math.floor(b / columns) - rows * 0.45));
  let cursor = 0;
  while (order.length < seeds.length) {
    if (!queue.length) {
      while (visited[seeds[cursor]]) cursor++;
      const index = seeds[cursor]; distances[index] = 0;
      pushGrowthNode(queue, { index, cost: 0 });
    }
    const node = popGrowthNode(queue);
    if (visited[node.index]) continue;
    visited[node.index] = 1; order.push(node.index);
    for (const neighbor of gasNeighbors(state, node.index)) {
      const cost = node.cost + costs[neighbor];
      if (!allowed[neighbor] || visited[neighbor] || cost >= distances[neighbor]) continue;
      distances[neighbor] = cost; pushGrowthNode(queue, { index: neighbor, cost });
    }
  }
  return order;
}

function rebuildHandGas() {
  let seed = gas.cells.length;
  for (let index = 0; index < gas.cells.length; index += 97) seed = Math.imul(seed ^ gas.cells[index], 16777619) >>> 0;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const make = (width, height) => {
    const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; return canvas;
  };
  handGas = { progress: 0, target: 0, layers: SETTINGS.hands.parts.map(hand => {
    const image = artwork[hand.file], data = HAND_GAS_DATA[hand.side];
    return { columns: data.columns, rows: data.rows, order: createHandGrowthOrder(data, random), cursor: 0,
      pattern: make(data.columns, data.rows), full: make(image.width, image.height), fingers: make(image.width, image.height) };
  }) };
}

function refreshHandGas(layer, hand) {
  const context = layer.full.getContext('2d'), image = artwork[hand.file];
  context.clearRect(0, 0, layer.full.width, layer.full.height);
  context.imageSmoothingEnabled = false;
  context.drawImage(layer.pattern, 0, 0, image.width, image.height);
  context.globalCompositeOperation = 'destination-in'; context.drawImage(image, 0, 0); context.globalCompositeOperation = 'source-over';
  const fingers = layer.fingers.getContext('2d');
  fingers.clearRect(0, 0, layer.fingers.width, layer.fingers.height);
  fingers.drawImage(layer.full, 0, 0);
  fingers.globalCompositeOperation = 'destination-in'; fingers.drawImage(hand.fingers, 0, 0); fingers.globalCompositeOperation = 'source-over';
}

function updateHandGas(elapsed) {
  if (!handGas || interaction.handsBroken || handGas.progress >= handGas.target) return;
  handGas.progress = Math.min(handGas.target, handGas.progress + elapsed /
    (SETTINGS.selection.handGasDuration * Math.max(1, interaction.positivesTotal)));
  handGas.layers.forEach((layer, index) => {
    const target = Math.floor(layer.order.length * handGas.progress), context = layer.pattern.getContext('2d');
    context.fillStyle = SETTINGS.gas.color;
    while (layer.cursor < target) {
      const cell = layer.order[layer.cursor++]; context.fillRect(cell % layer.columns, Math.floor(cell / layer.columns), 1, 1);
    }
    if (handGas.progress === 1) context.fillRect(0, 0, layer.columns, layer.rows);
    refreshHandGas(layer, SETTINGS.hands.parts[index]);
  });
}

function startHandShatter() {
  if (interaction.handsBroken) return;
  interaction.handsBroken = true;
  interaction.phase = 'shattering';
  gas.reverseGoal = gas.reverseCursor;
  const hands = SETTINGS.hands, middle = hands.x + hands.width * hands.scale / 2;
  fallout = surfaceSamplePoints(HAND_PARTICLE_ROWS).map(point => {
    const hand = hands.parts.find(part => part.side === (point.x < middle ? 'left' : 'right'));
    const image = artwork[hand.file];
    const cx = hands.x + (hand.sourceX + image.width / 2) * hands.scale;
    const cy = hands.y + (hand.sourceY + image.height / 2) * hands.scale;
    const angle = hand.rotation * Math.PI / 180, x = (point.x - cx) * hand.scale, y = (point.y - cy) * hand.scale;
    return { x: cx + hand.x + x * Math.cos(angle) - y * Math.sin(angle),
      y: cy + hand.y + x * Math.sin(angle) + y * Math.cos(angle),
      vx: (Math.random() - 0.5) * 80, vy: -20 - Math.random() * 65, size: 4.5 + Math.random() * 1.5 };
  });
  interaction.hovered = null; sceneCanvas.style.cursor = 'default';
}

function updateHandFallout(elapsed) {
  if (interaction.phase !== 'shattering') return;
  const seconds = elapsed / 1000, bottom = (height - layout.y) / layout.scale;
  for (const particle of fallout) {
    particle.vy += SETTINGS.selection.particleGravity * seconds;
    particle.x += particle.vx * seconds; particle.y += particle.vy * seconds;
  }
  fallout = fallout.filter(particle => particle.y - particle.size < bottom);
  if (!fallout.length) {
    interaction.phase = 'flooding';
    rebuildViewportGas();
    interaction.apocalypseTriggered = true;
    stopAmbientTrack();
    playEffectSound(apocalypseAudio);
    updateSoundButton();
  }
}

function drawHandFallout(context) {
  context.fillStyle = SETTINGS.gas.color;
  for (const particle of fallout) context.fillRect(layout.x + (particle.x - particle.size / 2) * layout.scale,
    layout.y + (particle.y - particle.size / 2) * layout.scale, particle.size * layout.scale, particle.size * layout.scale);
}

function createViewportRegions(state) {
  const regions = [];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 8; x++) {
    const indices = new Set();
    for (let sy = 0; sy < 4; sy++) for (let sx = 0; sx < 4; sx++) {
      const column = Math.min(state.columns - 1, Math.floor((x + (sx + 0.5) / 4) / 8 * state.columns));
      const row = Math.min(state.rows - 1, Math.floor((y + (sy + 0.5) / 4) / 5 * state.rows));
      indices.add(row * state.columns + column);
    }
    regions.push({ indices: [...indices], target: Math.ceil(indices.size * 0.38) });
  }
  return regions;
}

function rebuildViewportGas(previous) {
  const columns = gas.columns, rows = gas.rows;
  viewportGas = { columns, rows, cells: new Uint8Array(columns * rows), frontier: [], remainingFuel: 0,
    spreadCount: 0, complete: false, age: previous?.age || 0, clock: 0, nextRegionSeedAt: previous?.nextRegionSeedAt || 500 };
  const land = new Set(surfaceSamplePoints(GAS_MAP_ROWS).map(point => Math.floor(point.x / 6) + ',' + Math.floor(point.y / 6)));
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
    const index = y * columns + x;
    let value;
    if (previous) {
      const oldX = Math.min(previous.columns - 1, Math.floor(x / columns * previous.columns));
      const oldY = Math.min(previous.rows - 1, Math.floor(y / rows * previous.rows));
      value = previous.cells[oldY * previous.columns + oldX];
    } else {
      value = Math.random() * 100 < SETTINGS.gas.treeDensity ? GAS_FUEL : GAS_GROUND;
      const rx = ((x + 0.5) / columns * width - layout.x) / layout.scale;
      const ry = ((y + 0.5) / rows * height - layout.y) / layout.scale;
      if (gas.order[index] && land.has(Math.floor(rx / 6) + ',' + Math.floor(ry / 6))) value = GAS_SPREAD;
    }
    viewportGas.cells[index] = value;
    if (value === GAS_FUEL) viewportGas.remainingFuel++;
    if (value === GAS_SPREAD) viewportGas.spreadCount++;
  }
  labelGasFuel(viewportGas);
  viewportGas.regions = createViewportRegions(viewportGas);
  for (let index = 0; index < viewportGas.cells.length; index++) if (viewportGas.cells[index] === GAS_SPREAD &&
    gasNeighbors(viewportGas, index).some(neighbor => viewportGas.cells[neighbor] === GAS_FUEL)) viewportGas.frontier.push(index);
  viewportGasPattern = document.createElement('canvas'); viewportGasPattern.width = columns; viewportGasPattern.height = rows;
  const context = viewportGasPattern.getContext('2d'); context.fillStyle = SETTINGS.gas.color;
  for (let index = 0; index < viewportGas.cells.length; index++) if (viewportGas.cells[index] === GAS_SPREAD) context.fillRect(index % columns, Math.floor(index / columns), 1, 1);
  if (interaction.phase === 'flooded') interaction.phase = 'flooding';
}

function updateViewportGas(elapsed) {
  if (!viewportGas || viewportGas.complete) return;
  viewportGas.age += elapsed; viewportGas.clock += elapsed;
  const interval = 1000 / SETTINGS.gas.stepsPerSecond, context = viewportGasPattern.getContext('2d');
  context.fillStyle = SETTINGS.gas.color;
  while (viewportGas.clock + 1e-8 >= interval && !viewportGas.complete) {
    viewportGas.clock -= interval;
    const spread = stepGas(viewportGas); spread.push(...seedGasRegion(viewportGas));
    for (const index of spread) context.fillRect(index % viewportGas.columns, Math.floor(index / viewportGas.columns), 1, 1);
    viewportGas.complete = !viewportGas.frontier.length && viewportGas.regions.every(region => gasRegionProgress(viewportGas, region) >= region.target);
  }
  if (viewportGas.complete) interaction.phase = 'flooded';
}

function drawViewportGas(context) {
  if (!viewportGas) return;
  context.save(); context.imageSmoothingEnabled = false;
  context.drawImage(viewportGasPattern, 0, 0, width, height);
  context.restore();
}


function syncWalls(recreate = false) {
  const thickness = Math.max(12, 24 * layout.scale);
  const upper = -height - 200 * layout.scale;
  const sideHeight = layout.bottom - upper + thickness;
  const geometry = [
    [layout.left - thickness / 2, upper + sideHeight / 2, thickness, sideHeight, 2],
    [layout.right + thickness / 2, upper + sideHeight / 2, thickness, sideHeight, 2],
    [(layout.left + layout.right) / 2, layout.bottom + thickness / 2, layout.right - layout.left + thickness * 2, thickness, 2],
    [(layout.left + layout.right) / 2, layout.top - thickness / 2, layout.right - layout.left, thickness, 4]
  ];
  if (recreate || walls.length !== geometry.length) {
    for (const wall of walls) Matter.Composite.remove(engine.world, wall);
    walls = geometry.map(([x, y, w, h, category]) => {
      const body = Matter.Bodies.rectangle(x, y, w, h, {
        isStatic: true, friction: selectionActive() ? 0 : SETTINGS.friction,
        restitution: selectionActive() ? SETTINGS.selection.bounce : SETTINGS.bounce,
        collisionFilter: { group: 0, category, mask: 1 }
      });
      body.boxWidth = w; body.boxHeight = h;
      return body;
    });
    Matter.Composite.add(engine.world, walls);
  } else {
    geometry.forEach(([x, y, w, h], index) => {
      const wall = walls[index];
      if (Math.abs(wall.boxWidth - w) > 1e-6 || Math.abs(wall.boxHeight - h) > 1e-6) {
        Matter.Body.scale(wall, w / wall.boxWidth, h / wall.boxHeight);
        wall.boxWidth = w; wall.boxHeight = h;
      }
      Matter.Body.setPosition(wall, { x, y });
    });
  }
}


function currentCounts() {
  const counts = new Map();
  for (const item of items) counts.set(item.asset, (counts.get(item.asset) || 0) + 1);
  return counts;
}

function createRunTargets() {
  return new Map(SETTINGS.items.map(asset => [asset,
    asset.count[0] + Math.floor(Math.random() * (asset.count[1] - asset.count[0] + 1))]));
}

function targetsReached() {
  const counts = currentCounts();
  return SETTINGS.items.every(asset => (counts.get(asset) || 0) >= runTargets.get(asset));
}

function restartScene() {
  if (!ready) return;
  stopEffectSounds();
  resetSelection();
  for (const item of items) Matter.Composite.remove(engine.world, item.body);
  Matter.Engine.clear(engine);
  items = [];
  runTargets = createRunTargets();
  physicsClock = 0;
  spawnClock = 0;
  nextSpawnDelay = randomSpawnDelay();
  blockedClock = 0;
  finished = false;
  rebuildGas();
  rebuildHandGas();
  if (soundEnabled) playAmbient();
}

/* Gas spread adapted from Jeff Thompson, FOREST FIRE (2011/21), https://www.jeffreythompson.org/. */

const GAS_GROUND = 0, GAS_FUEL = 1, GAS_SPREAD = 2;
const GAS_MAP_ROWS = [[4,33,8],[5,32,12],[6,33,10],[7,33,9,71,3],[8,33,7,68,5],[9,7,5,33,5,66,14],[10,5,20,33,3,49,6,65,18,87,6],[11,3,21,27,1,34,2,48,46],[12,2,20,26,3,46,48],[13,10,12,26,4,46,49],[14,10,20,48,39,91,4],[15,9,21,48,41,92,4],[16,9,18,45,45,94,1],[17,9,18,44,46],[18,9,17,44,46],[19,8,17,43,3,48,42],[20,8,15,24,1,41,4,48,2,51,37,93,1],[21,8,14,40,4,49,1,51,2,54,31,87,2,93,1],[22,8,13,41,2,45,3,52,1,55,31,93,2],[23,9,9,19,1,43,5,57,29,92,2],[24,9,6,19,1,41,9,51,36,92,1],[25,9,5,40,21,63,24,90,3],[26,10,4,39,17,58,4,65,22,88,2],[27,11,4,16,1,39,18,58,5,69,18],[28,14,3,39,18,59,6,70,6,78,5,84,1],[29,16,2,39,19,60,4,71,4,78,5],[30,17,1,22,3,39,20,60,3,72,2,80,4],[31,20,6,39,20,72,2,80,4],[32,20,8,39,24,72,2,82,2],[33,20,9,39,24,72,2],[34,19,10,41,4,47,15,87,1],[35,19,12,48,13,80,1,86,2],[36,19,16,48,12,81,1,85,3],[37,19,16,48,11,81,1,85,2],[38,20,14,48,11,81,2,94,4],[39,21,13,49,10,95,3],[40,22,12,49,10,96,3],[41,23,10,49,10,93,1],[42,23,10,49,10,61,1,92,2,96,1],[43,23,8,48,10,61,1,89,4,96,1],[44,23,7,48,9,61,1,87,7,95,3],[45,24,6,49,8,60,1,85,13],[46,24,6,49,7,60,1,85,14],[47,24,5,50,6,85,14],[48,24,4,50,6,85,14],[49,24,3,51,4,85,13],[50,24,2,51,3,86,2,91,1,93,4],[51,25,1,93,2],[52,25,2],[53,26,1]];

function surfaceSamplePoints(rows) {
  const points = [];
  for (const [y, ...runs] of rows) {
    for (let index = 0; index < runs.length; index += 2) {
      for (let x = runs[index]; x < runs[index] + runs[index + 1]; x++) points.push({ x: x * 6 + 3, y: y * 6 + 3 });
    }
  }
  return points;
}

function createGasRegions(state) {
  const groups = new Map(), size = SETTINGS.gas.regionSize;
  for (const point of surfaceSamplePoints(GAS_MAP_ROWS)) {
    const id = Math.floor(point.x / size) + ',' + Math.floor(point.y / size);
    const x = Math.max(0, Math.min(state.columns - 1, Math.floor((layout.x + point.x * layout.scale) / width * state.columns)));
    const y = Math.max(0, Math.min(state.rows - 1, Math.floor((layout.y + point.y * layout.scale) / height * state.rows)));
    if (!groups.has(id)) groups.set(id, new Set());
    groups.get(id).add(y * state.columns + x);
  }
  return [...groups].map(([id, indices]) => ({ id, indices: [...indices],
    target: Math.max(1, Math.ceil(indices.size * SETTINGS.gas.regionCoverage)) }));
}

function gasRegionProgress(state, region) {
  return region.indices.reduce((sum, index) => sum + Number(state.cells[index] === GAS_SPREAD), 0);
}

function gasNeighbors(state, index) {
  const x = index % state.columns, neighbors = [];
  if (x > 0) neighbors.push(index - 1);
  if (x + 1 < state.columns) neighbors.push(index + 1);
  if (index >= state.columns) neighbors.push(index - state.columns);
  if (index + state.columns < state.cells.length) neighbors.push(index + state.columns);
  return neighbors;
}

function createGasGrid(previous) {
  const options = SETTINGS.gas;
  let cellSize = options.cellSize;
  while (Math.ceil(width / cellSize) * Math.ceil(height / cellSize) > options.maxCells) cellSize++;
  const columns = Math.max(1, Math.ceil(width / cellSize)), rows = Math.max(1, Math.ceil(height / cellSize));
  const state = { columns, rows, cells: new Uint8Array(columns * rows), frontier: [],
    remainingFuel: 0, spreadCount: 0, started: previous?.started || false,
    complete: false, age: previous?.age || 0, clock: 0,
    nextRegionSeedAt: previous?.nextRegionSeedAt || options.delay + 500,
    order: new Uint32Array(columns * rows), history: [], reverseCursor: 0, reverseGoal: 0, reverseClock: 0 };
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
    const index = y * columns + x;
    const oldIndex = previous ? Math.min(previous.rows - 1, Math.floor(y * previous.rows / rows)) *
      previous.columns + Math.min(previous.columns - 1, Math.floor(x * previous.columns / columns)) : 0;
    const value = previous ? previous.cells[oldIndex]
      : Math.random() * 100 < options.treeDensity ? GAS_FUEL : GAS_GROUND;
    state.cells[index] = value;
    if (value === GAS_FUEL) state.remainingFuel++;
    if (value === GAS_SPREAD) state.spreadCount++;
    if (previous && previous.order[oldIndex]) {
      state.order[index] = previous.order[oldIndex];
      state.history.push(index);
    }
  }
  state.history.sort((a, b) => state.order[a] - state.order[b]);
  state.history.forEach((index, position) => { state.order[index] = position + 1; });
  labelGasFuel(state);
  state.regions = createGasRegions(state);
  if (!previous && options.ensureSpread) connectGasSeed(state);
  if (previous) {
    for (let index = 0; index < state.cells.length; index++) {
      if (state.cells[index] === GAS_SPREAD && gasNeighbors(state, index).some(i => state.cells[i] === GAS_FUEL)) {
        state.frontier.push(index);
      }
    }
    state.complete = interaction.phase !== 'falling' && previous.complete;
  }
  return state;
}

function labelGasFuel(state) {
  const { cells, columns, rows } = state, labels = new Uint32Array(cells.length);
  const queue = new Uint32Array(cells.length);
  let label = 0, largest = 0, largestSize = 0, tail = 0;
  function visit(index) {
    if (cells[index] !== GAS_FUEL || labels[index]) return;
    labels[index] = label; queue[tail++] = index;
  }
  for (let index = 0; index < cells.length; index++) {
    if (cells[index] !== GAS_FUEL || labels[index]) continue;
    label++; tail = 0; visit(index);
    for (let head = 0; head < tail; head++) {
      for (const neighbor of gasNeighbors(state, queue[head])) visit(neighbor);
    }
    if (tail > largestSize) { largest = label; largestSize = tail; }
  }
  state.componentLabels = labels;
  state.largestFuel = largest;
}

function connectGasSeed(state) {
  const { cells, columns, rows, componentLabels: labels, largestFuel: largest } = state;
  const queue = new Uint32Array(cells.length);
  let tail;
  const centre = Math.floor(rows / 2) * columns + Math.floor(columns / 2);
  if (!largest || labels[centre] === largest) return;
  const parents = new Int32Array(cells.length).fill(-1);
  queue[0] = centre; parents[centre] = centre; tail = 1;
  let reached = centre;
  for (let head = 0; head < tail; head++) {
    reached = queue[head];
    if (labels[reached] === largest) break;
    for (const neighbor of gasNeighbors(state, reached)) {
      if (parents[neighbor] !== -1) continue;
      parents[neighbor] = reached; queue[tail++] = neighbor;
    }
  }
  for (let index = reached; ; index = parents[index]) {
    if (cells[index] === GAS_GROUND) { cells[index] = GAS_FUEL; state.remainingFuel++; }
    if (index === centre) break;
  }
}

function startGas(state) {
  if (state.started) return [];
  const index = Math.floor(state.rows / 2) * state.columns + Math.floor(state.columns / 2);
  if (state.cells[index] === GAS_FUEL) state.remainingFuel--;
  state.cells[index] = GAS_SPREAD;
  state.spreadCount++;
  state.started = true;
  state.frontier = [index];
  return [index];
}

function stepGas(state) {
  if (state.complete) return [];
  const next = [], spread = [], queue = [];
  function enqueue(value) {
    let slot = queue.length; queue.push(value);
    while (slot > 0) {
      const parent = Math.floor((slot - 1) / 2);
      if (queue[parent] <= value) break;
      queue[slot] = queue[parent]; slot = parent;
    }
    queue[slot] = value;
  }
  function dequeue() {
    const first = queue[0], last = queue.pop();
    if (queue.length) {
      let slot = 0;
      while (slot * 2 + 1 < queue.length) {
        let child = slot * 2 + 1;
        if (child + 1 < queue.length && queue[child + 1] < queue[child]) child++;
        if (queue[child] >= last) break;
        queue[slot] = queue[child]; slot = child;
      }
      queue[slot] = last;
    }
    return first;
  }
  state.frontier.forEach(enqueue);
  while (queue.length) {
    const index = dequeue();
    for (const neighbor of gasNeighbors(state, index)) {
      if (state.cells[neighbor] !== GAS_FUEL) continue;
      state.cells[neighbor] = GAS_SPREAD; state.remainingFuel--; state.spreadCount++;
      spread.push(neighbor);
      if (neighbor > index) enqueue(neighbor);
      else next.push(neighbor);
    }
  }
  state.frontier = next;
  return spread;
}

function seedGasRegion(state) {
  if (state.age < state.nextRegionSeedAt) return [];
  const pending = state.regions.map(region => ({ region, progress: gasRegionProgress(state, region) }))
    .filter(entry => entry.progress < entry.region.target);
  if (!pending.length) return [];
  pending.sort((a, b) => a.progress / a.region.target - b.progress / b.region.target);
  const region = pending[Math.floor(Math.random() * Math.min(6, pending.length))].region;
  const clusters = new Map();
  for (const index of region.indices) {
    if (state.cells[index] !== GAS_FUEL) continue;
    const label = state.componentLabels[index];
    if (!clusters.has(label)) clusters.set(label, []);
    clusters.get(label).push(index);
  }
  let candidates = [...clusters.values()].sort((a, b) => b.length - a.length)[0];
  if (!candidates?.length) candidates = region.indices.filter(index => state.cells[index] !== GAS_SPREAD);
  if (!candidates.length) return [];
  const index = candidates[Math.floor(Math.random() * candidates.length)];
  if (state.cells[index] === GAS_FUEL) state.remainingFuel--;
  state.cells[index] = GAS_SPREAD;
  state.spreadCount++;
  state.frontier.push(index);
  const [min, max] = SETTINGS.gas.regionSeedInterval;
  state.nextRegionSeedAt = state.age + min + Math.random() * (max - min);
  return [index];
}

function paintGasCells(indices) {
  const context = gasPattern.getContext('2d');
  context.fillStyle = SETTINGS.gas.color;
  for (const index of indices) context.fillRect(index % gas.columns, Math.floor(index / gas.columns), 1, 1);
}

function rebuildGas(previous) {
  gas = createGasGrid(previous);
  if (interaction.phase !== 'falling') {
    gas.reverseCursor = gas.spreadCount;
    gas.reverseGoal = Math.floor(gas.history.length *
      Math.max(0, interaction.negativesTotal - interaction.discarded) / Math.max(1, interaction.negativesTotal));
  }
  gasPattern = document.createElement('canvas');
  gasPattern.width = gas.columns; gasPattern.height = gas.rows;
  const spread = [];
  for (let index = 0; index < gas.cells.length; index++) if (gas.cells[index] === GAS_SPREAD) spread.push(index);
  paintGasCells(spread);
  const resolution = Math.max(1, Math.min(2, layout.scale));
  const makeLayer = () => {
    const layer = document.createElement('canvas');
    layer.width = Math.ceil(SETTINGS.reference.width * resolution);
    layer.height = Math.ceil(SETTINGS.reference.height * resolution);
    return layer;
  };
  gasLayers = { resolution, map: makeLayer(), mapMask: makeLayer(), scratch: makeLayer() };
  const mapContext = gasLayers.mapMask.getContext('2d');
  mapContext.scale(resolution, resolution);
  const map = artwork['world-map.png'];
  mapContext.drawImage(map, 0, 11, SETTINGS.reference.width, SETTINGS.reference.width / map.width * map.height);
  refreshGasLayers();
}

function maskGasPattern(layer, mask) {
  const context = layer.getContext('2d'), resolution = gasLayers.resolution;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, layer.width, layer.height);
  context.save();
  context.scale(resolution, resolution);
  context.imageSmoothingEnabled = false;
  context.drawImage(gasPattern, -layout.x / layout.scale, -layout.y / layout.scale,
    width / layout.scale, height / layout.scale);
  context.restore();
  context.globalCompositeOperation = 'destination-in';
  context.drawImage(mask, 0, 0);
  context.globalCompositeOperation = 'source-over';
}

function refreshGasLayers() {
  maskGasPattern(gasLayers.scratch, gasLayers.mapMask);
  const context = gasLayers.map.getContext('2d');
  context.clearRect(0, 0, gasLayers.map.width, gasLayers.map.height);
  context.save();
  context.filter = 'blur(' + SETTINGS.mapBlur * gasLayers.resolution + 'px)';
  context.drawImage(gasLayers.scratch, 0, 0);
  context.restore();
  context.globalCompositeOperation = 'destination-in';
  context.drawImage(gasLayers.mapMask, 0, 0);
  context.globalCompositeOperation = 'source-over';
}

function updateGas(elapsed) {
  if (gas.complete) return;
  gas.age += elapsed;
  if (gas.age <= SETTINGS.gas.delay) return;
  gas.clock += Math.min(elapsed, gas.age - SETTINGS.gas.delay);
  const interval = 1000 / SETTINGS.gas.stepsPerSecond;
  let changed = false;
  while (gas.clock + 1e-8 >= interval) {
    gas.clock -= interval;
    const spread = gas.started ? stepGas(gas) : startGas(gas);
    spread.push(...seedGasRegion(gas));
    if (spread.length) {
      for (const index of spread) {
        gas.history.push(index);
        gas.order[index] = gas.history.length;
      }
      paintGasCells(spread);
      changed = true;
    }
  }
  gas.complete = !gas.frontier.length &&
    gas.regions.every(region => gasRegionProgress(gas, region) >= region.target);
  if (changed) refreshGasLayers();
}

function drawGasLayer(context, layer) {
  context.drawImage(layer, layout.x, layout.y,
    SETTINGS.reference.width * layout.scale, SETTINGS.reference.height * layout.scale);
}

function setMenuOpen(open, returnFocus = false) {
  controls.panel.hidden = !open;
  controls.toggle.setAttribute('aria-expanded', String(open));
  if (returnFocus) controls.toggle.focus();
}

function reportControlStatus(message) {
  controls.status.textContent = message;
  controls.status.hidden = !message;
}

function handleItemContacts(event) {
  if (interaction.phase !== 'falling') return;
  for (const pair of event.pairs) {
    if (pair.isSensor) continue;
    for (const body of [pair.bodyA, pair.bodyB]) {
      const item = body.parent.plugin.sceneItem;
      if (!item || item.contactPlayed || item.removing) continue;
      item.contactPlayed = true;
      playEffectSound(contactAudio);
    }
  }
}

function playEffectSound(audio) {
  const context = ambientAudio.context;
  if (!soundEnabled || !audio.buffer || !ambientAudio.volume || context.state !== 'running') return;
  const source = context.createBufferSource();
  source.buffer = audio.buffer;
  source.connect(ambientAudio.volume);
  source.onended = () => {
    audio.sources.delete(source);
    source.disconnect();
  };
  audio.sources.add(source);
  source.start();
}

function stopEffectSounds() {
  for (const audio of [contactAudio, correctAudio, incorrectAudio, apocalypseAudio]) {
    for (const source of audio.sources) {
      source.onended = null;
      source.stop();
      source.disconnect();
    }
    audio.sources.clear();
  }
}

function updateSoundButton() {
  const playing = soundEnabled && ambientAudio.context?.state === 'running';
  controls.sound.textContent = audioStarting && soundEnabled ? 'Sound: Loading…' : playing ? 'Sound: On' : 'Sound: Off';
  controls.sound.setAttribute('aria-pressed', String(playing));
  controls.sound.setAttribute('aria-label', soundEnabled ? 'Turn ambient sound off' : 'Turn ambient sound on');
}

function makeAmbientLoop(decoded) {
  const overlap = Math.min(Math.round(decoded.sampleRate * 0.1), Math.floor(decoded.length / 4));
  if (overlap < 2) return decoded;
  const length = decoded.length - overlap;
  const loop = ambientAudio.context.createBuffer(decoded.numberOfChannels, length, decoded.sampleRate);
  for (let channel = 0; channel < decoded.numberOfChannels; channel++) {
    const input = decoded.getChannelData(channel), output = loop.getChannelData(channel);
    output.set(input.subarray(overlap, length));
    for (let i = 0; i < overlap; i++) {
      const angle = i / (overlap - 1) * Math.PI / 2;
      output[length - overlap + i] = input[length + i] * Math.cos(angle) + input[i] * Math.sin(angle);
    }
  }
  return loop;
}

async function loadAudioBuffer(file, cacheId) {
  let bytes;
  if (window.location.protocol === 'file:') {
    const encoded = JSON.parse(document.getElementById(cacheId).textContent);
    bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0)).buffer;
  } else {
    const response = await fetch('assets/' + file);
    if (!response.ok) throw new Error('Could not load ' + file);
    bytes = await response.arrayBuffer();
  }
  return ambientAudio.context.decodeAudioData(bytes);
}

function loadEffectAudio(audio, file, cacheId) {
  audio.loading ||= loadAudioBuffer(file, cacheId)
    .then(buffer => { audio.buffer = buffer; return buffer; })
    .catch(error => { audio.loading = null; throw error; });
  return audio.loading;
}

async function loadAmbientLoop() {
  return makeAmbientLoop(await loadAudioBuffer('ambient.mp3', 'local-audio'));
}

function stopAmbientTrack() {
  const audio = ambientAudio;
  if (audio.source) {
    audio.offset = (audio.offset + Math.max(0, audio.context.currentTime - audio.startedAt)) % audio.buffer.duration;
    audio.source.stop();
    audio.source.disconnect();
    audio.source = null;
  }

}

function pauseAmbient() {
  stopEffectSounds();
  stopAmbientTrack();
  updateSoundButton();
}

async function playAmbient() {
  if (!soundEnabled || audioStarting || ambientAudio.source) return;
  audioStarting = true;
  updateSoundButton();
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) throw new Error('Web Audio is unavailable.');
    ambientAudio.context ||= new AudioContext();
    const context = ambientAudio.context;
    if (!ambientAudio.volume) {
      const volume = context.createGain();
      volume.gain.value = 0.3;
      volume.connect(context.destination);
      ambientAudio.volume = volume;
    }
    const resumed = context.resume();
    ambientAudio.loading ||= loadAmbientLoop().catch(error => { ambientAudio.loading = null; throw error; });
    const [, buffer] = await Promise.all([
      resumed, ambientAudio.loading,
      loadEffectAudio(contactAudio, 'contact.mp3', 'local-contact-audio'),
      loadEffectAudio(correctAudio, 'correct.mp3', 'local-correct-audio'),
      loadEffectAudio(incorrectAudio, 'incorrect.mp3', 'local-incorrect-audio'),
      loadEffectAudio(apocalypseAudio, 'apocalypse.mp3', 'local-apocalypse-audio')
    ]);
    ambientAudio.buffer = buffer;
    if (!soundEnabled || interaction.apocalypseTriggered) return;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(ambientAudio.volume);
    source.start(0, ambientAudio.offset);
    ambientAudio.startedAt = context.currentTime;
    ambientAudio.source = source;
  } catch (error) {
    soundEnabled = false;
    reportControlStatus('The audio could not be played. Try Sound again.');
  } finally {
    audioStarting = false;
    updateSoundButton();
  }
}

function setupProductControls() {
  const get = id => document.getElementById(id);
  controls = { root: get('scene-controls'), toggle: get('menu-toggle'), panel: get('controls-panel'),
    reload: get('reload-scene'), save: get('save-png'), sound: get('sound-toggle'), status: get('control-status') };
  controls.reload.disabled = true;
  controls.save.disabled = true;
  ambientAudio = { context: null, buffer: null, loading: null, source: null, volume: null, offset: 0, startedAt: 0 };
  controls.toggle.addEventListener('click', () => setMenuOpen(controls.panel.hidden));
  controls.reload.addEventListener('click', () => {
    if (!ready) return;
    setMenuOpen(false);
    reportControlStatus('');
    restartScene();
  });
  controls.save.addEventListener('click', saveCurrentPng);
  controls.sound.addEventListener('click', async () => {
    reportControlStatus('');
    soundEnabled = !soundEnabled;
    if (soundEnabled) await playAmbient();
    else pauseAmbient();
  });
  document.addEventListener('pointerdown', event => {
    if (!controls.root.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !controls.panel.hidden) {
      event.preventDefault();
      setMenuOpen(false, true);
    }
  });
  updateSoundButton();
}

function updateEndingMessage(elapsed) {
  const complete = interaction.phase === 'flooded' || (interaction.restoration === 1 &&
    gas.reverseCursor === 0 && !interaction.pendingShatter && !interaction.handsBroken);
  interaction.endingAge = complete ? interaction.endingAge + elapsed : 0;
  const target = complete ? 0.7 * smoothStep(Math.min(1, interaction.endingAge / SETTINGS.selection.textDuration)) : 0;
  interaction.endingOpacity += (target - interaction.endingOpacity) * Math.min(1, elapsed / 100);
  endingText.style.opacity = interaction.endingOpacity.toFixed(3);
  endingText.hidden = interaction.endingOpacity < 0.005;
}

function paintEndingSnapshot(context) {
  if (endingText.hidden || interaction.endingOpacity <= 0) return;
  const image = artwork['ending-message.svg'], style = window.getComputedStyle(endingText);
  const rectangle = endingText.getBoundingClientRect(), fontSize = parseFloat(style.fontSize) || 14;
  const scale = Math.min(fontSize * 1.25 / image.height, rectangle.width / image.width);
  const w = image.width * scale, h = image.height * scale;
  context.save(); context.globalAlpha = interaction.endingOpacity;
  context.drawImage(image, (width - w) / 2, rectangle.top + (rectangle.height - h) / 2, w, h);
  context.restore();
}

function paintInstructionSnapshot(context) {
  if (instruction.hidden || interaction.textOpacity <= 0) return;
  const style = window.getComputedStyle(instruction), rectangle = instruction.getBoundingClientRect();
  const fontSize = parseFloat(style.fontSize) || 14, lineHeight = parseFloat(style.lineHeight) || fontSize * 1.5;
  context.save();
  context.globalAlpha = interaction.textOpacity;
  context.fillStyle = style.color || '#f4f1ec';
  context.font = style.font || fontSize + 'px Arial, sans-serif';
  context.textAlign = 'center'; context.textBaseline = 'middle';
  const lines = [], words = instruction.textContent.split(/\s+/);
  let line = '';
  for (const word of words) {
    const next = line ? line + ' ' + word : word;
    if (line && context.measureText(next).width > rectangle.width) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  lines.forEach((text, index) => context.fillText(text, width / 2, rectangle.top + lineHeight * (index + 0.5)));
  context.restore();
}

async function saveCurrentPng() {
  if (!ready || savingPng) return;
  savingPng = true;
  controls.save.disabled = true;
  setMenuOpen(false);
  reportControlStatus('');
  try {
    const source = drawingContext.canvas, canvas = document.createElement('canvas');
    canvas.width = source.width; canvas.height = source.height;
    const context = canvas.getContext('2d');
    context.drawImage(source, 0, 0);
    context.setTransform(source.width / width, 0, 0, source.height / height, 0, 0);
    paintInstructionSnapshot(context);
    paintEndingSnapshot(context);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('PNG encoding failed.');
    const url = window.URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url;
    link.download = 'choices-' + interaction.phase + '-' + new Date().toISOString().replace(/[:.]/g, '-') + '.png';
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  } catch (error) {
    reportControlStatus('Could not save PNG: ' + error.message);
  } finally {
    savingPng = false;
    controls.save.disabled = false;
  }
}
