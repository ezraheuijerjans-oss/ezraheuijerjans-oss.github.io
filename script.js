// Klik op een afbeelding om hem groot te bekijken; klik nogmaals of druk Esc om te sluiten.
const venster = document.createElement('dialog');
const groot = document.createElement('img');
venster.append(groot);
document.body.append(venster);
venster.addEventListener('click', () => venster.close());
document.querySelectorAll('a.zoom').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  groot.src = a.href;
  groot.alt = a.querySelector('img').alt;
  venster.showModal();
}));
