// Theme toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Show/hide project details
document.querySelectorAll('.details-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    const isHidden = details.hasAttribute('hidden');
    if (isHidden) {
      details.removeAttribute('hidden');
      button.textContent = 'Hide details';
    } else {
      details.setAttribute('hidden', '');
      button.textContent = 'Show details';
    }
  });
});

// Simple form handler
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = 'Thanks for your message! (Demo only)';
  form.reset();
});