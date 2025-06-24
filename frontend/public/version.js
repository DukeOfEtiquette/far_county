window.APP_VERSION = '0.0.4';
document.querySelectorAll('.app-version').forEach((el) => {
  el.textContent = `v${window.APP_VERSION}`;
});
