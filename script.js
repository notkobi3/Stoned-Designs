const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

document.querySelectorAll('.add-button').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('added');
  const added = button.classList.contains('added');
  button.innerHTML = added ? 'Added to interest list <span>✓</span>' : 'Add to interest list <span>+</span>';
}));

const input = document.querySelector('#file-input');
const uploadCopy = document.querySelector('#upload-label b');
input.addEventListener('change', () => {
  uploadCopy.textContent = input.files.length ? `${input.files.length} file${input.files.length > 1 ? 's' : ''} selected` : 'Drop inspiration here or browse';
});

document.querySelector('#inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('.form-status');
  status.textContent = 'Thanks — your inquiry is ready to send!';
  event.currentTarget.querySelector('.submit-button').innerHTML = 'Inquiry received <span>✓</span>';
});
document.querySelector('#year').textContent = new Date().getFullYear();
