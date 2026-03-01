document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('main-nav');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Navigation scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        // Simple toggle for now, could be expanded with a proper menu
        alert('Mobile menu clicked. This would open a full-screen navigation menu with Royal Sindhi patterns.');
    });

    // Scroll Reveal Animation (Intersection Observer)
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Animates once
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Bottom Navigation Active State on Scroll (Simple version)
    const bottomNavLinks = document.querySelectorAll('.bottom-nav a');
    const sections = ['home', 'categories', 'featured'];

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const el = document.getElementById(section);
            const sectionTop = el.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section;
            }
        });

        bottomNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Voice Search Interaction
    const voiceBtn = document.getElementById('voice-search-btn');
    const voiceIndicator = document.getElementById('voice-indicator');

    voiceBtn.addEventListener('click', () => {
        voiceIndicator.classList.remove('hidden');
        voiceBtn.style.color = 'var(--ajrak-red)';

        // Simulate listening
        setTimeout(() => {
            voiceIndicator.classList.add('hidden');
            voiceBtn.style.color = '';
            alert('Voice Search activated: Listing Ajraks for you... (Sindhi/Urdu Support Active)');
        }, 3000);
    });

    // Storytelling & 360 View Simulation
    const productCards = document.querySelectorAll('.product-card[data-story]');

    productCards.forEach(card => {
        let timer;
        const storyOverlay = card.querySelector('.story-overlay');
        const storyText = card.getAttribute('data-story');
        storyOverlay.querySelector('p').textContent = storyText;

        card.addEventListener('mouseenter', () => {
            // Wait 1.5s then show story
            timer = setTimeout(() => {
                storyOverlay.classList.add('active');
            }, 1500);
        });

        card.addEventListener('mouseleave', () => {
            clearTimeout(timer);
            storyOverlay.classList.remove('active');
        });

        // Simple 360 Rotate Simulation on Drag
        let isDragging = false;
        const img = card.querySelector('.product-image img');

        card.addEventListener('mousedown', () => isDragging = true);
        window.addEventListener('mouseup', () => isDragging = false);

        card.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            // Simulate rotation by shifting scale/filter slightly
            const rotation = (e.pageX / window.innerWidth) * 360;
            img.style.filter = `hue-rotate(${rotation / 10}deg) brightness(${1 + Math.sin(rotation / 50) * 0.1})`;
        });
    });

    // Wishlist Floral Animation
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            btn.classList.toggle('clicked');

            if (btn.classList.contains('clicked')) {
                // Heart to Floral Morph
                const heartIcon = btn.querySelector('i');
                heartIcon.className = 'fa-solid fa-seedling'; // Change to a floral-like icon
            } else {
                const heartIcon = btn.querySelector('i');
                heartIcon.className = 'fa-solid fa-heart';
            }
        });
    });

    // Add to cart feedback
    const cartBtns = document.querySelectorAll('.fa-cart-plus');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    cartBtns.forEach(btn => {
        btn.parentElement.addEventListener('click', (e) => {
            e.preventDefault();
            count++;
            cartCount.textContent = count;

            // Visual feedback
            btn.style.color = 'var(--ajrak-red)';
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                btn.style.color = '';
                btn.style.transform = '';
            }, 300);

            // Notification
            const notification = document.createElement('div');
            notification.textContent = 'Added to Cart with Royal Care';
            notification.style.position = 'fixed';
            notification.style.bottom = '2rem';
            notification.style.right = '2rem';
            notification.style.background = 'var(--indigo-blue)';
            notification.style.color = 'var(--white)';
            notification.style.padding = '1rem 2rem';
            notification.style.borderRadius = '5px';
            notification.style.boxShadow = 'var(--shadow)';
            notification.style.zIndex = '10000';
            notification.style.borderLeft = '4px solid var(--golden-sand)';

            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 2500);
            // WhatsApp Cart Interaction
            const cartBtn = document.querySelector('.cart-btn');
            const cartSidebar = document.getElementById('cart-sidebar');
            const closeCart = document.getElementById('close-cart');
            const buyNowSticky = document.querySelector('.buy-now-sticky');

            const toggleCart = (e) => {
                if (e) e.preventDefault();
                cartSidebar.classList.toggle('open');
            };

            if (cartBtn) cartBtn.addEventListener('click', toggleCart);
            if (closeCart) closeCart.addEventListener('click', toggleCart);
            if (buyNowSticky) buyNowSticky.addEventListener('click', toggleCart);

            // Heritage Match Quiz Interaction
            const quizOptions = document.querySelectorAll('.quiz-opt');
            const quizStep1 = document.querySelector('.quiz-step[data-step="1"]');
            const quizResult = document.getElementById('quiz-result');

            quizOptions.forEach(opt => {
                opt.addEventListener('click', () => {
                    quizStep1.classList.add('hidden');
                    quizResult.classList.remove('hidden');

                    // Scroll to result smoothly
                    quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
            });
        });
