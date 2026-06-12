import React, { useEffect, useRef } from 'react';

export default function AetherFlowBackground({ interactive = true }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];
        const mouse = { x: null, y: null, radius: 180 };

        // Check theme (Dark/Light mode)
        const getColors = () => {
            const isLight = document.documentElement.classList.contains('light');
            if (isLight) {
                return {
                    particle: 'rgba(0, 128, 156, 0.75)', // Deep Cyan/Blue
                    connectMouse: `rgba(0, 100, 120, `,  // Darker Cyan
                    connectNormal: `rgba(0, 180, 216, `, // Soft Cyan
                };
            } else {
                return {
                    particle: 'rgba(0, 212, 255, 0.8)',  // Electric Cyan
                    connectMouse: `rgba(255, 255, 255, `,  // White
                    connectNormal: `rgba(0, 212, 255, `, // Cyan
                };
            }
        };

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }

            draw(colors) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = colors.particle;
                ctx.fill();
            }

            update(colors) {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }

                // Mouse collision detection
                if (interactive && mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius + this.size) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= forceDirectionX * force * 4.5;
                        this.y -= forceDirectionY * force * 4.5;
                    }
                }

                this.x += this.directionX;
                this.y += this.directionY;
                this.draw(colors);
            }
        }

        function init() {
            particles = [];
            // Dynamically count particles based on screen area
            let numberOfParticles = (canvas.height * canvas.width) / 9500;
            if (numberOfParticles > 150) numberOfParticles = 150; // Cap to prevent lag
            
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2) + 0.8;
                let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 0.4) - 0.2;
                let directionY = (Math.random() * 0.4) - 0.2;
                particles.push(new Particle(x, y, directionX, directionY, size));
            }
        }

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            init(); 
        };
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const connect = (colors) => {
            let opacityValue = 1;
            const maxDistance = (canvas.width / 7) * (canvas.height / 7);
            
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x))
                        + ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
                    
                    if (distance < maxDistance && distance < 20000) {
                        opacityValue = 1 - (distance / 20000);
                        
                        let dx_mouse_a = particles[a].x - mouse.x;
                        let dy_mouse_a = particles[a].y - mouse.y;
                        let distance_mouse_a = Math.sqrt(dx_mouse_a*dx_mouse_a + dy_mouse_a*dy_mouse_a);

                        if (interactive && mouse.x && distance_mouse_a < mouse.radius) {
                             ctx.strokeStyle = `${colors.connectMouse}${opacityValue * 0.45})`;
                        } else {
                             ctx.strokeStyle = `${colors.connectNormal}${opacityValue * 0.22})`;
                        }
                        
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            
            // Clear canvas to make it transparent, keeping the theme background and gradient orbs visible
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const colors = getColors();

            for (let i = 0; i < particles.length; i++) {
                particles[i].update(colors);
            }
            connect(colors);
        };
        
        const handleMouseMove = (event) => {
            if (!interactive) return;
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        };
        
        const handleMouseOut = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseout', handleMouseOut);

        init();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseout', handleMouseOut);
            cancelAnimationFrame(animationFrameId);
        };
    }, [interactive]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                display: 'block',
                zIndex: 1,
            }}
        />
    );
}
