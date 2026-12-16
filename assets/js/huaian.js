(() => {
  const gallery = document.querySelector('.ha-gallery');
  const rail = gallery.querySelector('.ha-rail');
  const buttons = [...rail.querySelectorAll('button')];
  const screens = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  function select(index) {
    screens.forEach((figure, i) => {
      figure.hidden = i !== index;
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      const next = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: buttons.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const n = (next + buttons.length) % buttons.length;
      select(n);
      buttons[n].focus();
    });
  });
  select(0);
  rail.hidden = false;
  // The shared site viewer handles zoom, escape, and arrow keys.
  document.addEventListener('click', event => {
    if (!event.target.closest('.ha-open')) return;
    const dialog = document.querySelector('dialog.nl-viewer[open]');
    if (!dialog) return;
    dialog.addEventListener('close', () => {
      const link = dialog.querySelector('[data-open]').href;
      const selected = screens.findIndex(figure => figure.querySelector('a').href === link);
      if (selected !== -1) {
        select(selected);
        screens[selected].querySelector('a').focus({preventScroll:true});
      }
    }, {once:true});
  });
})();
