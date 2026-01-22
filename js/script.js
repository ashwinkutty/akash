
document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Navigation
    const hamburger = document.querySelector('#hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Parallax Effect for Backgrounds
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Hero Background Parallax
        const heroBg = document.querySelector('.hero-bg img');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }

        // Parallax Section
        const parallaxBg = document.querySelector('.parallax-bg img');
        if (parallaxBg) {
            // Adjust offset so it's visible correctly
            parallaxBg.style.transform = `translateY(${(scrolled - parallaxBg.parentElement.offsetTop) * 0.4}px)`;
        }
    });

    // Smooth Scroll Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Letter Animation for Hero Title
    const heroTitle = document.querySelector('.hero-h1');
    if (heroTitle) {
        const text = heroTitle.innerText;
        heroTitle.innerHTML = text.split('').map((char, i) =>
            `<span style="display:inline-block; animation: fadeInDown 0.8s ease forwards ${i * 0.1}s; opacity:0;">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');
    }
    // Skill Bar Animation
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));
});

// Keyframes for JS generated animations
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-30px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
