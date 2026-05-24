window.addEventListener('DOMContentLoaded', () => {
    const brand = document.getElementById('brand');
    const particlesContainer = document.getElementById('particles');
    // ─────────────────────────────
    // BURBUJAS
    // ─────────────────────────────
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 1 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration =
            Math.random() * 3 + 2 + 's';
        particle.style.animationDelay =
            Math.random() * 2 + 's';
        particlesContainer.appendChild(particle);
    }
    // ─────────────────────────────
    // LOGO APARECE
    // ─────────────────────────────
    setTimeout(() => {
        brand.classList.add('reveal');
    }, 3000);
    // ─────────────────────────────
    // TRANSICIÓN FINAL
    // ─────────────────────────────
    setTimeout(() => {
        const wipePanel =
            document.getElementById('wipe-panel');
        const stage =
            document.getElementById('stage');
        if (wipePanel)
            wipePanel.classList.add('animate-wipe');
        if (brand)
            brand.classList.add('slide-out');
        // ESPERA A QUE TERMINE EL WIPE
        setTimeout(() => {
            // REDIRECCIÓN
            window.location.href = "productos.html";
        }, 1500);
    }, 6000);
});