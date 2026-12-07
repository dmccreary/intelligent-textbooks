// Levels of Interactivity in Intelligent Textbooks MicroSim
// CANVAS_HEIGHT: 627
// Dan McCreary
// May 16th, 2025
// Adds a progress bar (one segment per level the learner has explored) and a
// pair of confetti cannons that fire when all six levels have been explored.
// Canvas dimensions

let canvasWidth = 500;
let drawHeight = 500;            // pyramid + info box area
let progressAreaHeight = 90;     // extra room below for the progress bar
let canvasHeight = drawHeight + progressAreaHeight;
let margin = 25;
let defaultTextSize = 16;

// Global variables for width and height
let containerWidth = 700; // recalculated by container upon resize
let containerHeight = canvasHeight; // fixed height on page

//
let pyramidWidth = containerWidth - margin * 2;
let infoboxHeight = 120;

let pyramidHeight = drawHeight - margin * 2 - infoboxHeight;

// Interactivity levels data
let levels = [
  {
    name: "Static Content Level",
    color: "red", // Blue
    textColor: "white",
    sublevels: ["Text Block", "Enhanced Text"],
    description: "This is the most basic level of content. It includes plain text paragraphs and text with basic formatting like bold, italic, and headers. Most traditional textbooks operate primarily at this level."
  },
  {
    name: "Structured Content Level",
    color: "orange", // Green
    textColor: "white",
    sublevels: ["List Structure", "Definition Structure", "Tabular Structure"],
    description: "At this level, content is organized into meaningful structures such as bulleted lists, term-description pairs, and tables. These structures help organize information and make relationships clearer for learners."
  },
  {
    name: "Visual Representation Level",
    color: "#f1c40f", // Yellow
    textColor: "black",
    sublevels: ["Static Visualization", "Toggle Visualization", "Process Visualization"],
    description: "This level introduces visual elements to represent data and concepts. It includes static charts and diagrams, visualizations with toggleable views, and process workflows with connecting elements."
  },
  {
    name: "Basic Interaction Level",
    color: "green", // Orange
    textColor: "white",
    sublevels: ["Animated Visualization", "Interactive Infographic", "User-Controlled Animation"],
    description: "This level introduces movement and user control. Elements include visualizations with predetermined animations, clickable areas that reveal information, and animations with simple controls like play/pause."
  },
  {
    name: "Simulation Level",
    color: "blue", // Red
    textColor: "white",
    sublevels: ["Basic MicroSim", "Standard MicroSim", "Data-Enhanced MicroSim"],
    description: "At this level learners can interact with dynamic models that represent real-world concepts. These range from simple simulations with limited controls to more complex models that track user interaction data."
  },
  {
    name: "Advanced Simulation",
    color: "#9b59b6", // Purple
    textColor: "white",
    sublevels: ["Adaptive MicroSim", "Personalized MicroSim", "Immersive Simulation"],
    description: "The most sophisticated level includes simulations that adapt to user behavior, personalized experiences based on knowledge level, and immersive 3D environments with complex interactions."
  }
];

let hoveredLevel = -1; // -1 means no level hovered

// Concept progress tracking
let explored = new Array(levels.length).fill(false); // has the learner explored level i?
let segFill = new Array(levels.length).fill(0);      // animated 0..1 fill of each segment
let hoverStart = 0;      // millis() when the current hover began
const DWELL_MS = 700;    // hover this long (or click/tap) to count a level as explored
let celebrated = false;  // true once the confetti has fired
let resetButton;

// Confetti cannons
let confetti = [];
let cannonRecoil = [0, 0]; // [left, right]
const CONFETTI_EXTRA = ['#FF69B4', '#00bcd4'];

function setup() {
  // Create a canvas to match the parent container's size
  updateCanvasSize();
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  // Reset button (built-in p5 control) below the canvas
  resetButton = createButton('Reset progress');
  resetButton.parent(document.querySelector('main'));
  resetButton.style('margin', '6px 10px');
  resetButton.mousePressed(resetProgress);
  
  describe('An interactive infographic showing the six levels of interactivity in intelligent textbooks arranged in a pyramid with the most advanced levels at the top. Hover over each level to see more details.');
}

function draw() {
  updateCanvasSize();
  // Draw area
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, canvasWidth, canvasHeight);
  
  // Title
  fill('black');
  noStroke();
  textSize(min(24, containerWidth * 0.05));
  textAlign(CENTER, TOP);
  text("Levels of Interactivity in Intelligent Textbooks", canvasWidth/2, margin/2);
  
  // Draw the pyramid of levels
  drawLevelsPyramid();
  
  // Draw the details of the hovered level
  drawLevelDetails();
  
  // Draw instructions
  if (hoveredLevel === -1) {
    fill('#555555');
    textSize(min(16, containerWidth * 0.035));
    textAlign(CENTER, CENTER);
    text("Hover over or tap each level to explore it", canvasWidth/2, drawHeight/2 + 140);
  }

  // Count a level as explored once the learner has dwelled on it long enough
  if (hoveredLevel !== -1 && !explored[hoveredLevel] && millis() - hoverStart >= DWELL_MS) {
    markExplored(hoveredLevel);
  }

  drawProgressBar();
  updateAndDrawConfetti();
}

// ---------------------------------------------------------------------------
// Concept progress bar
// ---------------------------------------------------------------------------

function cannonSize() {
  return containerWidth < 400 ? 30 : 40;
}

function progressBarY() {
  return canvasHeight - 36;
}

function drawProgressBar() {
  const L = cannonSize();
  const sideMargin = L * 1.8;          // leave room for the cannons on both sides
  const barX = sideMargin;
  const barW = canvasWidth - sideMargin * 2;
  const barH = 18;
  const barY = progressBarY();
  const n = levels.length;
  const segW = barW / n;
  const count = explored.filter(Boolean).length;
  const done = count === n;
  const r = barH / 2;

  // Label above the bar
  textSize(constrain(containerWidth * 0.028, 12, 15));
  fill(done ? '#1a7f37' : 'black');
  noStroke();
  textAlign(CENTER, BOTTOM);
  text(done ? `All ${n} levels explored - well done!`
            : `Levels explored: ${count} of ${n}`,
       canvasWidth / 2, barY - 5);

  // Track
  noStroke();
  fill(225);
  rect(barX, barY, barW, barH, r);

  // One segment per level (Level 1 at left), filled with that level's color
  for (let i = 0; i < n; i++) {
    const target = explored[i] ? 1 : 0;
    segFill[i] = lerp(segFill[i], target, 0.15);
    if (abs(segFill[i] - target) < 0.005) segFill[i] = target;
    if (segFill[i] > 0) {
      const full = segFill[i] >= 1;
      fill(levels[i].color);
      noStroke();
      rect(barX + i * segW, barY, segW * segFill[i], barH,
           i === 0 ? r : 0,
           (i === n - 1 && full) ? r : 0,
           (i === n - 1 && full) ? r : 0,
           i === 0 ? r : 0);
    }
  }

  // Segment dividers
  stroke('white');
  strokeWeight(2);
  for (let i = 1; i < n; i++) {
    line(barX + i * segW, barY, barX + i * segW, barY + barH);
  }

  // Segment labels (L1..L6)
  textSize(11);
  textAlign(CENTER, CENTER);
  noStroke();
  for (let i = 0; i < n; i++) {
    fill(explored[i] ? levels[i].textColor : '#888');
    text('L' + (i + 1), barX + i * segW + segW / 2, barY + barH / 2 + 1);
  }

  // Outline
  noFill();
  stroke(done ? '#1a7f37' : '#999');
  strokeWeight(1.5);
  rect(barX, barY, barW, barH, r);
  noStroke();
}

function markExplored(i) {
  if (explored[i]) return;
  explored[i] = true;
  if (!celebrated && explored.every(Boolean)) {
    celebrated = true;
    fireConfetti();
  }
}

function resetProgress() {
  explored.fill(false);
  celebrated = false;
  confetti = [];
  cannonRecoil = [0, 0];
  hoverStart = millis();
}

// ---------------------------------------------------------------------------
// Confetti cannons
// ---------------------------------------------------------------------------

// Position and aim of each cannon: 0 = left, 1 = right. Both aim up and inward.
function cannonPose(side) {
  const L = cannonSize();
  const y = progressBarY() + 9; // vertically centered on the progress bar
  return side === 0
    ? { x: L * 0.9,                y: y, angle: radians(-60) }
    : { x: canvasWidth - L * 0.9,  y: y, angle: radians(-120) };
}

function drawCannon(side, armed) {
  const L = cannonSize();
  const c = cannonPose(side);
  const recoil = cannonRecoil[side] * L * 0.25;

  push();
  translate(c.x, c.y);
  rotate(c.angle);
  translate(-recoil, 0);
  noStroke();
  // barrel (flares toward the mouth)
  fill(armed ? '#444' : '#aaa');
  quad(-L * 0.3, -L * 0.28, L * 0.7, -L * 0.4, L * 0.7, L * 0.4, -L * 0.3, L * 0.28);
  // muzzle ring
  fill(armed ? 'gold' : '#ccc');
  rect(L * 0.62, -L * 0.45, L * 0.14, L * 0.9, 3);
  pop();

  // wheel
  push();
  translate(c.x, c.y);
  noStroke();
  fill(armed ? '#8B5A2B' : '#bbb');
  circle(0, L * 0.1, L * 0.7);
  fill(armed ? '#d9a066' : '#ddd');
  circle(0, L * 0.1, L * 0.25);
  pop();
}

function fireConfetti() {
  const palette = levels.map(l => l.color).concat(CONFETTI_EXTRA);
  const L = cannonSize();
  for (let side = 0; side < 2; side++) {
    const c = cannonPose(side);
    cannonRecoil[side] = 1;
    const mouthX = c.x + cos(c.angle) * L * 0.75;
    const mouthY = c.y + sin(c.angle) * L * 0.75;
    for (let n = 0; n < 100; n++) {
      const a = c.angle + radians(random(-24, 24));
      const speed = random(8, 20);
      confetti.push({
        x: mouthX, y: mouthY,
        vx: cos(a) * speed, vy: sin(a) * speed,
        w: random(6, 11), h: random(4, 7),
        rot: random(TWO_PI), vrot: random(-0.3, 0.3),
        flip: random(TWO_PI), vflip: random(0.1, 0.35),
        color: random(palette),
        delay: floor(random(0, 12)) // frames; staggers the burst
      });
    }
  }
}

function updateAndDrawConfetti() {
  const dt = constrain(deltaTime / 16.667, 0.5, 2); // normalize to 60 fps

  // Cannons: armed (colored) once every level has been explored
  const armed = explored.every(Boolean);
  for (let side = 0; side < 2; side++) {
    cannonRecoil[side] = max(0, cannonRecoil[side] - 0.06 * dt);
    drawCannon(side, armed);
  }

  rectMode(CENTER);
  noStroke();
  for (let i = confetti.length - 1; i >= 0; i--) {
    const p = confetti[i];
    if (p.delay > 0) { p.delay -= dt; continue; }

    p.vy += 0.28 * dt;              // gravity
    p.vx *= pow(0.99, dt);          // air drag
    p.vy *= pow(0.99, dt);
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    p.flip += p.vflip * dt;

    if (p.y > canvasHeight + 20) {
      confetti.splice(i, 1);
      continue;
    }

    push();
    translate(p.x, p.y);
    rotate(p.rot);
    fill(p.color);
    rect(0, 0, p.w * abs(cos(p.flip)) + 1, p.h); // width squashes to mimic fluttering
    pop();
  }
  rectMode(CORNER);
}

function drawLevelsPyramid() {
  // Calculate dimensions based on container width

  const levelHeight = pyramidHeight / levels.length;
  
  // Draw from top to bottom (highest level to lowest)
  for (let i = 0; i < levels.length; i++) {
    // Top level (i=0) is narrowest, bottom level (i=levels.length-1) is widest
    const levelIdx = levels.length - 1 - i; // This makes level 5 (Advanced Simulation) at the top
    const widthPercentage = 0.4 + (i * 0.12); // Increase width as we go down (0.4 to 1.0)
    const levelWidth = canvasWidth * widthPercentage - margin;
    let xOffset = (canvasWidth - levelWidth) / 2;
     
    // Calculate y-position (starting from top)
    let yPosition = margin * 2 + levelHeight * i;
    
    // Store position and dimensions for interaction
    levels[levelIdx].x = xOffset;
    levels[levelIdx].y = yPosition;
    levels[levelIdx].width = levelWidth;
    levels[levelIdx].height = levelHeight - 4; // Small gap between levels
    
    // Draw the current level with a thicker border
    stroke('black');
    fill(levels[levelIdx].color);
    if (levelIdx === hoveredLevel) {     
      strokeWeight(3);
    } else {
      strokeWeight(1);
    }
    rect(xOffset, yPosition, levelWidth, levelHeight - 4, 5);
    noStroke();
    
    // Draw level number
    fill(levels[levelIdx].textColor);
    textSize(16);
    textAlign(LEFT, CENTER);
    
    // short label at top
    if (i>0)
      levelText = 'Level '
    else levelText = 'L'
    text(levelText + `${levelIdx + 1}:`, xOffset + 6, yPosition + levelHeight / 2 - 10);
    
    // Draw level name
    textAlign(CENTER, CENTER);
    textSize(24);
    let levelName = levels[levelIdx].name;
    if (containerWidth < 500) {
      // Abbreviate for smaller screens
      levelName = levelName.replace(" Level", "").trim();
    }
    text(levelName, containerWidth/2+10, yPosition + levelHeight / 2 - 1);

  }
  
  // Add arrow showing increasing value
  fill('#333333');
  noStroke();
  textSize(min(16, containerWidth * 0.032));
  textAlign(RIGHT, CENTER);
  
  text('Increasing\nMedia\nRichness', containerWidth - canvasWidth*.1, 70);
  drawArrow(createVector(containerWidth - canvasWidth*.08, 240), createVector(-canvasWidth*.18, -180), 'black', 8);
}

// drawArrow(createVector(10, 10), createVector(60, 70), 'black', 5);
function drawArrow(from, to, myColor, weight) {
  push();
    stroke(myColor);
    strokeWeight(weight);
    fill(myColor);
    translate(from.x, from.y);
    line(0, 0, to.x, to.y);
    rotate(to.heading());
    let arrowSize = weight*2;
    translate(to.mag() - arrowSize, 0);
    triangle(0, weight, 0, -weight, arrowSize, 0);
  pop();
}

function drawLevelDetails() {
  if (hoveredLevel === -1) return;
  
  let level = levels[hoveredLevel];
  let detailsX = margin/2;
  let detailsY = drawHeight - infoboxHeight;
  let detailsWidth = containerWidth - margin;
  let detailsHeight = infoboxHeight - 5;
  
  // Draw details box
  fill('#f8f9fa');
  stroke('#dddddd');
  strokeWeight(1);
  rect(detailsX, detailsY, detailsWidth, detailsHeight, 5);
  
  // Draw level name with level number
  fill('#333333');
  noStroke();
  textSize(min(18, containerWidth * 0.038));
  textAlign(LEFT, TOP);
  text(`Level ${hoveredLevel + 1}: ${level.name}`, detailsX + 10, detailsY + 10);
  
  // Draw sublevels
  let sublevelsY = detailsY + 35;
  textSize(min(14, containerWidth * 0.028));
  text("Includes:", detailsX + 10, sublevelsY);
  
  // Calculate layout for sublevels based on available space
  const availableWidth = detailsWidth - 20;
  const sublevelWidth = min(200, availableWidth / 2);
  
  for (let i = 0; i < level.sublevels.length; i++) {
    // Draw in 1 row 
    let col = i;
   
    const bulletX = detailsX + 20 + col * sublevelWidth;
    const textX = bulletX + 10;
    const itemY = sublevelsY + 25;
    
    fill(level.color);
    noStroke();
    circle(bulletX, itemY, 6);
    
    fill('black');
    text(level.sublevels[i], textX, itemY-7);
  }
  
  // Draw description
  let descY = sublevelsY + 40;
  textSize(min(14, containerWidth * 0.028));
  text(level.description, detailsX + 10, descY, detailsWidth - 20, detailsHeight - (descY - detailsY) + 40);
}

function levelAt(px, py) {
  for (let i = 0; i < levels.length; i++) {
    const level = levels[i];
    if (px >= level.x && px <= level.x + level.width &&
        py >= level.y && py <= level.y + level.height) {
      return i;
    }
  }
  return -1;
}

function mouseMoved() {
  const prev = hoveredLevel;
  hoveredLevel = levelAt(mouseX, mouseY);
  if (hoveredLevel !== prev) {
    hoverStart = millis();
  }
}

function mousePressed() {
  const i = levelAt(mouseX, mouseY);
  if (i !== -1) {
    hoveredLevel = i;
    markExplored(i);
  }
}

function touchStarted() {
  const i = levelAt(mouseX, mouseY);
  if (i !== -1) {
    hoveredLevel = i;
    hoverStart = millis();
    markExplored(i);
    return false; // prevent default only when a level was tapped
  }
  // let taps elsewhere (e.g. the Reset button) behave normally
}

function windowResized() {
  // Update canvas size when the container resizes
  updateCanvasSize();
  resizeCanvas(containerWidth, containerHeight);
  redraw();
}

function updateCanvasSize() {
  // Get the exact dimensions of the container
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);  // Avoid fractional pixels
  canvasWidth = containerWidth;
}