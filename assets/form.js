// Sends the enquiry form to the business inbox, because GitHub Pages cannot receive forms.
// WEB3FORMS_KEY: the public key from web3forms.com. While it is empty, the form uses formsubmit.co.
const WEB3FORMS_KEY = '';
const form = document.getElementById('quote');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('button');
  const status = form.querySelector('[role=status]');
  const data = Object.fromEntries(new FormData(form));
  const payload = WEB3FORMS_KEY
    ? { access_key: WEB3FORMS_KEY, subject: data._subject, from_name: 'Premium Dumbwaiters website', name: data.name, email: data.email, phone: data.phone, message: data.message }
    : data;
  if (data._honey) return;
  button.disabled = true;
  button.textContent = 'Sending';
  status.textContent = '';
  try {
    const res = await fetch(WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : form.action.replace('.co/', '.co/ajax/'), {
      signal: AbortSignal.timeout(15000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const reply = await res.json();
    if (!res.ok || String(reply.success) !== 'true') throw new Error(reply.message);
    form.reset();
    status.textContent = 'Thank you. Your message has been sent.';
  } catch (err) {
    // Never lose a lead: keep what was typed, and offer the phone and a ready-made email instead.
    const body = ['Name', 'Email', 'Phone', 'Message'].map(k => k + ': ' + (data[k.toLowerCase()] || '')).join('\n');
    const link = document.createElement('a');
    link.href = 'mailto:premiumdumbwaiters@gmail.com?subject=Website%20enquiry&body=' + encodeURIComponent(body);
    link.textContent = 'send it by email';
    status.append('Your message was not sent. Please call 1300 330 001 or ', link, '.');
  }
  button.disabled = false;
  button.textContent = 'Send message';
});
