/* Copyright 2026 Jon Ippolito, MIT License: https://opensource.org/license/mit */
/* Which way to slide. Load this with a plain <script src> in the head, not a module or defer: the event fires before the first paint, so a late script misses it. */
const pageOrder = ['index', 'work', 'contact'];
const placeInOrder = address => {
  const filename = new URL(address).pathname.split('/').pop();
  return pageOrder.indexOf(filename.replace('.html', '') || 'index');
};
addEventListener('pagereveal', event => {
  /* Where the browser doesn't say which page came before, pages still slide, always forwards. */
  const previousAddress = window.navigation?.activation?.from?.url;
  if (!event.viewTransition?.types || !previousAddress) return;
  if (placeInOrder(location.href) < placeInOrder(previousAddress)) event.viewTransition.types.add('back');
});
