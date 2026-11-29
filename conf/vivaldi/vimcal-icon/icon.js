// Vimcal replaces its favicon with a 49x48 "day<N>.png" (updateFavicon() in
// its bundle). Vivaldi hands an --app window's favicon to KWin as the window
// icon, so the task switcher shows it stretched and pixelated (or a globe
// while the swap loads). Pin every icon link to the 192px logo instead.
// Runs in the page's world so it can intercept Vimcal's own `link.href = ...`.
(() => {
  const ICON = new URL("/logo192.png", location.origin).href;
  const isIcon = (el) => /(^|\s)icon(\s|$)/i.test(el.getAttribute("rel") || "");
  const href = Object.getOwnPropertyDescriptor(HTMLLinkElement.prototype, "href");
  Object.defineProperty(HTMLLinkElement.prototype, "href", {
    ...href,
    set(v) { href.set.call(this, isIcon(this) ? ICON : v); },
  });
  const pin = () => {
    for (const l of document.querySelectorAll('link[rel~="icon" i]'))
      if (l.href !== ICON) l.setAttribute("href", ICON);
  };
  new MutationObserver(pin).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ["href", "rel"],
  });
  pin();
})();
