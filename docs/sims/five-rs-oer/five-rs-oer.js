// 5Rs of OER Workflow — Mermaid MicroSim Interactive Script
// CANVAS_HEIGHT: 800
//
// IMPORTANT: Define nodeInfo object in main.html BEFORE loading this script:
//
// const nodeInfo = {
//     'NodeId': {
//         title: 'Node Title',
//         hover: 'Short one-sentence hover tooltip',
//         detail: 'Longer narrative paragraph shown on click',
//         sixth: false
//     },
//     ...
// };

const tooltip = document.getElementById('tooltip');
const detailBox = document.getElementById('detail');
const defaultDetail = detailBox ? detailBox.innerHTML : '';

let selectedNode = null;

// --- Click counter + confetti ---------------------------------------------
// Track which boxes have been clicked (each box counts once). When every box
// has been explored, fire a confetti cannon.
const clickedNodes = new Set();
let confettiFired = false;
const totalNodes = (typeof nodeInfo !== 'undefined') ? Object.keys(nodeInfo).length : 7;

function recordClick(nodeId) {
    if (clickedNodes.has(nodeId)) return;   // count each box only once
    clickedNodes.add(nodeId);
    updateProgress();
    if (clickedNodes.size === totalNodes && !confettiFired) {
        confettiFired = true;
        const progress = document.getElementById('progress');
        if (progress) progress.classList.add('complete');
        fireConfetti();
    }
}

function updateProgress() {
    const countEl = document.getElementById('clicked-count');
    const totalEl = document.getElementById('clicked-total');
    const fillEl = document.getElementById('progress-fill');
    if (countEl) countEl.textContent = clickedNodes.size;
    if (totalEl) totalEl.textContent = totalNodes;
    if (fillEl) fillEl.style.width = (clickedNodes.size / totalNodes * 100) + '%';
}

function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#2563eb', '#7c3aed', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#06b6d4'];
    const parts = [];
    const N = 180;
    for (let i = 0; i < N; i++) {
        const left = i < N / 2;                                  // two cannons: bottom-left + bottom-right
        const originX = left ? 0 : canvas.width;
        const angle = left
            ? (-Math.PI / 4 - Math.random() * Math.PI / 6)       // up and to the right
            : (-3 * Math.PI / 4 + Math.random() * Math.PI / 6);  // up and to the left
        const speed = 9 + Math.random() * 9;
        parts.push({
            x: originX,
            y: canvas.height,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 6 + Math.random() * 7,
            color: colors[(Math.random() * colors.length) | 0],
            rot: Math.random() * Math.PI,
            vr: (Math.random() - 0.5) * 0.3
        });
    }

    const gravity = 0.25;
    const maxFrames = 200;
    let frames = 0;
    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of parts) {
            p.vy += gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vr;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = Math.max(0, 1 - frames / maxFrames);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            ctx.restore();
        }
        frames++;
        if (frames < maxFrames) {
            requestAnimationFrame(tick);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    tick();
}
// --------------------------------------------------------------------------

function showTooltip(evt, nodeId) {
    if (typeof nodeInfo === 'undefined' || !nodeInfo[nodeId]) return;
    tooltip.textContent = nodeInfo[nodeId].hover;
    tooltip.classList.add('visible');
    positionTooltip(evt);
}

function positionTooltip(evt) {
    const x = evt.clientX + 15;
    const y = evt.clientY + 15;
    const tooltipRect = tooltip.getBoundingClientRect();
    const maxX = window.innerWidth - tooltipRect.width - 10;
    const maxY = window.innerHeight - tooltipRect.height - 10;
    tooltip.style.left = Math.min(x, maxX) + 'px';
    tooltip.style.top = Math.min(y, maxY) + 'px';
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

function showDetail(nodeId) {
    if (typeof nodeInfo === 'undefined' || !nodeInfo[nodeId]) return;
    const info = nodeInfo[nodeId];
    const titleClass = info.sixth ? 'detail-title sixth' : 'detail-title';
    detailBox.innerHTML = `
        <div class="${titleClass}">${info.title}</div>
        <div class="detail-desc">${info.detail}</div>
    `;
}

function clearSelection() {
    if (selectedNode) {
        selectedNode.classList.remove('selected');
        selectedNode = null;
    }
}

function selectNode(nodeEl) {
    clearSelection();
    nodeEl.classList.add('selected');
    selectedNode = nodeEl;
}

function setupNodeInteractions() {
    const nodes = document.querySelectorAll('.node');
    nodes.forEach(node => {
        // Mermaid v11 generates IDs like "mermaid-<timestamp>-flowchart-NodeId-123"
        // Match everything between "flowchart-" and the trailing "-<index>".
        const match = node.id.match(/flowchart-(.+)-\d+$/);
        const nodeId = match ? match[1] : null;
        if (!nodeId || typeof nodeInfo === 'undefined' || !nodeInfo[nodeId]) return;

        node.addEventListener('mouseenter', (e) => showTooltip(e, nodeId));
        node.addEventListener('mousemove', (e) => positionTooltip(e));
        node.addEventListener('mouseleave', hideTooltip);
        node.addEventListener('click', () => {
            selectNode(node);
            showDetail(nodeId);
            recordClick(nodeId);
        });
    });

    // Initialize the progress counter display (0 / total)
    updateProgress();
}

// Robust polling: wait for Mermaid to finish rendering before setting up interactions
function waitForMermaid() {
    const mermaidDiv = document.querySelector('.mermaid');
    const svg = mermaidDiv ? mermaidDiv.querySelector('svg') : null;
    const nodes = document.querySelectorAll('.node');

    if (svg && nodes.length > 0) {
        setupNodeInteractions();
    } else {
        setTimeout(waitForMermaid, 100);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(waitForMermaid, 100));
} else {
    setTimeout(waitForMermaid, 100);
}
