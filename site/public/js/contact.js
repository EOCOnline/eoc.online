// Contact page: show the address once Turnstile says a person is asking (see worker/index.js).
window.contactReady = function () {
  var out = document.getElementById('contact-result');
  function failed() { out.textContent = 'The check did not work. Please reload the page and try again.'; }
  turnstile.render('#contact-check', {
    sitekey: document.getElementById('contact-check').dataset.sitekey,
    'error-callback': failed,
    callback: function (token) {
      fetch('/api/email', { method: 'POST', body: token })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) {
          var a = document.createElement('a');
          a.href = 'mailto:' + data.email;
          a.textContent = data.email;
          out.replaceChildren('Email us at ', a);
        })
        .catch(failed);
    },
  });
};
