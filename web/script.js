const navLinks = document.querySelector('.nav-links');
const menuToggle = document.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active');
});

navLinks.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('active');
    }
});

const scrollButtons = document.querySelectorAll('[data-scroll]');
scrollButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const target = document.querySelector(button.dataset.scroll);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const form = document.getElementById('contactForm');
const feedback = document.querySelector('.form-feedback');

if (form && feedback) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const name = data.get('nombre');
        feedback.textContent = `¡Gracias ${name || 'por tu mensaje'}! Te contactaremos muy pronto.`;
        feedback.classList.add('visible');
        form.reset();
        setTimeout(() => feedback.textContent = '', 5000);
    });
}

function createModalController() {
    const activeModals = new Set();

    function open(modal) {
        if (!modal) return;
        modal.hidden = false;
        modal.dataset.open = 'true';
        activeModals.add(modal);
        trapFocus(modal);
    }

    function close(modal) {
        if (!modal) return;
        modal.hidden = true;
        modal.removeAttribute('data-open');
        activeModals.delete(modal);
        releaseFocus();
    }

    function closeAll() {
        [...activeModals].forEach(close);
    }

    return { open, close, closeAll };
}

const modalController = createModalController();

function trapFocus(modal) {
    const focusableSelectors = 'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])';
    const focusable = modal.querySelectorAll(focusableSelectors);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handleKey(event) {
        if (event.key === 'Escape') {
            modalController.close(modal);
        }
        if (event.key !== 'Tab') return;
        if (event.shiftKey) {
            if (document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    modal.dataset.focusHandler = handleKey;
    modal.addEventListener('keydown', handleKey);
    setTimeout(() => first?.focus(), 0);
}

function releaseFocus() {
    const openModal = document.querySelector('[data-open="true"]');
    if (!openModal) {
        document.querySelectorAll('.modal[data-focus-handler]').forEach((modal) => {
            const handler = modal.dataset.focusHandler;
            if (handler) {
                modal.removeEventListener('keydown', handler);
                delete modal.dataset.focusHandler;
            }
        });
    }
}

const modalButtons = document.querySelectorAll('[data-modal]');
modalButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const modal = document.getElementById(button.dataset.modal);
        modalController.open(modal);
    });
});

const closeButtons = document.querySelectorAll('[data-close]');
closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal, .lightbox');
        modalController.close(modal);
    });
});

[...document.querySelectorAll('.modal, .lightbox')].forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            modalController.close(overlay);
        }
    });
});

const portfolioItems = document.querySelectorAll('.portfolio-item');
const lightbox = document.getElementById('galleryLightbox');
const lightboxImage = lightbox?.querySelector('.lightbox-image');
const lightboxCaption = lightbox?.querySelector('.lightbox-caption');

portfolioItems.forEach((item) => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.querySelector('figcaption');
        if (!lightbox || !lightboxImage || !lightboxCaption || !img) return;
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightboxCaption.textContent = caption?.textContent ?? '';
        modalController.open(lightbox);
    });
});

const profileTemplate = document.getElementById('profileTemplate');
const profileModal = document.getElementById('profileModal');
const profileText = profileModal?.querySelector('.profile-text');
const profileButtons = document.querySelectorAll('[data-profile]');

profileButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const id = button.dataset.profile;
        const content = profileTemplate?.content.querySelector(`[data-profile="${id}"]`);
        if (profileModal && profileText && content) {
            profileText.innerHTML = content.innerHTML;
            modalController.open(profileModal);
        }
    });
});

const testimonials = Array.from(document.querySelectorAll('.testimonial'));
let activeTestimonial = 0;
const track = document.querySelector('.testimonial-track');

function renderTestimonial(index) {
    testimonials.forEach((testimonial, idx) => {
        testimonial.style.display = idx === index ? 'block' : 'none';
        testimonial.style.opacity = idx === index ? '1' : '0';
    });
}

renderTestimonial(activeTestimonial);

document.querySelector('.carousel-control.prev')?.addEventListener('click', () => {
    activeTestimonial = (activeTestimonial - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(activeTestimonial);
});

document.querySelector('.carousel-control.next')?.addEventListener('click', () => {
    activeTestimonial = (activeTestimonial + 1) % testimonials.length;
    renderTestimonial(activeTestimonial);
});

setInterval(() => {
    activeTestimonial = (activeTestimonial + 1) % testimonials.length;
    renderTestimonial(activeTestimonial);
}, 8000);
