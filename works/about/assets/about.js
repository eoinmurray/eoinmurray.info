// Keep the public link in standalone exports and follow sibling routes in local previews.
if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
  document.getElementById('cv').href = '../cv/';
}
