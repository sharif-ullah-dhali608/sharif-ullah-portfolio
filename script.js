let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

// Mobile Menu Toggle
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Close Mobile Menu on Link Click & Active Nav Highlight on Scroll
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) targetLink.classList.add('active');
            });
        }
    });

    // Sticky Header
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Close mobile menu when scrolling
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Project Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectBoxes = document.querySelectorAll('.port-box');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projectBoxes.forEach(box => {
            const categories = box.getAttribute('data-category');
            if (filterValue === 'all' || categories.includes(filterValue)) {
                box.style.display = 'block';
            } else {
                box.style.display = 'none';
            }
        });
    });
});

const csmGallery = [
    {
        src: 'Images/csm4.png',
        alt: 'Canteen Stock Management System PWA installed as a standalone macOS desktop app with Dock icon',
        caption: 'PWA Installed on macOS — Standalone app window & Dock icon'
    },
    {
        src: 'Images/csm11.png',
        alt: 'Canteen Stock Management System macOS desktop PWA showing the Dashboard Overview without browser chrome',
        caption: 'macOS Desktop PWA — Dashboard overview (standalone window)'
    },
    {
        src: 'Images/csm10.png',
        alt: 'Canteen Stock Management System macOS desktop PWA showing multi-unit stock balances and movements',
        caption: 'macOS Desktop PWA — Live stock & multi-unit movement balances'
    },
    {
        src: 'Images/csm 12.png',
        alt: 'Canteen Stock Management System macOS desktop PWA Record Stock-In modal',
        caption: 'macOS Desktop PWA — Record Stock-In modal'
    },
    {
        src: 'Images/csm13.png',
        alt: 'Canteen Stock Management System macOS desktop PWA Record Stock-Out and Loss modal',
        caption: 'macOS Desktop PWA — Record Stock-Out / Loss modal'
    },
    {
        src: 'Images/csm9.png',
        alt: 'Canteen Stock Management System installed PWA launcher icon named CSM',
        caption: 'Installed PWA App Icon — macOS / Desktop shortcut'
    },
    {
        src: 'Images/csm14.jpeg',
        alt: 'Canteen Stock Management System Android PWA native splash screen',
        caption: 'Android PWA — Native app splash screen on mobile'
    },
    {
        src: 'Images/csm15.jpeg',
        alt: 'Canteen Stock Management System Android PWA mobile dashboard with bottom navigation bar',
        caption: 'Android PWA — Mobile dashboard with bottom navigation'
    },
    {
        src: 'Images/csm1.png',
        alt: 'Canteen Stock Management System web app dashboard with Install App button',
        caption: 'Web Browser — Dashboard overview with Install App prompt'
    },
    {
        src: 'Images/csm2.png',
        alt: 'Canteen Stock Management System inventory product catalog and SKU table',
        caption: 'Web Browser — Inventory product catalog & SKU management'
    },
    {
        src: 'Images/csm3.png',
        alt: 'Canteen Stock Management System inventory and financial reports with CSV and PDF export',
        caption: 'Web Browser — Inventory & financial reports with CSV / PDF export'
    },
    {
        src: 'Images/csm8.png',
        alt: 'Canteen Stock Management System daily cash and sales opening and closing handover ledger',
        caption: 'Web Browser — Daily cash & sales handover ledger'
    },
    {
        src: 'Images/csm5.png',
        alt: 'Canteen Stock Management System role-based user group permissions modal',
        caption: 'Web Browser — Role-based user group permissions'
    },
    {
        src: 'Images/csm6.png',
        alt: 'Canteen Stock Management System staff directory and user creation page',
        caption: 'Web Browser — Staff directory & user management'
    },
    {
        src: 'Images/csm7.png',
        alt: 'Canteen Stock Management System account settings and recent audit logs',
        caption: 'Web Browser — Account settings & recent audit logs'
    }
];
const posGallery = [
    {
        src: 'Images/poss.png',
        alt: 'Velocity POS sales screen with product inventory and shopping cart',
        caption: 'Point of sale'
    },
    {
        src: 'Images/pos.png',
        alt: 'Velocity POS inventory and sales dashboard',
        caption: 'Inventory dashboard'
    }
];
const digitalHubGallery = [
    {
        src: 'Images/hub.png',
        alt: 'Digital Hub Pro video player with related videos',
        caption: 'Video player'
    },
    {
        src: 'Images/digitalhub.png',
        alt: 'Digital Hub Pro video library with categories and video cards',
        caption: 'Video library'
    }
];
const libraryGallery = [
    {
        src: 'Images/Librarts.png',
        alt: 'Library book details page showing Game of Thrones and a borrow action',
        caption: 'Book details'
    },
    {
        src: 'Images/librarian.png',
        alt: 'Librarian dashboard with library inventory and borrowing summaries',
        caption: 'Librarian dashboard'
    },
    {
        src: 'Images/library.png',
        alt: 'Library homepage with book shelves and featured books',
        caption: 'Library homepage'
    }
];
const projectGalleryModal = document.querySelector('#project-gallery-modal');
const projectGalleryTitle = document.querySelector('#project-gallery-title');
const projectGalleryImage = document.querySelector('#project-gallery-image');
const projectGalleryVideo = document.querySelector('#project-gallery-video');
const projectGalleryCaption = document.querySelector('#project-gallery-caption');
const projectGalleryCurrent = document.querySelector('#project-gallery-current');
const projectGalleryTotal = document.querySelector('#project-gallery-total');
const projectGalleryStage = document.querySelector('.project-lightbox__stage');
const projectGalleryPrevious = document.querySelector('[data-project-gallery-previous]');
const projectGalleryNext = document.querySelector('[data-project-gallery-next]');
const projectGalleryClose = document.querySelector('[data-close-project-gallery]');
let activeProjectMedia = [];
let currentProjectMedia = 0;
let projectGalleryReturnFocus;

document.querySelectorAll('.project-gallery .port-image img').forEach(image => {
    if (image.closest('.project-image-trigger')) return;

    const trigger = document.createElement('button');
    trigger.className = 'project-image-trigger';
    trigger.type = 'button';
    trigger.dataset.openProjectGallery = '';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'project-gallery-modal');
    const projectCard = image.closest('.port-box');
    const projectTitle = projectCard.querySelector('h1').textContent.trim();
    const actionLabel = projectCard.dataset.galleryType === 'csm'
        ? 'View PWA screenshots (15)'
        : ['digitalhub', 'library'].includes(projectCard.dataset.galleryType)
            ? 'View screenshots'
            : 'View image';
    trigger.setAttribute('aria-label', `${actionLabel} for ${projectTitle}`);

    const action = document.createElement('span');
    action.className = 'project-image-action';
    action.innerHTML = `${actionLabel} <i class="bx bx-expand-alt" aria-hidden="true"></i>`;

    image.parentElement.replaceChild(trigger, image);
    trigger.append(image, action);
});

document.querySelectorAll('.project-gallery .port-image video').forEach(video => {
    const trigger = document.createElement('button');
    trigger.className = 'project-video-trigger';
    trigger.type = 'button';
    trigger.dataset.openProjectVideo = '';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'project-gallery-modal');
    trigger.setAttribute('aria-label', `Open ${video.getAttribute('aria-label') || 'project video'} in a larger player`);
    trigger.innerHTML = 'Play preview <i class="bx bx-expand-alt" aria-hidden="true"></i>';
    video.parentElement.append(trigger);
});

const renderProjectMedia = () => {
    const media = activeProjectMedia[currentProjectMedia];
    projectGalleryImage.hidden = media.type !== 'image';
    projectGalleryVideo.hidden = media.type !== 'video';

    if (media.type === 'image') {
        projectGalleryVideo.pause();
        projectGalleryVideo.removeAttribute('src');
        projectGalleryVideo.load();
        projectGalleryImage.src = media.src;
        projectGalleryImage.alt = media.alt;
    } else {
        projectGalleryImage.removeAttribute('src');
        projectGalleryVideo.src = media.src;
        projectGalleryVideo.load();
    }

    projectGalleryTitle.textContent = media.title;
    projectGalleryCaption.textContent = media.caption;
    projectGalleryCurrent.textContent = String(currentProjectMedia + 1);
    if (projectGalleryTotal) {
        projectGalleryTotal.textContent = String(activeProjectMedia.length);
    }
    projectGalleryPrevious.hidden = activeProjectMedia.length < 2;
    projectGalleryNext.hidden = activeProjectMedia.length < 2;
    projectGalleryStage.classList.toggle('single-media', activeProjectMedia.length < 2);
    projectGalleryModal.querySelector('.project-lightbox__count').hidden = activeProjectMedia.length < 2;
};

const openProjectGallery = (trigger, mediaItems, title) => {
    projectGalleryReturnFocus = trigger;
    activeProjectMedia = mediaItems.map(media => ({
        ...media,
        type: media.type || 'image',
        title,
        caption: media.caption || title
    }));
    currentProjectMedia = 0;
    renderProjectMedia();
    projectGalleryModal.hidden = false;
    projectGalleryModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('project-modal-open');
    projectGalleryClose.focus();
};

const closeProjectGallery = () => {
    projectGalleryVideo.pause();
    projectGalleryVideo.removeAttribute('src');
    projectGalleryVideo.load();
    projectGalleryModal.hidden = true;
    projectGalleryModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('project-modal-open');
    projectGalleryReturnFocus.focus();
};

document.querySelectorAll('[data-open-project-gallery]').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const card = trigger.closest('.port-box');
        const galleryType = trigger.dataset.galleryType || card.dataset.galleryType;

        if (galleryType === 'csm') {
            openProjectGallery(trigger, csmGallery, 'Canteen Stock Management System (PWA) — 15 Screenshots');
            return;
        }

        if (galleryType === 'pos') {
            openProjectGallery(trigger, posGallery, 'Velocity POS Screenshots');
            return;
        }

        if (galleryType === 'digitalhub') {
            openProjectGallery(trigger, digitalHubGallery, 'Digital Hub Pro Screenshots');
            return;
        }

        if (galleryType === 'library') {
            openProjectGallery(trigger, libraryGallery, 'Library Management System Screenshots');
            return;
        }

        const image = trigger.querySelector('img');
        openProjectGallery(trigger, [{
            type: 'image',
            src: image.currentSrc || image.src,
            alt: image.alt
        }], card.querySelector('h1').textContent.trim());
    });
});

document.querySelectorAll('[data-open-project-video]').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const card = trigger.closest('.port-box');
        const video = card.querySelector('.port-image video');
        openProjectGallery(trigger, [{
            type: 'video',
            src: video.querySelector('source').src
        }], card.querySelector('h1').textContent.trim());
    });
});

const changeProjectMedia = direction => {
    currentProjectMedia = (currentProjectMedia + activeProjectMedia.length + direction) % activeProjectMedia.length;
    renderProjectMedia();
};

projectGalleryClose.addEventListener('click', closeProjectGallery);
projectGalleryPrevious.addEventListener('click', () => changeProjectMedia(-1));
projectGalleryNext.addEventListener('click', () => changeProjectMedia(1));

projectGalleryModal.addEventListener('click', event => {
    if (event.target === projectGalleryModal) closeProjectGallery();
});

document.addEventListener('keydown', event => {
    if (projectGalleryModal.hidden) return;

    if (event.key === 'Escape') {
        closeProjectGallery();
    } else if (event.key === 'ArrowLeft' && activeProjectMedia.length > 1) {
        changeProjectMedia(-1);
    } else if (event.key === 'ArrowRight' && activeProjectMedia.length > 1) {
        changeProjectMedia(1);
    } else if (event.key === 'Tab') {
        const focusableElements = [...projectGalleryModal.querySelectorAll('button:not([disabled])')].filter(button => !button.hidden);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});

const contactForm = document.querySelector('#contact-form');
const contactToast = document.querySelector('#form-toast');
const contactToastMessage = contactToast.querySelector('.form-toast__message');
const contactSubmitButton = contactForm.querySelector('button[type="submit"]');
let contactToastTimer;
let contactToastHideTimer;

const showContactToast = (message, state) => {
    window.clearTimeout(contactToastTimer);
    window.clearTimeout(contactToastHideTimer);
    contactToastMessage.textContent = message;
    contactToast.dataset.state = state;
    contactToast.hidden = false;
    window.requestAnimationFrame(() => contactToast.classList.add('is-visible'));

    contactToastTimer = window.setTimeout(() => {
        contactToast.classList.remove('is-visible');
        contactToastHideTimer = window.setTimeout(() => {
            contactToast.hidden = true;
        }, 250);
    }, 5000);
};

contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    contactSubmitButton.disabled = true;
    contactSubmitButton.setAttribute('aria-busy', 'true');
    contactSubmitButton.textContent = 'Sending...';

    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
            showContactToast('Your message could not be sent. Please try again later.', 'error');
            return;
        }

        contactForm.reset();
        showContactToast('Thanks! Your message was sent successfully.', 'success');
    } catch (error) {
        console.error('Contact form submission failed:', error);
        showContactToast('Could not send your message. Check your connection and try again.', 'error');
    } finally {
        contactSubmitButton.disabled = false;
        contactSubmitButton.removeAttribute('aria-busy');
        contactSubmitButton.textContent = 'Submit';
    }
});

const revealCards = document.querySelectorAll('.service-card, .port-box');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('card-reveal-ready');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const card = entry.target;
            card.classList.add('is-visible');
            observer.unobserve(card);
            window.setTimeout(() => card.style.removeProperty('--reveal-delay'), 900);
        });
    }, {
        threshold: .12,
        rootMargin: '0px 0px -32px 0px'
    });

    revealCards.forEach(card => {
        const cardsInGrid = [...card.parentElement.children].filter(element =>
            element.matches('.service-card, .port-box')
        );
        const columns = card.matches('.service-card') ? 3 : 2;
        const stagger = (cardsInGrid.indexOf(card) % columns) * 90;

        card.style.setProperty('--reveal-delay', `${stagger}ms`);
        revealObserver.observe(card);
    });
} else {
    revealCards.forEach(card => card.classList.add('is-visible'));
}