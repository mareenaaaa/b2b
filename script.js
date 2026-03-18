document.addEventListener('DOMContentLoaded', () => {
    // Add interaction to liquid orbs based on mouse movement
    const orbs = document.querySelectorAll('.orb');
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX / window.innerWidth;
        targetY = e.clientY / window.innerHeight;
    });

    function animateOrbs() {
        // Smoothly interpolate current position to target pos
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        orbs.forEach((orb, index) => {
            const factor = (index + 1) * 30;
            const moveX = (currentX - 0.5) * factor;
            const moveY = (currentY - 0.5) * factor;
            
            orb.style.transform = `translate(${moveX}px, ${moveY}px)`;    
        });

        requestAnimationFrame(animateOrbs);
    }

    animateOrbs();

    // Subtle parallax for cards
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // Simple scroll animation for nav
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.08)';
            nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            nav.style.paddingTop = '10px';
            nav.style.paddingBottom = '10px';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.03)';
            nav.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37)';
            nav.style.paddingTop = '0';
            nav.style.paddingBottom = '0';
        }
    });

    // --------------------------------------------------------
    // GSAP 3D Cinematic Hero Sequence (Scroll-Experience Skill)
    // --------------------------------------------------------
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.hero-scroll-container',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1 // smooth scrubbing linked to scroll depth
            }
        });

        // Hide texts initially
        gsap.set('.hero-text', { opacity: 0, y: 30 });

        // Step 1: Hook / Push in (0% to 25% of scroll)
        // Background approaches, grid speeds up, first text reveals
        tl.to('.parallax-bg', { scale: 1.5, ease: 'power1.inOut' }, 0)
          .to('.parallax-grid', { scale: 4, opacity: 0.4, translateY: 300, ease: 'power1.inOut'}, 0)
          .to('.text-step-1', { opacity: 1, y: 0, duration: 0.1 }, 0.05)
          .to('.text-step-1', { opacity: 0, y: -50, duration: 0.1 }, 0.2);

        // Step 2: The Touch & Ripple (25% to 50%)
        // Simulates the digital hand touching the matrix interface
        tl.to('.touch-point', { scale: 1, opacity: 1, duration: 0.05 }, 0.25)
          .to('.touch-point', { scale: 2, opacity: 0, duration: 0.1 }, 0.3)
          .to('.ripple', { scale: 10, opacity: 1, duration: 0.1 }, 0.25)
          .to('.ripple', { opacity: 0, duration: 0.1 }, 0.35)
          .to('.text-step-2', { opacity: 1, y: 0, duration: 0.1 }, 0.28)
          .to('.volumetric-rays', { opacity: 1, scale: 1.2, duration: 0.2 }, 0.25)
          .to('.text-step-2', { opacity: 0, y: -50, duration: 0.1 }, 0.45);

        // Step 3: Systems Align (50% to 75%)
        // Floating UI panels snap into a precise grid & data lines connect them
        tl.to('.panel-1', { opacity: 1, top: '20%', left: '10%', transform: 'translateZ(0) rotateY(0) translateY(0)', duration: 0.2 }, 0.45)
          .to('.panel-2', { opacity: 1, top: '20%', right: '10%', transform: 'translateZ(0) rotateY(0) translateY(0)', duration: 0.2 }, 0.45)
          .to('.panel-3', { opacity: 1, top: '70%', left: '50%', xPercent: -50, transform: 'translateZ(0) rotateY(0) translateY(0)', duration: 0.2 }, 0.45)
          // Data lines draw
          .to('.glow-line', { strokeDashoffset: 0, duration: 0.2, stagger: 0.05 }, 0.5)
          .to('.glow-node', { opacity: 1, duration: 0.1, stagger: 0.05 }, 0.6);

        // Step 4: Resolution / Call to Action (75% to 100%)
        tl.to('.text-step-3', { opacity: 1, y: 0, duration: 0.1 }, 0.8)
          .call(() => document.querySelector('.text-step-3').classList.add('active'), [], 0.8)
          .call(() => document.querySelector('.text-step-3').classList.remove('active'), [], 0.79);
          
        // Add subtle constant floating to panels when not actively scrubbing into place
        gsap.to('.floating-panel', {
            y: "+=15",
            rotationX: "+=5",
            rotationY: "+=2",
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.2
        });
    }
});
