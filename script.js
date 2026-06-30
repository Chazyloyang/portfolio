/**
 * Interactive Coordinate Network Array
 * Programmatically generated vectors using custom HTML5 Canvas API context.
 */

const canvas = document.getElementById('portfolioCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    const parentRect = canvas.parentElement.getBoundingClientRect();
    canvas.width = parentRect.width;
    canvas.height = 380; 
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const nodeArray = [];
const nodeDensityCount = 60;
const cursorInteractionMatrix = {
    x: null,
    y: null,
    fieldRadius: 110
};

canvas.addEventListener('mousemove', function(event) {
    const canvasBounds = canvas.getBoundingClientRect();
    cursorInteractionMatrix.x = event.clientX - canvasBounds.left;
    cursorInteractionMatrix.y = event.clientY - canvasBounds.top;
});

canvas.addEventListener('mouseleave', function() {
    cursorInteractionMatrix.x = null;
    cursorInteractionMatrix.y = null;
});

class NetworkNode {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 2 + 2;
        this.velocityX = (Math.random() - 0.5) * 1.2;
        this.velocityY = (Math.random() - 0.5) * 1.2;
        this.baseColor = '#a855f7';
    }

    updateState() {
        this.x += this.velocityX;
        this.y += this.velocityY;

        if (this.x > canvas.width || this.x < 0) this.velocityX = -this.velocityX;
        if (this.y > canvas.height || this.y < 0) this.velocityY = -this.velocityY;

        if (cursorInteractionMatrix.x !== null && cursorInteractionMatrix.y !== null) {
            let distanceDeltaX = this.x - cursorInteractionMatrix.x;
            let distanceDeltaY = this.y - cursorInteractionMatrix.y;
            let currentDistance = Math.sqrt(distanceDeltaX * distanceDeltaX + distanceDeltaY * distanceDeltaY);
            
            if (currentDistance < cursorInteractionMatrix.fieldRadius) {
                if (cursorInteractionMatrix.x < this.x && this.x < canvas.width - 15) this.x += 2.5;
                if (cursorInteractionMatrix.x > this.x && this.x > 15) this.x -= 2.5;
                if (cursorInteractionMatrix.y < this.y && this.y < canvas.height - 15) this.y += 2.5;
                if (cursorInteractionMatrix.y > this.y && this.y > 15) this.y -= 2.5;
            }
        }
    }

    renderElement() {
        ctx.fillStyle = this.baseColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initializeCluster() {
    nodeArray.length = 0;
    for (let i = 0; i < nodeDensityCount; i++) {
        nodeArray.push(new NetworkNode());
    }
}

function computeConnections() {
    let proximityAlphaChannel = 1;
    for (let primaryNode = 0; primaryNode < nodeArray.length; primaryNode++) {
        for (let targetNode = primaryNode; targetNode < nodeArray.length; targetNode++) {
            let dx = nodeArray[primaryNode].x - nodeArray[targetNode].x;
            let dy = nodeArray[primaryNode].y - nodeArray[targetNode].y;
            let distanceMetric = Math.sqrt(dx * dx + dy * dy);

            if (distanceMetric < 115) {
                proximityAlphaChannel = 1 - (distanceMetric / 115);
                ctx.strokeStyle = `rgba(99, 102, 241, ${proximityAlphaChannel})`;
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.moveTo(nodeArray[primaryNode].x, nodeArray[primaryNode].y);
                ctx.lineTo(nodeArray[targetNode].x, nodeArray[targetNode].y);
                ctx.stroke();
            }
        }
    }
}

function animationEngineLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let activeNode = 0; activeNode < nodeArray.length; activeNode++) {
        nodeArray[activeNode].updateState();
        nodeArray[activeNode].renderElement();
    }
    computeConnections();
    requestAnimationFrame(animationEngineLoop);
}

initializeCluster();
animationEngineLoop();