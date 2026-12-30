// Sends the enquiry form to the business inbox through web3forms.com, because GitHub Pages cannot receive forms.
const form = document.getElementById('quote');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const button = form.querySelector('button');
  const status = form.querySelector('[role=status]');
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return;
  button.disabled = true;
  button.textContent = 'Sending';
  status.textContent = '';
  try {
    const res = await fetch(form.action, {
      signal: AbortSignal.timeout(15000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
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
