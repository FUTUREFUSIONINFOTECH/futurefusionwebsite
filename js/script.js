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

// Enquiry forms open the visitor's email application with the completed details.
function connectMailForm(formId, successId, subject, fields) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = fields.map(([label, key]) => `${label}: ${data.get(key) || 'Not provided'}`).join('\\n');
    const mailto = `mailto:futurefusioninfotech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (success) {
      success.textContent = 'Your email application will open with the enquiry details. Please send the email to complete your enquiry.';
      success.style.display = 'block';
    }
    window.location.href = mailto;
  });
}

connectMailForm('contactForm', 'formSuccess', 'Website Enquiry - Future Fusion Info Tech', [
  ['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'],
  ['Service / Interest', 'serviceSelect'], ['Message', 'message']
]);

connectMailForm('businessEnquiryForm', 'businessFormSuccess', 'Business Opportunity Enquiry - Future Fusion Info Tech', [
  ['Name', 'name'], ['Email', 'email'], ['Contact Number', 'phone'],
  ['Business Opportunity', 'opportunityType'], ['Preferred Involvement', 'participationType'],
  ['Current Designation', 'currentRole'], ['Current Work / Industry', 'workArea'],
  ['Technical Knowledge', 'technicalLevel'], ['Additional Details', 'details']
]);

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
