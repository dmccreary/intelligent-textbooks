// Five Levels of Intelligent Textbooks Infographics (Updated)
// CANVAS_HEIGHT: 617
// Adds a red dashed rectangle around the top three layers with a label "Highly Regulated Textbooks".
// Adds a concept progress bar (one segment per level the learner has explored) and a
// pair of confetti cannons that fire when all five levels have been explored.
// Responsive design retained.

let containerWidth; // calculated by container
let containerHeight = 580; // fixed height on page
let canvasWidth = 500;

// Concept progress tracking
let explored = [false, false, false, false, false]; // has the learner explored level i?
let segFill = [0, 0, 0, 0, 0]; // animated 0..1 fill of each progress segment
let hoverStart = 0;     // millis() when the current hover began
const DWELL_MS = 700;   // hover this long (or click/tap) to count a level as explored
let celebrated = false; // true once the confetti has fired
let resetButton;

// Confetti cannons
let confetti = [];
let cannonRecoil = [0, 0]; // [left, right]
const CONFETTI_COLORS_EXTRA = ['#FF69B4', '#FF8C00'];

// Variables for the stair diagram
let layers = [];
let descriptions = [];
let currentHover = -1;
let m; // margins around the steps
let mt; // margin from the top
let sw; // next step width
let step_width; // total step width
let sh; // step height

function setup() {
    // Create a canvas to match the parent container's size
    updateCanvasSize();
    const canvas = createCanvas(containerWidth, containerHeight);
    const mainElement = document.querySelector('main');
    canvas.parent(mainElement);

    // Initialize the layout
    updateLayout();

    // Reset button (built-in p5 control) below the canvas
    resetButton = createButton('Reset progress');
    resetButton.parent(mainElement);
    resetButton.style('margin', '6px 10px');
    resetButton.mousePressed(resetProgress);

    // Define the descriptions
    descriptions = [
        "Level 1: Static Textbooks are traditional printed or digital formats with no interactive elements. They are composed purely of text and static images, with fixed content that doesn't adapt to the learner. Over 90% of textbooks used by college students today remain at Level 1. They're suitable for simple content delivery where interaction isn't necessary.",
        "Level 2: Interactive Content Textbooks incorporate digital elements that engage readers beyond passive consumption. Features include keyword search, hyperlinks, embedded videos, simple quizzes, AI-generated MicroSims, detailed glossary, social sharing compatibility, and usage analytics. These textbooks are cost-effective enhancements that improve engagement with multimedia elements.",
        "Level 3: Adaptive Textbooks dynamically adjust content based on user input, performance, and behavior. They use personalized learning pathways through deterministic rules, concept graph traversal algorithms, content selection based on assessment performance, and continuous recording of concept mastery. Implementation requires data management systems, graph algorithms, and raises privacy considerations.",
        "Level 4: Textbooks with Chatbots integrate intelligent conversational interfaces providing real-time assistance. They use Large Language Models (LLMs) as tutoring assistants, employ GraphRAG architecture combining multiple AI technologies, and provide real-time feedback on student questions. These systems can balance between powerful LLMs and cost-effective smaller models for privacy and efficiency.",
        "Level 5: Autonomous AI Textbooks represent the future of educational content where AI-driven systems fully understand individual learner needs and autonomously generate personalized learning experiences. They feature deep understanding of student knowledge, real-time generation of customized lessons, complete adaptability to learning styles, and human-like tutoring capabilities. This level remains aspirational, requiring advanced hardware and more reliable LLMs."
    ];
}

function updateLayout() {
    // Calculate responsive dimensions based on container width
    m = max(10, containerWidth * 0.03); // margins around the steps
    mt = 60; // margin from the top is fixed

    // Adjust step sizes based on container width
    if (containerWidth < 400) {
        sw = 30; // next step width for small screens
        step_width = 70; // total step width for small screens
        sh = 50; // step height for small screens
    } else if (containerWidth < 600) {
        sw = 40; // next step width for medium screens
        step_width = 90; // total step width for medium screens
        sh = 55; // step height for medium screens
    } else {
        sw = 60; // next step width for large screens
        step_width = 120; // total step width for large screens
        sh = 60; // step height for large screens
    }

    // Define the layers and labels
    layers = [
        {x: m,      y: sh*4+mt, w: canvasWidth - sw,   h: sh, level: "Level 1 - Static Textbooks", color: "red",    tcolor: "white" },
        {x: sw+m,   y: sh*3+mt, w: canvasWidth - sw*2, h: sh, level: "Level 2 - Interactive Content", color: "#4682B4", tcolor: "white" },
        {x: sw*2+m, y: sh*2+mt, w: canvasWidth - sw*3, h: sh, level: "Level 3 - Adaptive Textbooks", color: "#20B2AA", tcolor: "white" },
        {x: sw*3+m, y: sh*1+mt, w: canvasWidth - sw*4, h: sh, level: "L4 - Chatbot Integration",    color: "#9370DB", tcolor: "white" },
        {x: sw*4+m, y: mt,      w: canvasWidth - sw*5, h: sh, level: "L5 - Autonomous AI",         color: "gold",    tcolor: "black" }
    ];

    // Shorten labels for very small screens
    if (containerWidth < 500) {
        layers[0].level = "L1 - Static";
        layers[1].level = "L2 - Interactive";
        layers[2].level = "L3 - Adaptive";
        layers[3].level = "L4 - Chatbots";
        layers[4].level = "L5 - AI";
    }
}

function draw() {
    background('aliceblue');

    // Title
    const titleSize = constrain(containerWidth * 0.035, 16, 22);
    textSize(titleSize);
    textAlign(CENTER, TOP);
    fill(0);
    noStroke();
    text("The Five Levels of Intelligent Textbooks", width / 2, 10);

    // Step text size
    const stepTextSize = constrain(containerWidth * 0.03, 12, 24);
    textSize(stepTextSize);
    textAlign(CENTER, CENTER);

    // Draw layers
    for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        fill(l.color);

        if (i === currentHover) {
            stroke('blue');
            strokeWeight(4);
        } else {
            noStroke();
        }

        rect(l.x, l.y, l.w, l.h - 2);
        fill(l.tcolor);
        noStroke();
        text(l.level, l.x + l.w / 2, l.y + l.h / 2);
    }

    // --- New Feature: Red dashed rectangle around top three layers ---
    const left   = layers[2].x;
    const topR   = layers[4].y;
    const right  = layers[2].x + layers[2].w;
    const bottom = layers[2].y + layers[2].h - 2;
    const rectW  = right - left;
    const rectH  = bottom - topR;

    push();
    noFill();
    stroke('red');
    strokeWeight(2);
    drawingContext.setLineDash([8, 5]); // Dash pattern
    rect(left - 4, topR - 4, rectW + 8, rectH + 8);
    drawingContext.setLineDash([]); // Reset dash
    pop();

    // Label for the new rectangle
    const labelSize = constrain(containerWidth * 0.025, 12, 18);
    textSize(labelSize);
    fill('red');
    noStroke();
    textAlign(CENTER, BOTTOM);
    text("Highly Regulated Textbooks", left + rectW / 2, topR - 6);

    // Description area position
    const descriptionY = sh * 5 + mt + 10;

    // Display description text
    if (currentHover !== -1) {
        const descTextSize = constrain(containerWidth * 0.025, 11, 16);
        textSize(descTextSize);
        fill(0);
        textAlign(LEFT, TOP);
        noStroke();

        const descWidth = containerWidth - 40;
        text(descriptions[currentHover], 20, descriptionY, descWidth, 200);
    } else {
        const defaultTextSize = constrain(containerWidth * 0.03, 14, 18);
        textSize(defaultTextSize);
        fill(0);
        textAlign(CENTER, CENTER);
        text("Hover over or tap each level to explore it", width / 2, descriptionY + 30);
    }

    // Count a level as explored once the learner has dwelled on it long enough
    if (currentHover !== -1 && !explored[currentHover] && millis() - hoverStart >= DWELL_MS) {
        markExplored(currentHover);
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

function drawProgressBar() {
    const L = cannonSize();
    const sideMargin = L * 1.8;       // leave room for the cannons on both sides
    const barX = sideMargin;
    const barW = width - sideMargin * 2;
    const barH = 18;
    const barY = height - 36;
    const segW = barW / layers.length;
    const count = explored.filter(Boolean).length;
    const done = count === layers.length;

    // Label above the bar
    textSize(constrain(containerWidth * 0.025, 12, 15));
    fill(done ? '#1a7f37' : 0);
    noStroke();
    textAlign(CENTER, BOTTOM);
    text(done ? "All 5 concepts explored - well done!"
              : "Concepts explored: " + count + " of " + layers.length,
         width / 2, barY - 5);

    // Track
    noStroke();
    fill(225);
    rect(barX, barY, barW, barH, barH / 2);

    // One segment per level, filled with that level's color (animated)
    const r = barH / 2;
    for (let i = 0; i < layers.length; i++) {
        segFill[i] = lerp(segFill[i], explored[i] ? 1 : 0, 0.15);
        if (abs(segFill[i] - (explored[i] ? 1 : 0)) < 0.005) segFill[i] = explored[i] ? 1 : 0;
        if (segFill[i] > 0) {
            const full = segFill[i] >= 1;
            fill(layers[i].color);
            noStroke();
            rect(barX + i * segW, barY, segW * segFill[i], barH,
                 i === 0 ? r : 0,
                 (i === layers.length - 1 && full) ? r : 0,
                 (i === layers.length - 1 && full) ? r : 0,
                 i === 0 ? r : 0);
        }
    }

    // Segment dividers
    stroke('white');
    strokeWeight(2);
    for (let i = 1; i < layers.length; i++) {
        line(barX + i * segW, barY, barX + i * segW, barY + barH);
    }

    // Segment labels (L1..L5)
    textSize(11);
    textAlign(CENTER, CENTER);
    noStroke();
    for (let i = 0; i < layers.length; i++) {
        fill(explored[i] ? layers[i].tcolor : '#888');
        text("L" + (i + 1), barX + i * segW + segW / 2, barY + barH / 2 + 1);
    }

    // Outline
    noFill();
    stroke(done ? '#1a7f37' : '#999');
    strokeWeight(1.5);
    rect(barX, barY, barW, barH, barH / 2);
    noStroke();
}

function layerAt(px, py) {
    for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        if (px >= l.x && px <= l.x + l.w && py >= l.y && py <= l.y + l.h) {
            return i;
        }
    }
    return -1;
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
    explored = [false, false, false, false, false];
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
    const y = height - 36 + 9; // vertically centered on the progress bar
    return side === 0
        ? { x: L * 0.9,         y: y, angle: radians(-60) }
        : { x: width - L * 0.9, y: y, angle: radians(-120) };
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
    const palette = layers.map(l => l.color).concat(CONFETTI_COLORS_EXTRA);
    const L = cannonSize();
    for (let side = 0; side < 2; side++) {
        const c = cannonPose(side);
        cannonRecoil[side] = 1;
        const mouthX = c.x + cos(c.angle) * L * 0.75;
        const mouthY = c.y + sin(c.angle) * L * 0.75;
        for (let n = 0; n < 90; n++) {
            const a = c.angle + radians(random(-24, 24));
            const speed = random(7, 17);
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

        if (p.y > height + 20) {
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

// ---------------------------------------------------------------------------
// Interaction
// ---------------------------------------------------------------------------

function mouseMoved() {
    const prev = currentHover;
    currentHover = layerAt(mouseX, mouseY);
    if (currentHover !== prev) {
        hoverStart = millis();
    }
}

function mousePressed() {
    const i = layerAt(mouseX, mouseY);
    if (i !== -1) {
        currentHover = i;
        markExplored(i);
    }
}

function touchStarted() {
    const i = layerAt(mouseX, mouseY);
    if (i !== -1) {
        currentHover = i;
        hoverStart = millis();
        markExplored(i);
        return false; // Prevent default only when a level was tapped
    }
    // Let taps elsewhere (e.g. the Reset button) behave normally
}

function windowResized() {
    updateCanvasSize();
    updateLayout();
    resizeCanvas(containerWidth, containerHeight);
    redraw();
}

function updateCanvasSize() {
    const container = document.querySelector('main').getBoundingClientRect();
    containerWidth = Math.floor(container.width);
    canvasWidth = containerWidth;
}
