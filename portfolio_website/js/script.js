// js/script.js
// Hanya 1 file JS untuk proyek (sesuai instruksi)

document.addEventListener('DOMContentLoaded', function () {
  // 1) Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2) Fill greeting using JavaScript to follow workflow:
  // The mockup shows "Hi [Name], Welcome to Website".
  // We'll attempt to read name from localStorage (if previously submitted),
  // otherwise ask via prompt once, if user cancels we keep "Welcome".
  const greetingEl = document.getElementById('greeting');

  // If user already submitted a form earlier, use that name
  const stored = localStorage.getItem('company_profile_name');
  if (stored && stored.trim().length > 0) {
    setGreeting(stored);
  } else {
    // ask once (non-intrusive): this follows the workflow instruction to fill the "Name" via JS
    // If you prefer not to prompt, comment out the next two lines.
    const nameFromPrompt = ''; // leave empty to avoid immediate prompt by default
    // If the mockup needs a fixed name, you can set it here, e.g. const nameFromPrompt = "Henri";
    if (nameFromPrompt) setGreeting(nameFromPrompt);
    else setGreeting(); // will show generic greeting
  }

  // FORM handling and validation
  const form = document.getElementById('contactForm');
  const output = document.getElementById('submittedOutput');
  const formError = document.getElementById('formError');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formError.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    const errors = [];

    // validation rules
    if (name.length < 2) errors.push('Name must be at least 2 characters.');
    if (!validateEmail(email)) errors.push('Please enter a valid email.');
    if (!validatePhone(phone)) errors.push('Phone must contain 7-15 digits (numbers only).');
    if (message.length < 4) errors.push('Message must be at least 4 characters.');

    if (errors.length > 0) {
      formError.textContent = errors.join(' ');
      return;
    }

    // Success: show submitted values on the HTML (workflow requirement)
    const html = `
      <div><strong>Name:</strong> ${escapeHtml(name)}</div>
      <div><strong>Email:</strong> ${escapeHtml(email)}</div>
      <div><strong>Phone:</strong> ${escapeHtml(phone)}</div>
      <div><strong>Message:</strong><div class="submitted-message">${escapeHtml(message)}</div></div>
    `;
    output.innerHTML = '<h4>Submitted Data</h4>' + html;

    // Save name to localStorage so greeting can use it later (mockup behavior)
    localStorage.setItem('company_profile_name', name);
    setGreeting(name);

    // Optionally clear form
    form.reset();
  });

  // helper functions
  function setGreeting(name) {
    if (typeof name === 'string' && name.trim().length > 0) {
      greetingEl.innerHTML = `Hi <span class="g-name">${escapeHtml(name)}</span>, Welcome to Website`;
    } else {
      greetingEl.innerHTML = 'Hi, Welcome to Website';
    }
  }

  function validateEmail(email) {
    // simple email regex (adequate for this exercise)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    // allow only digits, length 7-15
    const digits = phone.replace(/\D/g,'');
    return /^\d{7,15}$/.test(digits);
  }

  // small HTML escape
  function escapeHtml(str){
    return str.replace(/[&<>"']/g, function(m){
      return {
        '&':'&amp;',
        '<':'&lt;',
        '>':'&gt;',
        '"':'&quot;',
        "'":'&#39;'
      }[m];
    });
  }
});
