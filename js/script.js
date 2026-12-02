// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navbar = document.getElementById('navbar');

if (mobileToggle && navbar) {
    mobileToggle.addEventListener('click', () => {
        navbar.classList.toggle('open');
    });

    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
        });
    });
}

// Pre-select Service in Contact Form
document.querySelectorAll('.read-more[data-service]').forEach(btn => {
    btn.addEventListener('click', () => {
        const serviceName = btn.getAttribute('data-service');
        const selectEl = document.getElementById('serviceSelect');

        if (selectEl && serviceName) {
            selectEl.value = serviceName;
        }
    });
});

// Showcase Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const showcaseItems = document.querySelectorAll('.showcase-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        showcaseItems.forEach(item => {
            if (
                filterValue === 'all' ||
                item.getAttribute('data-category') === filterValue
            ) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Show loading text before normal POST submit
function attachSubmitLoader(formId) {
    const form = document.getElementById(formId);

    if (!form) return;

    form.addEventListener('submit', () => {
        const submitButton = form.querySelector('button[type="submit"]');

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML =
                'Sending... <i class="fas fa-spinner fa-spin"></i>';
        }
    });
}

attachSubmitLoader('contactForm');
attachSubmitLoader('businessEnquiryForm');

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 110;
        const sectionId = current.getAttribute('id');

        const navLink = document.querySelector(
            `.nav-links a[href*="${sectionId}"]`
        );

        if (navLink) {
            if (
                scrollY > sectionTop &&
                scrollY <= sectionTop + sectionHeight
            ) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});
window.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);

    // Contact Form
    if (params.get('contact_success') === 'true') {

        const msg = document.getElementById(
            'contactSuccessMessage'
        );

        if (msg) {
            msg.style.display = 'block';
        }
    }

    // Business Form
    if (params.get('business_success') === 'true') {

        const msg = document.getElementById(
            'businessSuccessMessage'
        );

        if (msg) {
            msg.style.display = 'block';
        }
    }

    // Remove URL parameters
    window.history.replaceState(
        {},
        document.title,
        window.location.pathname + window.location.hash
    );
});
