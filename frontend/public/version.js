document.querySelectorAll('.app-version').forEach((el) => {
  el.textContent = `v${window.APP_VERSION}`;
});
