document.addEventListener('DOMContentLoaded', () => {
    // persistent cursor element
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    // loading the icon as a background or img
    // We assume cursor_icon.png is in the root
    cursor.style.backgroundImage = "url('assets/images/cursor_icon.png')";
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Move the main cursor (Centered)
        cursor.style.transform = `translate(${mouseX - 32}px, ${mouseY - 32}px)`;

        // Create Minecraft block trail
        createBlock(mouseX, mouseY);
    });

    // Throttling for block spawning
    let lastBlockTime = 0;
    const blockInterval = 40; // Control density of blocks

    function createBlock(x, y) {
        const now = Date.now();
        if (now - lastBlockTime < blockInterval) return;
        lastBlockTime = now;

        spawnSingleBlock(x, y);
    }

    function spawnSingleBlock(x, y) {
        const block = document.createElement('div');
        block.classList.add('minecraft-block');

        // Random block type
        const blockTypes = [
            { name: 'grass', color: 'linear-gradient(to bottom, #5ba443 40%, #795548 40%)' }, // Grass block
            { name: 'dirt', color: '#795548' }, // Dirt
            { name: 'stone', color: '#757575' }, // Stone
            { name: 'plank', color: '#DEB887' }, // Wood Plank
            { name: 'diamond', color: '#00ced1' }  // Diamond block
        ];

        const type = blockTypes[Math.floor(Math.random() * blockTypes.length)];

        block.style.position = 'fixed';
        block.style.left = x + 'px';
        block.style.top = y + 'px';
        block.style.width = '16px'; // Mini block size
        block.style.height = '16px';
        block.style.background = type.color;
        block.style.imageRendering = 'pixelated';
        block.style.boxShadow = 'inset -2px -2px 0 rgba(0,0,0,0.2)'; // Faux 3D depth
        block.style.zIndex = '9998';
        block.style.pointerEvents = 'none';

        // Randomize initial position slightly
        const offsetX = (Math.random() - 0.5) * 20;
        block.style.transform = `translate(${offsetX}px, 0) rotate(0deg)`;

        document.body.appendChild(block);

        // Physics variables
        let posY = 0;
        let posX = offsetX;
        let velY = -2 - Math.random() * 3; // Initial little hop up
        let velX = (Math.random() - 0.5) * 4; // Horizontal spread
        let rotation = 0;
        let rotSpeed = (Math.random() - 0.5) * 10;
        const gravity = 0.8;

        // Animation loop for this particle
        let opacity = 1;

        function update() {
            velY += gravity;
            posY += velY;
            posX += velX;
            rotation += rotSpeed;

            opacity -= 0.02; // Fade out slowly

            if (opacity <= 0 || posY > window.innerHeight) {
                block.remove();
                return;
            }

            block.style.transform = `translate(${posX}px, ${posY}px) rotate(${rotation}deg)`;
            block.style.opacity = opacity;

            requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }
});
