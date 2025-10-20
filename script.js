
// Simple client-side form handler and smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector('#contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const phone = data.get('phone')?.toString().trim();
    const message = data.get('message')?.toString().trim();

    if (!name || !email || !message){
      alert('Please fill name, email, and message.');
      return;
    }
    // Compose an email via mailto link (can be replaced with Formspree or backend later)
    const subject = encodeURIComponent('New Inquiry - Titan Home Systems');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
    );
    window.location.href = `mailto:awmontgomery@gmail.com?subject=${subject}&body=${body}`;
  });
});
