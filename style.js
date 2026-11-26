document.addEventListener('DOMContentLoaded', function () {
  var frame = document.getElementById('formFrame');
  var loader = document.getElementById('loader');
  var setupFlag = document.getElementById('setupFlag');

  var frameSrc = frame.getAttribute('src');
  var isPlaceholder = !frameSrc || frameSrc.indexOf('FORM_EMBED_URL') !== -1;

  if (isPlaceholder) {
    setupFlag.classList.add('show');
    loader.classList.add('hidden');
    return;
  }

  frame.addEventListener('load', function () {
    loader.classList.add('hidden');
  });
});
