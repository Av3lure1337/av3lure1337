/**
 * main.js
 * Main JavaScript file for av3lure hacker-themed portfolio
 * Includes Matrix rain effect, typing animations, scroll reveals, and interactive elements.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------
    // 1. Matrix Rain Canvas
    // ----------------------------------------------------
    const initMatrixRain = () => {
        const canvas = document.getElementById('matrix-rain');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const charArray = characters.split('');
        
        const fontSize = 12;
        let columns = width / fontSize;
        
        let drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100; // start off screen randomly
        }

        const draw = () => {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)'; // Fade effect
            ctx.fillRect(0, 0, width, height);
            
            ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; // Text color
            ctx.font = `${fontSize}px monospace`;
            
            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                
                drops[i]++;
            }
        };

        let matrixInterval = setInterval(draw, 50);

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            columns = width / fontSize;
            
            const oldDrops = drops;
            drops = [];
            for (let i = 0; i < columns; i++) {
                drops[i] = oldDrops[i] !== undefined ? oldDrops[i] : Math.random() * -100;
            }
            
            ctx.fillStyle = 'rgb(10, 10, 15)';
            ctx.fillRect(0, 0, width, height);
        });
    };

    // ----------------------------------------------------
    // 2. Navbar Scroll Effect & Active Link Tracking
    // ----------------------------------------------------
    const initNavbarEffects = () => {
        const navbar = document.getElementById('navbar');
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!navbar) return;

        window.addEventListener('scroll', () => {
            // Navbar background change
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Active link tracking
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current) && current !== '') {
                    link.classList.add('active');
                }
            });
        });
    };

    // ----------------------------------------------------
    // 3. Mobile Menu Toggle
    // ----------------------------------------------------
    const initMobileMenu = () => {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    };

    // ----------------------------------------------------
    // 4. Typing Effect
    // ----------------------------------------------------
    const initTypingEffect = () => {
        const typedTextElement = document.getElementById('typed-text');
        if (!typedTextElement) return;

        const phrases = [
            'cat /etc/portfolio.conf',
            'nmap -sV av3lure.dev',
            'python3 exploit.py --target=bugs',
            'ssh root@production',
            'docker compose up -d'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingTimeout;

        const type = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000; // Pause at end of phrase
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // Pause before new phrase
            }

            typingTimeout = setTimeout(type, typeSpeed);
        };

        type();
    };

    // ----------------------------------------------------
    // 5. Scroll Reveal Animations
    // ----------------------------------------------------
    const initScrollReveals = () => {
        const revealElements = document.querySelectorAll(
            '.skill-card, .project-card, .timeline-item, .stat-card, .contact-card, .about-terminal, .contact-terminal'
        );

        const revealOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    };

    // ----------------------------------------------------
    // 6. Skill Bar Animation
    // ----------------------------------------------------
    const initSkillBars = () => {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        const skillOptions = {
            threshold: 0.5
        };

        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                
                const width = entry.target.getAttribute('data-width');
                if (width) {
                    entry.target.style.width = `${width}%`;
                }
                
                observer.unobserve(entry.target);
            });
        }, skillOptions);

        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    };

    // ----------------------------------------------------
    // 7. Stat Counter Animation
    // ----------------------------------------------------
    const initStatCounters = () => {
        const statCards = document.querySelectorAll('.stat-card');
        
        const animateValue = (obj, start, end, duration, appendText) => {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                
                // easeOutQuart
                const easeOut = 1 - Math.pow(1 - progress, 4);
                
                const currentVal = Math.floor(easeOut * (end - start) + start);
                obj.innerHTML = currentVal + (appendText || '');
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    obj.innerHTML = end + (appendText || '');
                }
            };
            window.requestAnimationFrame(step);
        };

        const statObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                
                const numberEl = entry.target.querySelector('.stat-number');
                if (numberEl) {
                    const targetVal = parseInt(numberEl.getAttribute('data-count'), 10);
                    if (!isNaN(targetVal)) {
                        const appendText = targetVal === 99 ? '%' : '';
                        animateValue(numberEl, 0, targetVal, 2000, appendText);
                    }
                }
                
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        statCards.forEach(card => {
            statObserver.observe(card);
        });
    };

    // ----------------------------------------------------
    // 8. Smooth Scroll for Anchor Links
    // ----------------------------------------------------
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ----------------------------------------------------
    // 9. Parallax-like Effect on Hero
    // ----------------------------------------------------
    const initHeroParallax = () => {
        const hero = document.querySelector('.hero');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (!hero || !heroVisual) return;

        hero.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            
            heroVisual.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
        });

        hero.addEventListener('mouseleave', () => {
            heroVisual.style.transform = `translate(0px, 0px)`;
            heroVisual.style.transition = 'transform 0.5s ease';
        });

        hero.addEventListener('mouseenter', () => {
            heroVisual.style.transition = 'none';
        });
    };

    // ----------------------------------------------------
    // 10. Glitch Effect Enhancement
    // ----------------------------------------------------
    const initGlitchEnhancement = () => {
        const heroName = document.querySelector('.hero-name');
        if (!heroName) return;

        setInterval(() => {
            heroName.classList.add('glitch-strong');
            setTimeout(() => {
                heroName.classList.remove('glitch-strong');
            }, 200);
        }, 5000);
    };

    // ----------------------------------------------------
    // Initialize all components
    // ----------------------------------------------------
    initMatrixRain();
    initNavbarEffects();
    initMobileMenu();
    initTypingEffect();
    initScrollReveals();
    initSkillBars();
    initStatCounters();
    initSmoothScroll();
    initHeroParallax();
    initGlitchEnhancement();
});
