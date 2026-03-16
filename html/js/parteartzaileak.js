function toggle(el) {
  const body = el.querySelector('.mara-card-body');
  const isOpen = body.classList.contains('open');

  document.querySelectorAll('.mara-card-body.open').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.mara-item.open').forEach(i => i.classList.remove('open'));

  if (!isOpen) {
    body.classList.add('open');
    el.classList.add('open');
  }
}