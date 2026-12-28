/* Service Appointment: the booking form. Checks at least one service, every starred
   field, an email, a 10-digit phone, a preferred date from tomorrow on (a weekday —
   service is open Monday to Friday) and a VIN of 17 characters when one is given.
   No endpoint yet: a valid form says so, as every form on this preview does. */
(function () {
  var form = document.getElementById('pr-svc');
  if (!form) return;
  var sent = form.querySelector('.pr-vform__actions .pr-pop__sent');
  var checks = [].slice.call(form.querySelectorAll('input[name="service[]"]'));
  var checksBox = form.querySelector('.pr-svc__checks');
  var dates = [].slice.call(form.querySelectorAll('input[type=date]'));
  var TBC = 'Sending to be confirmed — no service is connected to this preview yet.';

  /* the earliest day is tomorrow */
  var t = new Date(); t.setDate(t.getDate() + 1);
  var min = t.toISOString().slice(0, 10);
  dates.forEach(function (d) { d.min = min; });

  var fields = [].slice.call(form.querySelectorAll('[required]'));
  var vin = form.querySelector('[name=vin]');
  fields.concat(vin, dates).forEach(function (i) {
    var clear = function () { i.classList.remove('is-invalid'); sent.textContent = ''; };
    i.addEventListener('input', clear); i.addEventListener('change', clear);
  });
  checks.forEach(function (c) { c.addEventListener('change', function () { checksBox.classList.remove('is-invalid'); sent.textContent = ''; }); });

  var weekend = function (v) { var d = new Date(v + 'T12:00:00'); return d.getDay() === 0 || d.getDay() === 6; };
  var bad = function (i) {
    var v = (i.value || '').trim();
    if (i === vin) return v !== '' && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(v);
    if (i.type === 'date') return (i.required && !v) || (v !== '' && (v < min || weekend(v)));
    if (!v) return !!i.required;
    if (i.type === 'email') return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (i.type === 'tel') return v.replace(/\D/g, '').length < 10;
    return false;
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sent.textContent = '';
    var first = null;
    var none = !checks.some(function (c) { return c.checked; });
    checksBox.classList.toggle('is-invalid', none);
    if (none) first = checks[0];
    fields.concat(vin, dates).forEach(function (i) {
      if (!i) return;
      var b = bad(i); i.classList.toggle('is-invalid', b); if (b && !first) first = i;
    });
    if (first) {
      first.focus();
      if (none && first === checks[0]) sent.textContent = 'Choose at least one service.';
      else if (first.type === 'date') sent.textContent = 'Choose a weekday from tomorrow on — service is open Monday to Friday.';
      return;
    }
    sent.textContent = TBC;
  });
})();
