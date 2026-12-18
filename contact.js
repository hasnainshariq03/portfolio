
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const contactEmail = document.querySelector('.contact-list a[href^="mailto:"]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const reply = String(data.get('email')).trim();
    const subject = String(data.get('subject')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !subject || !message) {
      const field = form.elements[!name ? 'name' : !subject ? 'subject' : 'message'];
      field.value = '';
      field.reportValidity();
      return;
    }
    const body = message + '\r\n\r\nFrom: ' + name + '\r\nReply email: ' + reply;
    window.location.href = contactEmail.getAttribute('href') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
