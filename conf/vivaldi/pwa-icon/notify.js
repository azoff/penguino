// Plasma keeps a notification on screen until it's dismissed when the page asks for requireInteraction
// (Vimcal does for every reminder): drop the flag, so it times out into the history like the rest.
(() => {
  const plain = (o) => (o && o.requireInteraction ? { ...o, requireInteraction: false } : o);
  const Native = window.Notification;
  if (Native) {
    window.Notification = class Notification extends Native {
      constructor(title, options) { super(title, plain(options)); }
    };
  }
  const proto = window.ServiceWorkerRegistration?.prototype;
  const show = proto?.showNotification;
  if (show) proto.showNotification = function (title, options) { return show.call(this, title, plain(options)); };
})();
