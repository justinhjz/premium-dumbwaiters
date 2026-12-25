document.addEventListener('submit', e => {
  // GitHub Pages cannot receive forms, so this opens an email with the details filled in.
  e.preventDefault();
  const lines = [...e.target.querySelectorAll('input,textarea,select')].filter(f => f.value)
    .map(f => f.name + ': ' + f.value);
  location.href = 'mailto:premiumdumbwaiters@gmail.com?subject=' + encodeURIComponent('Quote or tender inquiry') + '&body=' + encodeURIComponent(lines.join('\n'));
});
