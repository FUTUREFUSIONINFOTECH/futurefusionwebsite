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

// FormSubmit AJAX
function connectFormSubmit(formId, messageId) {

    const form = document.getElementById(formId);
    const messageBox = document.getElementById(messageId);

    if (!form || !messageBox) return;

    form.addEventListener('submit', async function (e) {

        e.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;

        button.disabled = true;
        button.innerHTML =
            'Sending... <i class="fas fa-spinner fa-spin"></i>';

        messageBox.className = 'form-message info';
        messageBox.style.display = 'block';
        messageBox.innerHTML =
            'Submitting your enquiry. Please wait...';

        try {

            const formData = new FormData(form);

            const response = await fetch(
                'https://formsubmit.co/ajax/futurefusioninfotech@gmail.com',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const result = await response.json();

            if (
                response.ok &&
                (result.success === true ||
                 result.success === 'true')
            ) {

                messageBox.className = 'form-message success';

                messageBox.innerHTML =
                    '✅ Thank you! Your enquiry has been submitted successfully. We will contact you shortly.';

                form.reset();

            } else {

                throw new Error(
                    result.message || 'Submission failed'
                );
            }

        } catch (error) {

            console.error(error);

            messageBox.className = 'form-message error';

            messageBox.innerHTML =
                '❌ Sorry! Unable to submit your enquiry. Please try again later or contact us directly by email.';

        } finally {

            button.disabled = false;
            button.innerHTML = originalText;
        }
    });
}

// Contact Form
connectFormSubmit(
    'contactForm',
    'formSuccess'
);

// Business Enquiry Form
connectFormSubmit(
    'businessEnquiryForm',
    'businessFormSuccess'
);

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
