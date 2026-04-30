// Typewriter effect for Hero Text
const heroText = "Earl Lou G. Germanelo";
const glitchElement = document.querySelector('.glitch-text');
let i = 0;

function typeWriter() {
    if (i < heroText.length) {
        glitchElement.innerHTML += heroText.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
    }
}

window.addEventListener('load', () => {
    if (glitchElement) {
        setTimeout(typeWriter, 500);
    }
});

// Form Submission with Loading State Animation
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const msg = document.getElementById('msg');

    btn.classList.add('loading');
    msg.innerText = "";
    msg.className = "form-message";

    setTimeout(() => {
        btn.classList.remove('loading');
        msg.innerText = "✨ Message sent successfully! (Connect backend for production)";
        msg.classList.add('success', 'show');
        e.target.reset();

        setTimeout(() => {
            msg.classList.remove('show');
        }, 5000);
    }, 1500);
}

// Initialize other interactions when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden').forEach((el) => {
        observer.observe(el);
    });

    // Dynamic Card Hover Effect (3D Tilt)
    const cards = document.querySelectorAll('.interactive-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        });
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});
