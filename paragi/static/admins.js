// Admins page: copy the new PARAGI_USERS value.
document.querySelectorAll('[data-copy]').forEach(function (b) {
  b.addEventListener('click', function () {
    var t = document.getElementById(b.dataset.copy); t.select();
    var ok = function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy value'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(ok, function () { document.execCommand('copy'); ok(); });
    else { document.execCommand('copy'); ok(); }
  });
});
