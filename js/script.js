// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navbar = document.getElementById('navbar');

if (mobileToggle && navbar) {
  mobileToggle.addEventListener('click', () => {
    navbar.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
    });
  });
}

// Pre-select Service in Contact Form when clicking "Enquire Now" on a Service Card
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
      if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Contact Form Submission Handling
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (formSuccess) {
      formSuccess.style.display = 'block';
    }
    this.reset();
    setTimeout(() => {
      if (formSuccess) formSuccess.style.display = 'none';
    }, 6000);
  });
}

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 110;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);
    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
});


// Demo Projects Category Filter
(() => {
  const filterButtons = document.querySelectorAll('.demo-filter-btn');
  const projectCards = document.querySelectorAll('.demo-project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      const selectedCategory = button.dataset.demoFilter;

      projectCards.forEach((card) => {
        const cardCategories = (card.dataset.demoCategory || '').split(/\s+/);
        const matches = selectedCategory === 'all' ||
          cardCategories.includes(selectedCategory);
        card.hidden = !matches;
      });
    });

    button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
  });
})();
