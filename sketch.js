/* Forest-fire algorithm adapted from Jeff Thompson, FOREST FIRE (2011/21), https://www.jeffreythompson.org/. */

'use strict';

const SETTINGS = {
  background: '#f4f1ec',
  spawnRate: 12,
  gravityMultiplier: 2,
  bounce: 0,
  objectScale: 0.7,
  renderDensity: 2,
  sizeBias: 1,
  maxFalling: 64,
  entryCellSize: 8,
  minVisibleEntry: 8,
  spawnAttempts: 16,
  horizontalSpeed: 1.4,
  angularSpeed: 2,
  maxFallSpeed: 12,
  maxHorizontalSpeed: 6,
  maxAngularSpeed: 2.3,
  drag: 0.48,
  friction: 0.65,
  physicsStep: 1000 / 120,
  fire: {
    color: '#ff794f',
    treeDensity: 60,
    ensureSpread: true,
    cellSize: 3,
    maxCells: 300000,
    stepsPerSecond: 48,
    reverseSpeedMultiplier: 1.5,
    ignitionDelay: 700
  },
  train: {
    file: 'assets/Asset 71.png',
    width: 2266.24,
    x: 502,
    boardingRightRatio: 0.4,
    bottom: -3,
    blockedFor: 1800,
    settledFor: 900,
    entryDuration: 2400,
    crossingDuration: 3400,
    otherBackground: '#f4f1ec'
  },
  otherSide: {
    referenceWidth: 1226, referenceHeight: 688,
    gradientDuration: 2200,
    textDuration: 1100, textStagger: 180,
    textTravel: 28,
    lines: [
      { id: 'message-top', file: 'assets/message-top.svg', text: 'The fate of our home', width: 449, height: 60, x: 74, y: 140, direction: -1 },
      { id: 'message-bottom', file: 'assets/message-bottom.svg', text: 'is decided by you', width: 370, height: 60, x: 394, y: 200, direction: 1 }
    ],
    artwork: [
      { id: 'other-bike', file: 'assets/bike.png', name: 'Bicycle', x: 90, y: 462, width: 381.44,
        entrance: 'fall', duration: 1300 },
      { id: 'other-turbine', file: 'assets/Asset 72.png', name: 'Wind turbine', x: 734, y: 26, width: 384,
        entrance: 'rise', duration: 1800 }
    ],

    gradientStops: [
      [0, '#083faa'], [75, '#083faa'], [100, '#0e45ac'], [150, '#2055b2'],
      [200, '#3364b7'], [250, '#4773bc'], [300, '#5b82c2'], [350, '#6f91c7'],
      [400, '#839ecc'], [450, '#97add2'], [500, '#a9bbd6'], [550, '#bdc9db'],
      [600, '#d0d7e0'], [650, '#e2e4e5'], [687, '#efeee8']
    ]
  },
  assets: [
    { file: 'assets/assets design-01.png', name: 'Motorcycle', weight: 1 },
    { file: 'assets/assets design-02.png', name: 'Burger', weight: 1 },
    { file: 'assets/assets design-03.png', name: 'Apple core', weight: 1 },
    { file: 'assets/assets design-04.png', name: 'Exhaust 1', weight: 1 },
    { file: 'assets/assets design-05.png', name: 'Exhaust 2', weight: 1 },
    { file: 'assets/assets design-06.png', name: 'Exhaust 3', weight: 1 },
    { file: 'assets/Asset 67.png', name: 'Oil barrel', weight: 1 },
    { file: 'assets/Asset 66.png', name: 'Fuel can', weight: 1 }
  ]
};

function createJourneyState() {
  return { phase: 'destruction', time: 0, quietTime: 0 };
}

function sceneLayout(width, height, options = SETTINGS.otherSide) {
  const scale = Math.min(width / options.referenceWidth, height / options.referenceHeight);
  return { scale, x: (width - options.referenceWidth * scale) / 2,
    y: height - options.referenceHeight * scale };
}

function createOtherReveal() {
  return { gradientTime: 0, textTime: 0, artworkTime: 0 };
}

function otherArtworkPose(item, aspectRatio, width, height, elapsed) {
  const layout = sceneLayout(width, height);
  const imageWidth = item.width * layout.scale, imageHeight = imageWidth / aspectRatio;
  const x = layout.x + item.x * layout.scale, y = layout.y + item.y * layout.scale;
  const t = Math.max(0, Math.min(1, elapsed / item.duration));
  const margin = 24 * layout.scale;
  const offsetY = item.entrance === 'fall' ? -(y + imageHeight + margin) * (1 - t * t)
    : (height + margin - y) * (1 - t) ** 3;
  return { x, y, width: imageWidth, height: imageHeight, offsetY };
}

function advanceOtherReveal(reveal, elapsed, fireComplete, options = SETTINGS.otherSide) {
  reveal.artworkTime = Math.min(Math.max(...options.artwork.map(item => item.duration)), reveal.artworkTime + elapsed);
  reveal.gradientTime = Math.min(options.gradientDuration, reveal.gradientTime + elapsed);
  if (fireComplete) {
    reveal.textTime = Math.min(options.textDuration + options.textStagger, reveal.textTime + elapsed);
  }
}

function otherRevealPose(reveal, options = SETTINGS.otherSide) {
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  return { gradient: smooth(clamp(reveal.gradientTime / options.gradientDuration)),
    lines: options.lines.map((line, index) => {
      const t = clamp((reveal.textTime - index * options.textStagger) / options.textDuration);
      return { opacity: smooth(t), offset: line.direction * options.textTravel * (1 - t) ** 3 };
    }) };
}

function destructionFinished(sprites, blockedTime, fireComplete, options = SETTINGS.train) {
  return sprites.length > 0 && blockedTime >= options.blockedFor && fireComplete &&
    sprites.every(sprite => sprite.sleeping);
}

function advanceJourney(journey, elapsed, finished, options = SETTINGS.train) {
  if (journey.phase === 'destruction') {
    journey.quietTime = finished ? journey.quietTime + elapsed : 0;
    if (journey.quietTime >= options.settledFor) {
      journey.phase = 'entering'; journey.time = 0;
    }
    return;
  }
  const stages = {
    entering: [options.entryDuration, 'boarding'],
    crossing: [options.crossingDuration, 'other']
  };
  const stage = stages[journey.phase];
  if (!stage) return;
  journey.time += elapsed;
  if (journey.time >= stage[0]) { journey.phase = stage[1]; journey.time = 0; }
}

function takeTrain(journey) {
  if (journey.phase !== 'boarding') return false;
  journey.phase = 'crossing'; journey.time = 0;
  return true;
}

function journeyPose(journey, width, height, aspectRatio, options = SETTINGS.train) {
  const layout = sceneLayout(width, height);
  const trainWidth = options.width * layout.scale;
  const trainHeight = trainWidth / aspectRatio, stop = layout.x + options.x * layout.scale;

  const boardingStop = width * options.boardingRightRatio - trainWidth;
  const clamp = value => Math.max(0, Math.min(1, value));
  const easeOut = value => 1 - (1 - value) ** 3;
  const easeInOut = value => value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;
  let cameraX = 0, trainX = -trainWidth - 24;
  if (journey.phase === 'entering') {
    const t = easeOut(clamp(journey.time / options.entryDuration));
    trainX += (boardingStop - trainX) * t;
  } else if (journey.phase === 'boarding') {
    trainX = boardingStop;
  } else if (journey.phase === 'crossing') {
    const t = easeInOut(clamp(journey.time / options.crossingDuration));
    cameraX = width * t;
    trainX = boardingStop + (width + stop - boardingStop) * t;
  } else if (journey.phase === 'other') {
    cameraX = width; trainX = width + stop;
  }
  return { cameraX, trainX, trainWidth, trainHeight, bottom: options.bottom * layout.scale,
    visible: journey.phase !== 'destruction' };
}

function drawSnapshot(context, { width, height, journey, reveal, destruction, reverseLayer, trainImage, otherImages, messageImages }) {
  const drawable = image => image.canvas || image.elt || image;
  const pose = journeyPose(journey, width, height, trainImage.width / trainImage.height);
  context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high';
  context.fillStyle = SETTINGS.background; context.fillRect(0, 0, width, height);
  context.drawImage(destruction, -pose.cameraX, 0, width, height);
  if (pose.cameraX > 0) {
    const left = width - pose.cameraX, options = SETTINGS.otherSide;
    const layout = sceneLayout(width, height), entrance = otherRevealPose(reveal);
    context.save();
    context.beginPath(); context.rect(left, 0, width, height); context.clip();
    context.translate(left, 0);
    context.fillStyle = SETTINGS.train.otherBackground; context.fillRect(0, 0, width, height);
    context.save(); context.globalAlpha = entrance.gradient;
    const gradient = context.createLinearGradient(0, 0, 0, height);
    for (const [row, color] of options.gradientStops) gradient.addColorStop(row / (options.referenceHeight - 1), color);
    context.fillStyle = gradient; context.fillRect(0, 0, width, height); context.restore();
    context.save(); context.imageSmoothingEnabled = false;
    context.drawImage(reverseLayer, 0, 0, width, height); context.restore();
    for (const item of otherImages) {
      const artwork = otherArtworkPose(item, item.image.width / item.image.height, width, height, reveal.artworkTime);
      context.drawImage(drawable(item.image), artwork.x, artwork.y + artwork.offsetY, artwork.width, artwork.height);
    }
    for (let index = 0; index < options.lines.length; index++) {
      if (entrance.lines[index].opacity === 0) continue;
      const line = options.lines[index];
      context.save(); context.globalAlpha = entrance.lines[index].opacity;
      context.drawImage(drawable(messageImages[index].image), layout.x + (line.x + entrance.lines[index].offset) * layout.scale,
        layout.y + line.y * layout.scale, line.width * layout.scale, line.height * layout.scale); context.restore();
    }
    context.restore();
  }
  if (pose.visible) context.drawImage(drawable(trainImage), pose.trainX - pose.cameraX,
    height - pose.bottom - pose.trainHeight, pose.trainWidth, pose.trainHeight);
}

const FIRE_GROUND = 0, FIRE_FUEL = 1, FIRE_BURNED = 2;

function createFireGrid(width, height, options = SETTINGS.fire, randomUnit = Math.random, previous = null) {
  let cellSize = options.cellSize;
  while (Math.ceil(width / cellSize) * Math.ceil(height / cellSize) > options.maxCells) cellSize++;
  const columns = Math.max(1, Math.ceil(width / cellSize)), rows = Math.max(1, Math.ceil(height / cellSize));
  const fire = { columns, rows, cells: new Uint8Array(columns * rows), frontier: [],
    remainingFuel: 0, burnedCount: 0, started: previous?.started || false,
    complete: false, age: previous?.age || 0, clock: 0,
    history: [], burnSteps: new Uint32Array(columns * rows) };
  const resizedHistory = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
    const index = y * columns + x;
    const oldIndex = previous ? Math.min(previous.rows - 1, Math.floor(y * previous.rows / rows)) *
      previous.columns + Math.min(previous.columns - 1, Math.floor(x * previous.columns / columns)) : 0;
    const state = previous ? previous.cells[oldIndex]
      : randomUnit() * 100 < options.treeDensity ? FIRE_FUEL : FIRE_GROUND;
    fire.cells[index] = state;
    if (state === FIRE_FUEL) fire.remainingFuel++;
    if (state === FIRE_BURNED) {
      fire.burnedCount++;

      const step = previous.burnSteps[oldIndex];
      (resizedHistory[step] ||= []).push(index);
    }
  }
  resizedHistory.forEach(batch => recordFireBurn(fire, batch));
  if (!previous && options.ensureSpread) connectFireSeed(fire);
  if (previous) {
    for (let index = 0; index < fire.cells.length; index++) {
      if (fire.cells[index] === FIRE_BURNED && fireNeighbors(fire, index).some(i => fire.cells[i] === FIRE_FUEL)) {
        fire.frontier.push(index);
      }
    }
    fire.complete = fire.started && (fire.remainingFuel === 0 || !fire.frontier.length);
  }
  return fire;
}

function fireNeighbors(fire, index) {
  const x = index % fire.columns, y = Math.floor(index / fire.columns), neighbors = [];
  if (x > 0) neighbors.push(index - 1);
  if (x + 1 < fire.columns) neighbors.push(index + 1);
  if (y > 0) neighbors.push(index - fire.columns);
  if (y + 1 < fire.rows) neighbors.push(index + fire.columns);
  return neighbors;
}

function connectFireSeed(fire) {
  const { cells, columns, rows } = fire, labels = new Uint32Array(cells.length);
  const queue = new Uint32Array(cells.length);
  let label = 0, largest = 0, largestSize = 0, tail = 0;

  function visit(index) {
    if (cells[index] !== FIRE_FUEL || labels[index]) return;
    labels[index] = label; queue[tail++] = index;
  }

  for (let index = 0; index < cells.length; index++) {
    if (cells[index] !== FIRE_FUEL || labels[index]) continue;
    label++; tail = 0; visit(index);
    for (let head = 0; head < tail; head++) {
      const current = queue[head], x = current % columns;
      if (x > 0) visit(current - 1);
      if (x + 1 < columns) visit(current + 1);
      if (current >= columns) visit(current - columns);
      if (current + columns < cells.length) visit(current + columns);
    }
    if (tail > largestSize) { largest = label; largestSize = tail; }
  }
  const centre = Math.floor(rows / 2) * columns + Math.floor(columns / 2);
  if (!largest || labels[centre] === largest) return 0;

  const parents = new Int32Array(cells.length).fill(-1);
  queue[0] = centre; parents[centre] = centre; tail = 1;
  let reached = centre;
  for (let head = 0; head < tail; head++) {
    reached = queue[head];
    if (labels[reached] === largest) break;
    for (const neighbor of fireNeighbors(fire, reached)) {
      if (parents[neighbor] !== -1) continue;
      parents[neighbor] = reached; queue[tail++] = neighbor;
    }
  }
  let planted = 0;
  for (let index = reached; ; index = parents[index]) {
    if (cells[index] === FIRE_GROUND) { cells[index] = FIRE_FUEL; fire.remainingFuel++; planted++; }
    if (index === centre) break;
  }
  return planted;
}

function recordFireBurn(fire, indices) {
  if (!indices.length) return;
  fire.history.push(indices);
  const step = fire.history.length;
  for (const index of indices) fire.burnSteps[index] = step;
}

function igniteFire(fire) {
  if (fire.started) return [];
  const index = Math.floor(fire.rows / 2) * fire.columns + Math.floor(fire.columns / 2);
  if (fire.cells[index] === FIRE_FUEL) fire.remainingFuel--;
  fire.cells[index] = FIRE_BURNED; fire.burnedCount++;
  const ignited = [index];
  recordFireBurn(fire, ignited);
  fire.started = true; fire.frontier = ignited;
  if (fire.remainingFuel === 0) fire.complete = true;
  return ignited;
}

function stepFire(fire) {
  if (fire.complete) return [];
  const next = [], burned = [], queue = [];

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

  fire.frontier.forEach(enqueue);
  while (queue.length) {
    const index = dequeue();
    for (const neighbor of fireNeighbors(fire, index)) {
      if (fire.cells[neighbor] !== FIRE_FUEL) continue;
      fire.cells[neighbor] = FIRE_BURNED; fire.remainingFuel--; fire.burnedCount++;
      burned.push(neighbor);
      if (neighbor > index) enqueue(neighbor);
      else next.push(neighbor);
    }
  }
  fire.frontier = next;
  recordFireBurn(fire, burned);
  if (fire.remainingFuel === 0 || !next.length) fire.complete = true;
  return burned;
}

function createReverseFire(fire) {
  return { columns: fire.columns, rows: fire.rows,
    cells: Uint8Array.from(fire.cells, state => state === FIRE_BURNED ? 1 : 0),
    history: fire.history.map(batch => Uint32Array.from(batch)),
    cursor: fire.history.length - 1, clock: 0,
    remaining: fire.burnedCount, complete: fire.burnedCount === 0 };
}

function stepReverseFire(reverse) {
  if (reverse.complete) return [];
  const erased = reverse.history[reverse.cursor--];
  for (const index of erased) reverse.cells[index] = 0;
  reverse.remaining -= erased.length;
  reverse.complete = reverse.cursor < 0;
  return erased;
}

function measureArtwork(pixels, width, height) {
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] === 0) continue;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
  }
  if (maxX < minX) throw new Error('The PNG contains no visible pixels.');
  return { bounds: { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 } };
}

function applySpawnWeights(assets, sizeBias) {
  const smallest = Math.min(...assets.map(asset => Math.max(asset.width, asset.height)));
  for (const asset of assets) {
    asset.spawnWeight = asset.weight * (smallest / Math.max(asset.width, asset.height)) ** sizeBias;
  }
}

function chooseAsset(assets, viewportWidth, randomUnit = Math.random, viewportHeight = Infinity) {
  const available = assets.filter(asset => Math.max(asset.width, asset.height) <= viewportWidth - 12 &&
    Math.min(asset.width, asset.height) <= viewportHeight - 12 && asset.spawnWeight > 0);
  const total = available.reduce((sum, asset) => sum + asset.spawnWeight, 0);
  if (!total) return null;
  let ticket = randomUnit() * total;
  for (const asset of available) {
    ticket -= asset.spawnWeight;
    if (ticket < 0) return asset;
  }
  return available[available.length - 1];
}

function rectangleCorners(rectangle) {
  const angle = (rectangle.rotation || 0) * Math.PI / 180;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
    const x = sx * rectangle.width / 2, y = sy * rectangle.height / 2;
    return { x: rectangle.x + x * cos - y * sin, y: rectangle.y + x * sin + y * cos };
  });
}

function rectanglesOverlap(a, b, margin = 1) {
  for (const polygon of [a, b]) {
    for (let i = 0; i < 2; i++) {
      const from = polygon[i], to = polygon[i + 1];
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      const nx = -(to.y - from.y) / length, ny = (to.x - from.x) / length;
      const projectA = a.map(point => point.x * nx + point.y * ny);
      const projectB = b.map(point => point.x * nx + point.y * ny);
      if (Math.max(...projectA) + margin <= Math.min(...projectB) ||
          Math.max(...projectB) + margin <= Math.min(...projectA)) return false;
    }
  }
  return true;
}

function entryProfile(sprites, width, height, cellSize, minimum) {
  const heights = new Float64Array(Math.ceil(width / cellSize)); heights.fill(height);
  for (const sprite of sprites) {
    if (!sprite.hasLanded && !sprite.sleeping) continue;
    const corners = rectangleCorners(sprite);
    const first = Math.max(0, Math.floor(Math.min(...corners.map(p => p.x)) / cellSize));
    const last = Math.min(heights.length - 1, Math.floor(Math.max(...corners.map(p => p.x)) / cellSize));
    for (let column = first; column <= last; column++) {
      const left = column * cellSize, right = Math.min(width, left + cellSize);
      let top = Infinity;
      for (let i = 0; i < corners.length; i++) {
        const a = corners[i], b = corners[(i + 1) % corners.length];
        if (a.x >= left && a.x <= right) top = Math.min(top, a.y);
        if (Math.abs(b.x - a.x) < 1e-9) continue;
        for (const x of [left, right]) {
          if (x >= Math.min(a.x, b.x) && x <= Math.max(a.x, b.x)) {
            top = Math.min(top, a.y + (x - a.x) / (b.x - a.x) * (b.y - a.y));
          }
        }
      }
      heights[column] = Math.min(heights[column], Math.max(0, top));
    }
  }
  return { heights, cellSize, minimum, width };
}

function entryX(entry, minX, maxX, width, random) {
  const ranges = [];
  let start = -1;
  for (let column = 0; column <= entry.heights.length; column++) {
    if (column < entry.heights.length && entry.heights[column] >= entry.minimum) {
      if (start < 0) start = column;
    } else if (start >= 0) {
      const left = Math.max(6 - minX, start * entry.cellSize - minX);
      const right = Math.min(width - 6 - maxX, Math.min(width, column * entry.cellSize) - maxX);
      if (right >= left) ranges.push({ left, right, weight: Math.max(0.001, right - left) });
      start = -1;
    }
  }
  if (!ranges.length) return null;
  let ticket = random(0, ranges.reduce((sum, range) => sum + range.weight, 0));
  for (const range of ranges) {
    ticket -= range.weight;
    if (ticket <= 0) return random(range.left, range.right);
  }
  const last = ranges[ranges.length - 1]; return random(last.left, last.right);
}

function hasEntrySpace(entry, smallestSide) {
  return entryX(entry, -smallestSide / 2, smallestSide / 2, entry.width,
    (min, max) => (min + max) / 2) !== null;
}

function findSpawnPosition(asset, sprites, width, height, random, entry, attempts = SETTINGS.spawnAttempts) {
  const occupied = sprites.map(rectangleCorners);
  for (let attempt = 0; attempt < attempts; attempt++) {
    const rotation = attempt === attempts - 1 ? 90 : attempt === attempts - 2 ? 0 : random(-180, 180);
    const relative = rectangleCorners({ x: 0, y: 0, width: asset.width, height: asset.height, rotation });
    const minX = Math.min(...relative.map(p => p.x)), maxX = Math.max(...relative.map(p => p.x));
    const minY = Math.min(...relative.map(p => p.y)), maxY = Math.max(...relative.map(p => p.y));
    if (maxX - minX > width - 12 || maxY - minY > height - 12) continue;
    const x = entryX(entry, minX, maxX, width, random);
    if (x === null) continue;
    const pose = { x, y: -maxY - 20, rotation };
    const corners = rectangleCorners({ ...pose, width: asset.width, height: asset.height });
    if (!occupied.some(other => rectanglesOverlap(corners, other))) return pose;
  }
  return null;
}

function limitMotion(sprite) {
  if (sprite.sleeping) return;
  const clamp = (value, max) => Math.max(-max, Math.min(max, value));
  const x = clamp(sprite.vel.x, SETTINGS.maxHorizontalSpeed);
  const y = clamp(sprite.vel.y, SETTINGS.maxFallSpeed);
  const spin = clamp(sprite.rotationSpeed, SETTINGS.maxAngularSpeed);
  if (sprite.vel.x !== x) sprite.vel.x = x;
  if (sprite.vel.y !== y) sprite.vel.y = y;
  if (sprite.rotationSpeed !== spin) sprite.rotationSpeed = spin;
}

function markLandings(world, sprites) {
  for (let contact = world.getContactList(); contact; contact = contact.getNext()) {
    if (!contact.isTouching() || contact.getFixtureA().isSensor() || contact.getFixtureB().isSensor()) continue;
    const a = contact.getFixtureA().getBody().sprite;
    const b = contact.getFixtureB().getBody().sprite;
    if (a?.isFloor || a?.hasLanded || a?.sleeping) {
      if (b?.artwork) b.hasLanded = true;
    }
    if (b?.isFloor || b?.hasLanded || b?.sleeping) {
      if (a?.artwork) a.hasLanded = true;
    }
  }
  for (const sprite of sprites) {
    if (sprite.sleeping) sprite.hasLanded = true;
    if (sprite.hasLanded && sprite.isSuperFast) sprite.isSuperFast = false;
  }
}

function createStudy(p) {
  let assets = [], sprites = [], walls = [], settledLayer;
  let fire, fireLayer, reverseFire = null;
  let trainAsset, trainSource, journey = createJourneyState(), blockedTime = 0;
  let otherArtwork = [], messageArtwork = [], otherReveal = createOtherReveal();
  let sceneDirty = true;
  let ready = false, paused = false, physicsClock = 0, spawnClock = 0;
  let cacheSignature = '';
  const ui = Object.fromEntries(['pause', 'reset', 'save', 'status', 'train', 'train-image', 'scene-track',
    'controls', 'menu-toggle', 'controls-panel',
    'other-side', 'other-fire', 'other-gradient', 'other-message',
    ...SETTINGS.otherSide.lines.map(line => line.id), ...SETTINGS.otherSide.artwork.map(item => item.id)]
    .map(id => [id, document.getElementById(id)]));
  const random = (min, max) => p.random(min, max);

  p.preload = function preload() {
    assets = SETTINGS.assets.map(asset => {
      const source = window.location.protocol === 'file:' ? window.ART_ASSET_DATA?.[asset.file] || asset.file : asset.file;
      return { ...asset, image: p.loadImage(source) };
    });
    const file = SETTINGS.train.file;
    trainSource = window.location.protocol === 'file:' ? window.ART_ASSET_DATA?.[file] || file : file;
    trainAsset = { file, image: p.loadImage(trainSource) };
    otherArtwork = SETTINGS.otherSide.artwork.map(item => {
      const source = window.location.protocol === 'file:' ? window.ART_ASSET_DATA?.[item.file] || item.file : item.file;
      return { ...item, source, image: p.loadImage(source) };
    });
    messageArtwork = SETTINGS.otherSide.lines.map(item => {
      const source = window.location.protocol === 'file:' ? window.ART_ASSET_DATA?.[item.file] || item.file : item.file;
      return { ...item, source, image: p.loadImage(source) };
    });
  };

  function prepareAsset(asset) {
    asset.image.loadPixels();
    asset.bounds = measureArtwork(asset.image.pixels, asset.image.width, asset.image.height).bounds;
    asset.width = asset.bounds.width * SETTINGS.objectScale;
    asset.height = asset.bounds.height * SETTINGS.objectScale;
  }

  function smoothRendering(target) {
    target.drawingContext.imageSmoothingEnabled = true;
    target.drawingContext.imageSmoothingQuality = 'high';
  }

  function createSettledLayer() {
    const layer = p.createGraphics(p.width, p.height);
    layer.pixelDensity(SETTINGS.renderDensity);
    layer.angleMode(p.DEGREES);
    smoothRendering(layer);
    return layer;
  }

  function rebuildFireLayer(previous = null) {
    fireLayer?.remove();
    fire = createFireGrid(p.width, p.height, SETTINGS.fire, Math.random, previous);
    fireLayer = p.createGraphics(fire.columns, fire.rows);
    fireLayer.pixelDensity(1);
    fireLayer.drawingContext.fillStyle = SETTINGS.fire.color;
    for (let index = 0; index < fire.cells.length; index++) {
      if (fire.cells[index] === FIRE_BURNED) paintFireCell(index);
    }
  }

  function paintFireCell(index) {
    fireLayer.drawingContext.fillRect(index % fire.columns, Math.floor(index / fire.columns), 1, 1);
  }

  function updateFire(elapsed) {
    if (fire.complete) return;
    fire.age += elapsed;
    if (fire.age <= SETTINGS.fire.ignitionDelay) return;
    fire.clock += Math.min(elapsed, fire.age - SETTINGS.fire.ignitionDelay);
    const interval = 1000 / SETTINGS.fire.stepsPerSecond;
    while (fire.clock + 1e-8 >= interval && !fire.complete) {
      fire.clock -= interval;
      if (!fire.started) {
        igniteFire(fire).forEach(paintFireCell);
      } else {
        stepFire(fire).forEach(paintFireCell);
      }
    }
  }

  function prepareReverseFire() {
    reverseFire = createReverseFire(fire);
    const canvas = ui['other-fire'];
    canvas.width = reverseFire.columns; canvas.height = reverseFire.rows;
    const context = canvas.getContext('2d');
    context.fillStyle = SETTINGS.fire.color;
    for (const batch of reverseFire.history) for (const index of batch) {
      context.fillRect(index % reverseFire.columns, Math.floor(index / reverseFire.columns), 1, 1);
    }
  }

  function updateReverseFire(elapsed) {
    if (!reverseFire || reverseFire.complete) return;
    reverseFire.clock += elapsed;
    const interval = 1000 / (SETTINGS.fire.stepsPerSecond * SETTINGS.fire.reverseSpeedMultiplier);
    const context = ui['other-fire'].getContext('2d');
    while (reverseFire.clock + 1e-8 >= interval && !reverseFire.complete) {
      reverseFire.clock -= interval;
      for (const index of stepReverseFire(reverseFire)) {
        context.clearRect(index % reverseFire.columns, Math.floor(index / reverseFire.columns), 1, 1);
      }
    }
  }

  function renderFire() {
    p.imageMode(p.CORNER);
    p.drawingContext.save();
    p.drawingContext.imageSmoothingEnabled = false;
    p.image(fireLayer, 0, 0, p.width, p.height);
    p.drawingContext.restore();
  }

  function buildWalls() {
    walls.forEach(wall => wall.delete());
    walls = [
      new p.Sprite(p.width / 2, p.height + 50, p.width + 200, 100, 'static'),
      new p.Sprite(-50, p.height / 2 - 400, 100, p.height + 1200, 'static'),
      new p.Sprite(p.width + 50, p.height / 2 - 400, 100, p.height + 1200, 'static')
    ];
    walls[0].isFloor = true;
    for (const wall of walls) { wall.visible = false; wall.bounciness = 0; wall.friction = SETTINGS.friction; }
  }

  function paintPNG(target, sprite) {
    const asset = sprite.artwork, bounds = asset.bounds;
    target.imageMode(p.CORNER);
    target.image(asset.image, -asset.width / 2, -asset.height / 2, asset.width, asset.height,
      bounds.x, bounds.y, bounds.width, bounds.height);
  }

  function spawnAsset(asset, pose) {
    const sprite = new p.Sprite(pose.x, pose.y, asset.width, asset.height, 'dynamic');
    sprite.artwork = asset;
    sprite.hasLanded = false;
    sprite.rotation = pose.rotation;
    sprite.bounciness = SETTINGS.bounce;
    sprite.friction = SETTINGS.friction;
    sprite.drag = SETTINGS.drag;
    sprite.rotationDrag = SETTINGS.drag;
    sprite.allowSleeping = true;
    sprite.isSuperFast = true;
    sprite.pixelPerfect = false;
    sprite.vel.x = random(-SETTINGS.horizontalSpeed, SETTINGS.horizontalSpeed);
    sprite.vel.y = random(0.5, 2);
    sprite.rotationSpeed = random(-SETTINGS.angularSpeed, SETTINGS.angularSpeed);

    sprite.draw = () => paintPNG(p, sprite);
    sprites.push(sprite);
  }

  function spawnObject() {
    if (sprites.filter(sprite => !sprite.hasLanded && !sprite.sleeping).length >= SETTINGS.maxFalling) return false;
    const entry = entryProfile(sprites, p.width, p.height, SETTINGS.entryCellSize, SETTINGS.minVisibleEntry);
    const smallest = Math.min(...assets.map(asset => Math.min(asset.width, asset.height)));
    if (!hasEntrySpace(entry, smallest)) return false;
    let choices = assets.slice();
    while (choices.length) {
      const asset = chooseAsset(choices, p.width, () => random(0, 1), p.height);
      if (!asset) return false;
      choices = choices.filter(candidate => candidate !== asset);
      const pose = findSpawnPosition(asset, sprites, p.width, p.height, random, entry);
      if (pose) { spawnAsset(asset, pose); return true; }
    }
    return false;
  }

  function renderObjects() {
    const sleeping = sprites.filter(sprite => sprite.sleeping);
    const signature = sleeping.map(sprite => `${sprite.idNum}:${sprite.x}:${sprite.y}:${sprite.rotation}`).join('|');
    if (signature !== cacheSignature) {
      settledLayer.clear();
      for (const sprite of sleeping) {
        settledLayer.push();
        settledLayer.translate(sprite.x, sprite.y);
        settledLayer.rotate(sprite.rotation);
        paintPNG(settledLayer, sprite);
        settledLayer.pop();
      }
      cacheSignature = signature;
    }
    p.imageMode(p.CORNER);
    p.image(settledLayer, 0, 0);
    for (const sprite of sprites) if (!sprite.sleeping) sprite.draw();
  }

  function renderOtherSide() {
    const layout = sceneLayout(p.width, p.height), options = SETTINGS.otherSide;
    const pose = otherRevealPose(otherReveal);
    ui['other-gradient'].style.opacity = String(pose.gradient);
    for (const item of otherArtwork) {
      const element = ui[item.id];
      const artwork = otherArtworkPose(item, item.image.width / item.image.height, p.width, p.height, otherReveal.artworkTime);
      element.style.left = `${artwork.x}px`;
      element.style.top = `${artwork.y}px`;
      element.style.width = `${artwork.width}px`;
      element.style.height = `${artwork.height}px`;
      element.style.transform = `translate3d(0, ${artwork.offsetY}px, 0)`;
    }
    for (let index = 0; index < options.lines.length; index++) {
      const line = options.lines[index], element = ui[line.id], entrance = pose.lines[index];
      element.style.left = `${layout.x + line.x * layout.scale}px`;
      element.style.top = `${layout.y + line.y * layout.scale}px`;
      element.style.width = `${line.width * layout.scale}px`;
      element.style.height = `${line.height * layout.scale}px`;
      element.style.opacity = String(entrance.opacity);
      element.style.transform = `translate3d(${entrance.offset * layout.scale}px, 0, 0)`;
    }
    ui['other-message'].setAttribute('aria-hidden', String(pose.lines[0].opacity === 0));
  }

  function renderJourney() {
    const pose = journeyPose(journey, p.width, p.height, trainAsset.image.width / trainAsset.image.height);
    ui['scene-track'].style.transform = `translate3d(${-pose.cameraX}px, 0, 0)`;
    ui.train.style.width = `${pose.trainWidth}px`;
    ui.train.style.height = `${pose.trainHeight}px`;
    ui.train.style.bottom = `${pose.bottom}px`;
    ui.train.style.transform = `translate3d(${pose.trainX}px, 0, 0)`;
    ui.train.hidden = !pose.visible;
    ui.train.disabled = paused || journey.phase !== 'boarding';
    ui.train.setAttribute('aria-label', journey.phase === 'boarding' ? 'Take the train to the other side' : 'Illustrated train');
    ui.train.title = journey.phase === 'boarding' ? 'Take the train' : '';
    ui['other-side'].setAttribute('aria-hidden', String(journey.phase !== 'other'));
    renderOtherSide();
  }

  function updateButtons() {
    ui.pause.textContent = paused ? 'Resume' : 'Pause';
    ui.pause.setAttribute('aria-pressed', String(paused));
  }

  function setControlsOpen(open, returnFocus = false) {
    ui['controls-panel'].hidden = !open;
    ui['menu-toggle'].setAttribute('aria-expanded', String(open));
    if (returnFocus) ui['menu-toggle'].focus();
  }

  async function saveCurrentFrame() {
    if (!ready) return;
    setControlsOpen(false);
    ui.save.disabled = true;
    try {
      const canvas = document.createElement('canvas'), density = SETTINGS.renderDensity;
      canvas.width = Math.round(p.width * density); canvas.height = Math.round(p.height * density);
      const context = canvas.getContext('2d'); context.setTransform(density, 0, 0, density, 0, 0);
      drawSnapshot(context, { width: p.width, height: p.height, journey, reveal: otherReveal,
        destruction: p.canvas, reverseLayer: ui['other-fire'], trainImage: trainAsset.image, otherImages: otherArtwork,
        messageImages: messageArtwork.map(item => ({ ...item, image: ui[item.id] })) });
      const phase = journey.phase;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('PNG encoding failed.');
      const url = window.URL.createObjectURL(blob), link = document.createElement('a');
      link.href = url;
      link.download = `the-other-side-${phase}-${new Date().toISOString().replace(/[:.]/g, '-')}.png`;
      link.click();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (error) {
      ui.status.textContent = `Could not save PNG: ${error.message}`; ui.status.hidden = false;
    } finally {
      ui.save.disabled = false;
    }
  }

  function restart() {
    sprites.forEach(sprite => sprite.delete());
    sprites = []; paused = false; physicsClock = 0; spawnClock = 0;
    journey = createJourneyState(); blockedTime = 0; sceneDirty = true;
    otherReveal = createOtherReveal();
    reverseFire = null;
    const destination = ui['other-fire'];
    destination.getContext('2d').clearRect(0, 0, destination.width, destination.height);
    settledLayer.clear(); cacheSignature = '';
    rebuildFireLayer();
    setControlsOpen(false);
    updateButtons();
    renderJourney();
  }

  function bindControls() {
    ui.pause.addEventListener('click', () => {
      paused = !paused; physicsClock = 0;
      updateButtons(); renderJourney();
    });
    ui.reset.addEventListener('click', restart);
    ui.save.addEventListener('click', saveCurrentFrame);
    ui['menu-toggle'].addEventListener('click', () => setControlsOpen(ui['controls-panel'].hidden));
    ui.train.addEventListener('click', () => {
      if (!paused && takeTrain(journey)) { setControlsOpen(false); renderJourney(); }
    });
    document.addEventListener('visibilitychange', () => {
      physicsClock = 0; spawnClock = 0;
    });
    document.addEventListener('pointerdown', event => {
      if (!ui.controls.contains(event.target)) setControlsOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.code === 'Escape' && !ui['controls-panel'].hidden) {
        event.preventDefault(); setControlsOpen(false, true); return;
      }
      if (event.target.closest('button')) return;
      if (event.code === 'Space') { event.preventDefault(); ui.pause.click(); }
      if (event.code === 'KeyR') ui.reset.click();
    });
    for (const button of [ui.pause, ui.reset, ui.save, ui['menu-toggle']]) button.disabled = false;
  }

  p.setup = function setup() {
    p.pixelDensity(SETTINGS.renderDensity);
    const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
    canvas.parent('artwork');
    canvas.attribute('aria-label', 'PNG illustrations falling, rotating and accumulating');
    p.angleMode(p.DEGREES);
    smoothRendering(p);
    p.world.autoStep = false;
    p.allSprites.autoDraw = false;
    p.allSprites.autoUpdate = false;
    p.allSprites.autoCull = false;
    const loadErrors = [...assets, trainAsset, ...otherArtwork, ...messageArtwork]
      .filter(asset => !asset.image || asset.image.width <= 1).map(asset => asset.file);
    if (loadErrors.length) {
      ui.status.textContent = `Could not load: ${loadErrors.join(', ')}. See README.md.`;
      ui.status.hidden = false;
      p.noLoop(); return;
    }
    assets.forEach(prepareAsset);
    applySpawnWeights(assets, SETTINGS.sizeBias);
    ui['train-image'].src = trainSource;
    ui['other-side'].style.backgroundColor = SETTINGS.train.otherBackground;
    for (const item of otherArtwork) ui[item.id].src = item.source;
    ui['other-gradient'].style.backgroundImage = `linear-gradient(to bottom, ${SETTINGS.otherSide.gradientStops
      .map(([row, color]) => `${color} ${row / (SETTINGS.otherSide.referenceHeight - 1) * 100}%`).join(', ')})`;
    for (const item of messageArtwork) { ui[item.id].src = item.source; ui[item.id].alt = item.text; }
    p.world.updateRate = 1000 / SETTINGS.physicsStep;
    p.world.gravity.y = Math.round(1000 / p.world.meterSize * SETTINGS.gravityMultiplier);
    p.world.allowSleeping = true;
    settledLayer = createSettledLayer();
    buildWalls(); bindControls(); restart(); ready = true;
  };

  p.draw = function draw() {
    if (!ready) { p.background(SETTINGS.background); return; }
    if (!paused && !document.hidden) {
      const elapsed = Math.min(p.deltaTime, 50);

      if (journey.phase === 'other') {
        const fireWasComplete = reverseFire?.complete === true;
        updateReverseFire(elapsed);
        advanceOtherReveal(otherReveal, elapsed, fireWasComplete);
      }
      if (journey.phase === 'destruction') {
        sceneDirty = true;
        updateFire(elapsed);
        physicsClock += elapsed;
        while (physicsClock + 1e-8 >= SETTINGS.physicsStep) {
          sprites.forEach(limitMotion);
          p.world.physicsUpdate(SETTINGS.physicsStep / 1000, 8, 5);
          markLandings(p.world, sprites);
          physicsClock -= SETTINGS.physicsStep;
        }
        spawnClock += elapsed;
        const interval = 1000 / SETTINGS.spawnRate;
        while (spawnClock + 1e-8 >= interval) {
          spawnClock -= interval;
          blockedTime = spawnObject() ? 0 : blockedTime + interval;
        }
      }
      advanceJourney(journey, elapsed, destructionFinished(sprites, blockedTime, fire.complete));
      if (journey.phase !== 'destruction' && !reverseFire) prepareReverseFire();
    }
    if (sceneDirty) {
      p.background(SETTINGS.background);
      renderFire(); renderObjects();
      sceneDirty = false;
    }
    renderJourney();
  };

  p.windowResized = function windowResized() {
    if (!ready) return;
    const oldWidth = p.width, oldHeight = p.height;
    p.resizeCanvas(window.innerWidth, window.innerHeight);
    sceneDirty = true; blockedTime = 0; journey.quietTime = 0;
    smoothRendering(p);
    rebuildFireLayer(fire);
    settledLayer.remove(); settledLayer = createSettledLayer(); cacheSignature = '!';
    buildWalls();
    for (const sprite of sprites) {
      sprite.x = Math.max(20, Math.min(p.width - 20, sprite.x / oldWidth * p.width));
      sprite.y += p.height - oldHeight;
      sprite.sleeping = false;
    }
    physicsClock = 0;
    renderJourney();
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SETTINGS };
} else {
  new p5(createStudy);
}
