(function () {
  const clean = () => {
    const killAttrs = ['oncontextmenu', 'onkeydown', 'onkeyup', 'onkeypress', 'onmousedown'];
    const all = document.getElementsByTagName('*');
    for (let el of all) {
      killAttrs.forEach(attr => el.removeAttribute(attr));
    }
    document.body.oncontextmenu = null;
    document.body.onkeydown = null;
    document.body.onkeypress = null;
    document.oncontextmenu = null;
    document.onkeydown = null;
    document.onkeypress = null;
  };

  const blockEventSetters = (eventType) => {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, `on${eventType}`);
    Object.defineProperty(HTMLElement.prototype, `on${eventType}`, {
      get: descriptor.get,
      set: function () {}
    });
  };

  ['contextmenu', 'keydown', 'keyup', 'keypress', 'mousedown'].forEach(blockEventSetters);

  window.addEventListener('DOMContentLoaded', () => {
    clean();

    window.addEventListener("contextmenu", e => {
      e.stopPropagation();
    }, true);

    const style = document.createElement('style');
    style.innerHTML = `
      * {
        pointer-events: auto !important;
        user-select: text !important;
      }
    `;
    document.head.appendChild(style);
  }, true);
})();
