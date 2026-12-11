/* Shared renderer for the hotel tap pages.
   Each page supplies its own CLIENT block at the top of the HTML;
   this file turns that data into the lists and fills the labels.
   Design lives in each page's CSS. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var c = (typeof CLIENT !== 'undefined') ? CLIENT : (window.CLIENT || {});

  function tel(n) { return 'tel:' + String(n).replace(/\s+/g, ''); }
  function pretty(n) {
    var d = String(n).replace(/[^0-9]/g, '');
    if (d.length === 12 && d.slice(0, 2) === '91') return '+91 ' + d.slice(2, 7) + ' ' + d.slice(7);
    if (d.length === 10) return d.slice(0, 5) + ' ' + d.slice(5);
    if (d.length > 10) return '+' + d.slice(0, d.length - 10) + ' ' + d.slice(-10, -5) + ' ' + d.slice(-5);
    return String(n);
  }
  function wa(num, msg) {
    return 'https://wa.me/' + String(num).replace(/[^0-9]/g, '') + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function money(v) {
    var n = parseInt(String(v).replace(/[^0-9]/g, ''), 10) || 0;
    return n.toLocaleString('en-IN');
  }
  var CHEV = '<svg class="chev" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OUT = '<svg class="out" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var tc = $('themeColor');
  if (tc && c.themeColor) tc.setAttribute('content', c.themeColor);
  document.title = (c.nameFull || c.name || 'Tap card') + ' · tap card';

  /* ---------- intro ---------- */
  var intro = $('intro');
  var iName = $('seqName');
  if (iName) iName.textContent = c.name || '';
  var fig = $('iFig');
  if (fig) {
    if (c.introFigure) { fig.src = c.introFigure; fig.alt = ''; }
    else { fig.style.display = 'none'; }
  }
  if (intro) {
    var skip = function () { intro.classList.add('gone'); };
    intro.addEventListener('click', skip);
    setTimeout(skip, (c.introMs || 3400));
  }

  /* ---------- photographs ---------- */
  if (c.photos) {
    Object.keys(c.photos).forEach(function (k) {
      var n = document.querySelector('[data-photo="' + k + '"]');
      if (n) n.style.backgroundImage = 'url("' + c.photos[k] + '")';
    });
  }

  /* ---------- hero ---------- */
  var heroImg = $('heroImg');
  if (heroImg && c.heroImage) { heroImg.src = c.heroImage; heroImg.alt = c.nameFull || c.name; }
  if ($('heroName')) $('heroName').textContent = c.name || '';
  if ($('heroEyebrow')) $('heroEyebrow').textContent = c.eyebrow || '';
  if ($('heroFull')) $('heroFull').textContent = c.nameFull || c.name || '';

  /* gallery (modern layout) */
  var gal = $('gallery');
  if (gal) {
    (c.gallery || []).forEach(function (src, i) {
      var im = document.createElement('img');
      im.src = src; im.alt = ''; im.loading = i ? 'lazy' : 'eager';
      gal.appendChild(im);
    });
  }

  /* website button */
  var site = String(c.websiteUrl || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  ['website', 'website2'].forEach(function (id) {
    var a = $(id);
    if (!a) return;
    a.href = c.websiteUrl || '#';
    a.target = '_blank'; a.rel = 'noopener';
    var lab = a.querySelector('.site-label');
    if (lab) lab.textContent = site;
  });

  /* ---------- rating ---------- */
  if (c.rating && c.rating.value) {
    if ($('ratingBig')) $('ratingBig').textContent = c.rating.value;
    if ($('ratingCount')) $('ratingCount').textContent = (c.rating.count ? c.rating.count + ' ' : '') + 'Google reviews';
    var st = $('stars');
    if (st) {
      [1, 2, 3, 4, 5].forEach(function (n) {
        var b = el('button', 'star', '');
        b.type = 'button';
        b.setAttribute('aria-label', n + ' out of 5');
        b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
        b.addEventListener('click', function () {
          if (n >= 4) window.open(c.reviewUrl || c.websiteUrl, '_blank', 'noopener');
          else window.open(wa(c.whatsapp, (c.whatsappMsg || 'Hello') + ' (I rated my stay ' + n + ' out of 5)'), '_blank', 'noopener');
        });
        st.appendChild(b);
      });
    }
  } else if ($('rateSec')) { $('rateSec').hidden = true; }

  /* ---------- rooms ---------- */
  var rooms = $('rooms');
  if (rooms) {
    (c.rooms || []).forEach(function (r) {
      var row = el('a', 'room');
      row.href = c.websiteUrl || '#';
      row.target = '_blank'; row.rel = 'noopener';
      if (r.photo) {
        var im = document.createElement('img');
        im.src = r.photo; im.alt = r.name; im.loading = 'eager';
        row.appendChild(im);
      }
      var t = el('div', 'room-t');
      t.appendChild(el('b', null, r.name));
      t.appendChild(el('i', null, r.size || ''));
      row.appendChild(t);
      var rate = el('div', 'room-rate');
      rate.innerHTML = '\u20B9' + money(r.rate) + '<small>a night</small>';
      row.appendChild(rate);
      rooms.appendChild(row);
    });
    if (!(c.rooms || []).length && $('roomsSec')) $('roomsSec').hidden = true;
  }

  /* ---------- front desk ---------- */
  var desk = $('desk');
  if (desk) {
    var rows = c.deskRows || [
      { label: 'Reception', note: 'Bookings, checkout, anything', phone: (c.phones || {}).reception },
      { label: 'Room service', note: 'Food and drinks to your room', phone: (c.phones || {}).roomService },
      { label: 'Housekeeping', note: 'Towels, water, cleaning', phone: (c.phones || {}).housekeeping }
    ];
    rows.forEach(function (l) {
      if (!l.phone && !l.whatsapp) return;
      var a = document.createElement('a');
      a.className = 'row';
      if (l.whatsapp) { a.href = wa(l.whatsapp, c.whatsappMsg); a.target = '_blank'; a.rel = 'noopener'; }
      else { a.href = tel(l.phone); }
      var t = el('div', 'row-t');
      t.appendChild(el('b', null, l.label));
      t.appendChild(el('i', null, l.note));
      a.appendChild(t);
      a.appendChild(el('span', 'row-v', l.value || (l.whatsapp ? 'WhatsApp' : pretty(l.phone))));
      a.innerHTML += CHEV;
      desk.appendChild(a);
    });
  }

  /* ---------- wifi ---------- */
  if (c.wifi && c.wifi.network) {
    if ($('wifiName')) $('wifiName').textContent = c.wifi.network;
    if ($('wifiPass')) $('wifiPass').textContent = c.wifi.password || '';
    var cp = $('wifiCopy');
    if (cp) {
      cp.addEventListener('click', function () {
        var v = c.wifi.password || '';
        var done = function () {
          var old = cp.textContent;
          cp.textContent = 'Copied';
          setTimeout(function () { cp.textContent = old; }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(v).then(done, function () {});
        } else {
          var ta = document.createElement('textarea');
          ta.value = v; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    }
  } else if ($('wifiSec')) { $('wifiSec').hidden = true; }

  /* ---------- good to know ---------- */
  if ($('stayHours')) {
    $('stayHours').textContent = (c.checkIn ? 'In ' + c.checkIn : '') + (c.checkOut ? '  ·  Out ' + c.checkOut : '');
  }
  var rules = $('rules');
  if (rules) {
    if (c.checkIn) { var a1 = el('li'); a1.appendChild(el('span', null, 'Check-in')); a1.appendChild(el('span', null, c.checkIn)); rules.appendChild(a1); }
    if (c.checkOut) { var a2 = el('li'); a2.appendChild(el('span', null, 'Check-out')); a2.appendChild(el('span', null, c.checkOut)); rules.appendChild(a2); }
    (c.houseRules || []).forEach(function (r) {
      var li = el('li'); li.appendChild(el('span', null, r)); li.appendChild(el('span', null, '')); rules.appendChild(li);
    });
  }

  /* ---------- eat & drink ---------- */
  var rest = $('restaurants');
  if (rest) {
    (c.restaurants || []).forEach(function (r) {
      var d = el('div', 'rest');
      d.appendChild(el('b', null, r.name));
      d.appendChild(el('i', null, r.note || ''));
      rest.appendChild(d);
    });
  }
  var fm = $('menu');
  if (fm) {
    (c.foodMenu || []).forEach(function (m) {
      var row = el('div', 'menu-row');
      row.appendChild(el('span', null, m.name));
      row.appendChild(el('span', 'menu-dot'));
      row.appendChild(el('span', 'menu-price', '\u20B9' + m.price));
      fm.appendChild(row);
    });
  }
  if ($('menuTitle')) $('menuTitle').textContent = c.foodMenuTitle || '';

  /* ---------- getting here ---------- */
  var here = $('here');
  if (here) {
    if (c.address) {
      var a = document.createElement('a');
      a.className = 'row'; a.href = c.mapUrl || '#'; a.target = '_blank'; a.rel = 'noopener';
      var t = el('div', 'row-t');
      t.appendChild(el('b', null, 'Directions'));
      t.appendChild(el('i', null, c.address));
      a.appendChild(t);
      a.innerHTML += OUT;
      here.appendChild(a);
    }
    if (c.taxi && c.taxi.phone) {
      var ta = document.createElement('a');
      ta.className = 'row'; ta.href = tel(c.taxi.phone);
      var tt = el('div', 'row-t');
      tt.appendChild(el('b', null, c.taxi.name || 'Taxi'));
      tt.appendChild(el('i', null, 'Call for a pickup'));
      ta.appendChild(tt);
      ta.appendChild(el('span', 'row-v', pretty(c.taxi.phone)));
      here.appendChild(ta);
    }
  }

  /* ---------- UPI ---------- */
  var pay = $('pay');
  if (pay && c.upi && c.upi.vpa) {
    pay.href = 'upi://pay?pa=' + encodeURIComponent(c.upi.vpa) + '&pn=' + encodeURIComponent(c.upi.payee || c.name) + '&cu=INR';
    if ($('payNote')) $('payNote').textContent = 'Opens your UPI app with ' + c.upi.vpa + ' filled in';
  } else if (pay && $('paySec')) { $('paySec').hidden = true; }

  /* ---------- footer ---------- */
  if ($('mono')) $('mono').textContent = c.initials || (c.name || '').charAt(0);
  var f = $('foot');
  if (f) {
    f.innerHTML = '';
    f.appendChild(document.createTextNode((c.nameFull || c.name) + (c.established ? ' · Est. ' + c.established : '')));
    f.appendChild(document.createElement('br'));
    f.appendChild(document.createTextNode(c.address || ''));
    f.appendChild(document.createElement('br'));
    var s = document.createElement('a');
    s.href = c.websiteUrl; s.target = '_blank'; s.rel = 'noopener'; s.textContent = site;
    f.appendChild(s);
  }

  /* content is never hidden behind motion */
  [].forEach.call(document.querySelectorAll('.rv'), function (e) { e.classList.add('in'); });
})();
