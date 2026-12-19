document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  if (!button || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  };

  button.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      button.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !button.contains(event.target)) closeMenu();
  });
});

// Accessible image lightbox for the school gallery
const galleryLinks = document.querySelectorAll('[data-lightbox]');
if (galleryLinks.length) {
  const box = document.createElement('div'); box.className = 'lightbox'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','Просмотр фотографии');
  const image = document.createElement('img'); const close = document.createElement('button'); close.type='button'; close.setAttribute('aria-label','Закрыть'); close.textContent='×'; box.append(image,close); document.body.append(box);
  const hide=()=>{box.classList.remove('open');image.removeAttribute('src');};
  galleryLinks.forEach(link=>link.addEventListener('click',e=>{e.preventDefault();image.src=link.href;image.alt=link.querySelector('img')?.alt||'';box.classList.add('open');close.focus();}));
  close.addEventListener('click',hide); box.addEventListener('click',e=>{if(e.target===box)hide();}); document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
}
