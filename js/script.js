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


// FormSubmit AJAX - No page redirect
function connectFormSubmit(formId, successId) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);

    if (!form || !success) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const submitButton = form.querySelector('button[type="submit"]');

        if (!submitButton) return;

        const originalButtonText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        success.style.display = 'block';
        success.textContent = 'Sending your enquiry. Please wait...';

        try {
            const formData = Object.fromEntries(
                new FormData(form).entries()
            );

            const response = await fetch(
                'https://formsubmit.co/ajax/futurefusioninfotech@gmail.com',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (
                !response.ok ||
                String(result.success).toLowerCase() !== 'true'
            ) {
                throw new Error(
                    result.message || 'Unable to submit your enquiry.'
                );
            }

            success.textContent =
                'Thank you! Your enquiry has been submitted successfully. We will contact you shortly.';

            form.reset();

        } catch (error) {
            console.error('Form submission error:', error);

            success.textContent =
                'Sorry! Unable to submit your enquiry. Please try again or contact us by email.';

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}

// Contact Us Form
connectFormSubmit('contactForm', 'formSuccess');

// Business Opportunity Form
connectFormSubmit('businessEnquiryForm', 'businessFormSuccess');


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
