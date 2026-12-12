// Site-wide "coming soon" contact/waitlist toast. Nothing is sent or stored.
// The sentence comes from src/proposed_offer.json via the toast data-message
// attribute that build.mjs writes. This file does not keep a second copy.
(function () {
  const toast = document.getElementById('site-toast');
  const MESSAGE = toast ? toast.getAttribute('data-message') : '';
  let timer = 0;

  function showContactSoonToast() {
    if (!toast || !MESSAGE) return;
    toast.textContent = MESSAGE;
    toast.classList.add('is-visible');
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 5000);
  }

  window.showContactSoonToast = showContactSoonToast;

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target.closest && event.target.closest('.js-contact-soon');
    if (!target || !MESSAGE) return;
    event.preventDefault();
    showContactSoonToast();
  });
})();
