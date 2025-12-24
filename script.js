window.onload = function() {
    const tree = document.getElementById('tree');
    const bgContainer = document.getElementById('background-elements');
    const fragment = document.createDocumentFragment();

    // 1. Sharp Tree Lights
    const totalDots = 900; 
    for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('div');
        dot.className = 'tree-dot';
        const progress = i / totalDots;
        const angle = i * 0.15; 
        const radius = progress * 170; 
        const y = (progress * 400) - 200; 
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        dot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px)`;
        const hue = Math.floor(Math.random() * 360);
        dot.style.background = `hsl(${hue}, 100%, 80%)`;
        dot.style.boxShadow = `0 0 5px hsl(${hue}, 100%, 70%)`;
        fragment.appendChild(dot);
    }

    // 2. Randomized Organic Bands
    const numBands = 6; 
    for (let b = 0; b < numBands; b++) {
        const bandHue = b * (360 / numBands);
        const baseHeight = (Math.random() * 300) - 150; 
        
        for (let i = 0; i < 75; i++) {
            const bandDot = document.createElement('div');
            bandDot.className = 'band-dot';
            const angle = (i / 75) * (Math.PI * 2);
            
            // Randomized math for "non-perfect" bands
            const randomRadius = 185 + (Math.random() * 55); 
            const randomYOffset = (Math.random() * 30) - 15; 
            const jitterX = (Math.random() * 8) - 4;
            const jitterZ = (Math.random() * 8) - 4;

            const x = Math.cos(angle) * randomRadius + jitterX;
            const z = Math.sin(angle) * randomRadius + jitterZ;
            const y = baseHeight + randomYOffset;

            bandDot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px)`;
            bandDot.style.background = `hsl(${bandHue}, 100%, 75%)`;
            bandDot.style.boxShadow = `0 0 10px hsl(${bandHue}, 100%, 70%)`;
            fragment.appendChild(bandDot);
        }
    }

    tree.appendChild(fragment);

    // 3. Environment Stars & Snow
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'bg-star';
        star.style.width = star.style.height = `${Math.random() * 2 + 1}px`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 100}vh`;
        bgContainer.appendChild(star);
    }
    for (let i = 0; i < 60; i++) {
        const snow = document.createElement('div');
        snow.className = 'snowflake';
        snow.style.width = snow.style.height = `${Math.random() * 3 + 2}px`;
        snow.style.left = `${Math.random() * 100}vw`;
        snow.style.animationDuration = `${Math.random() * 4 + 4}s`;
        bgContainer.appendChild(snow);
    }
};