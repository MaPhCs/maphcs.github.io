const map = document.querySelector(".map");
const edges = map.querySelector(".edges");
const connections = Array.from(map.querySelectorAll("[data-to]"), node => {
    const line = document.createElementNS(edges.namespaceURI, "line");
    edges.append(line);
    return { node, parent: document.getElementById(node.dataset.to), line };
});

// Stop each connector just outside the label, even after fonts or viewport size change.
function edgePoint(rect, other) {
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const dx = other.left + other.width / 2 - x;
    const dy = other.top + other.height / 2 - y;
    const distance = Math.min(
        (rect.width / 2 + 10) / Math.abs(dx),
        (rect.height / 2 + 10) / Math.abs(dy)
    );
    return { x: x + dx * distance, y: y + dy * distance };
}

function drawConnections() {
    const bounds = edges.getBoundingClientRect();
    if (!bounds.width) return;

    for (const { node, parent, line } of connections) {
        const a = node.getBoundingClientRect();
        const b = parent.getBoundingClientRect();
        const from = edgePoint(a, b);
        const to = edgePoint(b, a);
        line.setAttribute("x1", from.x - bounds.left);
        line.setAttribute("y1", from.y - bounds.top);
        line.setAttribute("x2", to.x - bounds.left);
        line.setAttribute("y2", to.y - bounds.top);
    }
}

const observer = new ResizeObserver(drawConnections);
observer.observe(map);
map.querySelectorAll(".node").forEach(node => observer.observe(node));
