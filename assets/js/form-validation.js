/* RACETECH — FORMULARIO BOOKING — VALIDACIÓN */
/* La validación nativa HTML5 (required, type=email) se ejecuta antes de este handler.
   Aquí se añaden mensajes traducidos y la redirección mailto con el cuerpo formateado.
   Nota: $ es document.querySelector, definido en app.js. */

$('#booking-form').addEventListener('submit', function (e) {
  var form = e.currentTarget;
  var data = new FormData(form);

  var errors = [
    (!data.get('name') ? t('formNameEmpty') : null),
    (!data.get('email') ? t('formEmailEmpty') : null),
    (data.get('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email')) ? t('formEmailInvalid') : null),
    (!data.get('date') ? t('formDateEmpty') : null),
    (!data.get('city') ? t('formCityEmpty') : null),
    (!data.get('message') ? t('formMessageEmpty') : null)
  ].filter(Boolean);

  if (errors.length) {
    e.preventDefault();
    $('#form-feedback').textContent = t('formInvalid');
    return;
  }

  // Todo válido: abre el cliente de correo con el cuerpo formateado
  e.preventDefault();
  var body = [
    t('formName') + ': ' + data.get('name'),
    t('formEmail') + ': ' + data.get('email'),
    t('formDate') + ': ' + data.get('date'),
    t('formCity') + ': ' + data.get('city'),
    ' ',
    data.get('message')
  ].join('\n');

  window.location.href = 'mailto:techno.race17@gmail.com?subject=' +
    encodeURIComponent('Racetech — Booking / ' + data.get('city')) +
    '&body=' + encodeURIComponent(body);

  $('#form-feedback').textContent = t('emailUnavailable') + ' techno.race17@gmail.com';
});
