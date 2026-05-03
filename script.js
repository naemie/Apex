// --- Tailwind Custom Configuration ---
tailwind.config = {
    theme: {
        extend: {
            colors: {
                gold: {
                    light: '#FBF5B7',
                    DEFAULT: '#D4AF37',
                    dark: '#AA771C',
                    muted: 'rgba(212, 175, 55, 0.15)'
                },
                dark: {
                    bg: '#030303',
                    card: '#0c0c0c',
                    border: 'rgba(212, 175, 55, 0.2)',
                    surface: '#111111'
                }
            },
            fontFamily: {
                heading: ['Montserrat', 'sans-serif'],
                body: ['Montserrat', 'sans-serif'],
            },
            boxShadow: {
                'gold-glow': '0 0 30px rgba(212, 175, 55, 0.15)',
                'gold-intense': '0 10px 30px rgba(212, 175, 55, 0.3)',
            }
        }
    }
}

// --- Preloader Logic ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1000);
    }
});

// --- Main Application Logic ---
document.addEventListener('DOMContentLoaded', () => {
    console.log("Website Loaded - Premium Dark Theme Active");

    // --- Mobile Menu Logic ---
    const toggleBtn = document.getElementById('menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;

    function toggleMenu() {
        const isHidden = mobileMenu.classList.contains('hidden');
        
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            body.style.overflow = 'hidden';
            
            menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />';
            
            setTimeout(() => {
                mobileMenu.classList.remove('opacity-0');
                mobileMenu.classList.add('opacity-100');
            }, 10);
        } else {
            mobileMenu.classList.remove('opacity-100');
            mobileMenu.classList.add('opacity-0');
            body.style.overflow = '';
            
            menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />';
            
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
            }, 500);
        }
    }

    toggleBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });

    // --- Smooth Staggered Scroll Reveal Logic ---
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        let delayIndex = 0;
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), delayIndex * 100);
                delayIndex++;
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" 
    });

    revealEls.forEach(el => observer.observe(el));

    // --- Active Navbar Highlight & Scroll to Top logic ---
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        if (scrollY > 500) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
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

    // Scroll to Top action
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- FAQ Accordion Exclusive Open ---
    const detailsElements = document.querySelectorAll('details');
    detailsElements.forEach((targetDetail) => {
        targetDetail.addEventListener('click', () => {
            detailsElements.forEach((detail) => {
                if (detail !== targetDetail) {
                    detail.removeAttribute('open');
                }
            });
        });
    });
});

