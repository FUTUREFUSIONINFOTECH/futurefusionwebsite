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

        if (selectEl) {
            selectEl.value = serviceName;
        }
    });
});

// Showcase Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const showcaseItems = document.querySelectorAll('.showcase-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        button.classList.add('active');

        const filterValue = button.dataset.filter;

        showcaseItems.forEach(item => {
            if (
                filterValue === 'all' ||
                item.dataset.category === filterValue
            ) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});



// Active Menu Highlight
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

        if (!navLink) return;

        if (
            scrollY > sectionTop &&
            scrollY <= sectionTop + sectionHeight
        ) {
            navLink.classList.add('active');
        } else {
            navLink.classList.remove('active');
        }
    });
});
