/**
 * Particle Animation System
 * Canvas-based animated particle background with mouse interaction
 */

(function() {
    'use strict';

    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    // Configuration
    const config = {
        particleCount: 80,
        maxConnections: 3,
        connectionDistance: 150,
        mouseRadius: 180,
        particleSpeed: 0.4,
        particleSize: { min: 1, max: 3 },
        colors: [
            'rgba(0, 245, 255, ALPHA)',    // Cyan
            'rgba(184, 41, 221, ALPHA)',   // Purple
            'rgba(255, 45, 117, ALPHA)',   // Pink
            'rgba(57, 255, 20, ALPHA)',    // Green
        ],
        respectReducedMotion: true
    };

    // State
    let particles = [];
    let mouse = { x: null, y: null };
    let animationId = null;
    let prefersReducedMotion = false;

    /**
     * Check if user prefers reduced motion
     */
    function checkReducedMotion() {
        prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Resize canvas to fill viewport
     */
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    /**
     * Particle class
     */
    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * config.particleSpeed * 2;
            this.vy = (Math.random() - 0.5) * config.particleSpeed * 2;
            this.size = config.particleSize.min + Math.random() * (config.particleSize.max - config.particleSize.min);
            this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
            this.alpha = 0.3 + Math.random() * 0.5;
            this.pulseSpeed = 0.01 + Math.random() * 0.02;
            this.pulsePhase = Math.random() * Math.PI * 2;
            this.connections = 0;
        }

        update() {
            // Pulse effect
            this.pulsePhase += this.pulseSpeed;
            this.currentAlpha = this.alpha * (0.7 + 0.3 * Math.sin(this.pulsePhase));

            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < config.mouseRadius) {
                    const force = (config.mouseRadius - dist) / config.mouseRadius;
                    const angle = Math.atan2(dy, dx);
                    this.vx -= Math.cos(angle) * force * 0.02;
                    this.vy -= Math.sin(angle) * force * 0.02;
                }
            }

            // Apply velocity
            this.x += this.vx;
            this.y += this.vy;

            // Damping
            this.vx *= 0.999;
            this.vy *= 0.999;

            // Boundary wrapping
            if (this.x < -50) this.x = canvas.width + 50;
            if (this.x > canvas.width + 50) this.x = -50;
            if (this.y < -50) this.y = canvas.height + 50;
            if (this.y > canvas.height + 50) this.y = -50;

            this.connections = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace('ALPHA', this.currentAlpha.toFixed(2));
            ctx.fill();

            // Glow effect
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace('ALPHA', (this.currentAlpha * 0.1).toFixed(2));
            ctx.fill();
        }
    }

    /**
     * Draw connections between nearby particles
     */
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            if (particles[i].connections >= config.maxConnections) continue;

            for (let j = i + 1; j < particles.length; j++) {
                if (particles[j].connections >= config.maxConnections) continue;

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < config.connectionDistance) {
                    const alpha = (1 - dist / config.connectionDistance) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 245, 255, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();

                    particles[i].connections++;
                    particles[j].connections++;
                }
            }
        }
    }

    /**
     * Animation loop
     */
    function animate() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        drawConnections();

        // Update and draw particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        animationId = requestAnimationFrame(animate);
    }

    /**
     * Initialize particles
     */
    function init() {
        checkReducedMotion();
        resizeCanvas();

        if (prefersReducedMotion) {
            // Draw static particles for users who prefer reduced motion
            particles = Array.from({ length: 30 }, () => {
                const p = new Particle();
                p.vx = 0;
                p.vy = 0;
                return p;
            });

            // Single frame render
            drawConnections();
            particles.forEach(p => p.draw());
            return;
        }

        particles = Array.from({ length: config.particleCount }, () => new Particle());
        animate();
    }

    // Event Listeners
    window.addEventListener('resize', () => {
        resizeCanvas();
        if (prefersReducedMotion) return;
        // Reinitialize particles on significant resize
        if (Math.abs(canvas.width - window.innerWidth) > 100) {
            init();
        }
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouse.x = e.touches[0].clientX;
            mouse.y = e.touches[0].clientY;
        }
    }, { passive: true });

    window.addEventListener('touchend', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
