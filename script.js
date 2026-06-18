const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!name || !email || !message) {
    feedback.textContent = 'Please complete all fields before sending your message.';
    feedback.style.color = '#b02a37';
    return;
  }

  feedback.textContent = 'Thanks for reaching out, ' + name + '! I’ll reply soon.';
  feedback.style.color = '#1f7a1f';
  form.reset();
});
