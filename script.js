// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Fechar menu mobile se estiver aberto
            const navLinks = document.getElementById('navLinks');
            const menuToggle = document.getElementById('menuToggle');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
});

// Menu toggle para mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Header behavior - esconder ao rolar para baixo, mostrar ao rolar para cima
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Adicionar classe scrolled quando passar de 50px
    if (currentScrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Esconder/mostrar header baseado na direção do scroll
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Rolar para baixo - esconder header
        header.classList.add('hidden');
    } else {
        // Rolar para cima - mostrar header
        header.classList.remove('hidden');
    }
    
    lastScrollY = currentScrollY;
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        const rate = scrolled * -0.5;
        heroBg.style.transform = `translateY(${rate}px)`;
    }
});

// Scroll animations - ATUALIZADO para incluir elementos da nova seção
const animateOnScroll = () => {
    const elements = document.querySelectorAll(
        '.curatorship-eyebrow, .curatorship-title, .curatorship-feature, ' +
        '.curatorship-stat, .curatorship-essay, ' +
        '.section-label, .section-title, .section-subtitle, ' +
        '.feature-card, .contest-text, .contest-image, ' +
        '.story-image, .story-text, ' +
        '.cta-title, .cta-subtitle, .availability-alert, ' +
        '.price, .price-note, .cta-buttons, .guarantee'
    );

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            if (element.classList.contains('availability-alert')) {
                element.classList.add('animate-scale-in');
            } else {
                element.classList.add('animate-in');
            }
        }
    });
};

// Inicializar animações
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Forçar animação inicial para elementos já visíveis
setTimeout(animateOnScroll, 100);