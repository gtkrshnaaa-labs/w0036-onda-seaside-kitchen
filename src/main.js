(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // Menu tabs
  var menuTabs = Array.from(document.querySelectorAll('[data-menu-tab]'));
  if (menuTabs.length) {
    var menuPanels = Array.from(document.querySelectorAll('[data-menu-panel]'));
    var menuStatus = document.getElementById('menu-status');
    function showMenuTab(id) {
      menuTabs.forEach(function (tab) { tab.setAttribute('aria-pressed', String(tab.dataset.menuTab === id)); });
      menuPanels.forEach(function (panel) { panel.hidden = panel.dataset.menuPanel !== id; });
      var active = menuPanels.find(function (panel) { return panel.dataset.menuPanel === id; });
      if (active && menuStatus) {
        var label = active.querySelector('h2').textContent;
        var count = active.querySelectorAll('.menu-item').length;
        menuStatus.textContent = label + ' / ' + count + ' plates';
      }
    }
    menuTabs.forEach(function (tab) {
      tab.addEventListener('click', function () { showMenuTab(tab.dataset.menuTab); });
    });
    showMenuTab(menuTabs[0].dataset.menuTab);
  }

  // Reservation planner
  var reserveForm = document.getElementById('reserve-form');
  if (reserveForm) {
    var dateSelect = document.getElementById('res-date');
    var occasionSelect = document.getElementById('res-occasion');
    var timeRadios = Array.from(reserveForm.querySelectorAll('input[name="time"]'));
    var seatingRadios = Array.from(reserveForm.querySelectorAll('input[name="seating"]'));
    var partyOutput = document.getElementById('party-count');
    var partyDec = reserveForm.querySelector('[data-party-dec]');
    var partyInc = reserveForm.querySelector('[data-party-inc]');
    var nameInput = document.getElementById('res-name');
    var emailInput = document.getElementById('res-email');
    var notesInput = document.getElementById('res-notes');
    var sumParty = document.getElementById('res-summary-party');
    var sumWhen = document.getElementById('res-summary-when');
    var sumSeat = document.getElementById('res-summary-seat');
    var sumOccasion = document.getElementById('res-summary-occasion');
    var resHint = document.getElementById('res-hint');
    var resStatus = document.getElementById('res-status');
    var resResult = document.getElementById('res-result');
    var party = 2;
    var MAX_PARTY = 10;

    function selectedTime() {
      var checked = timeRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : timeRadios[0].value;
    }
    function selectedSeating() {
      var checked = seatingRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : seatingRadios[0].value;
    }
    function hintFor() {
      if (party >= 7) return 'For seven or more we will call to arrange a set menu and a longer table.';
      var time = selectedTime();
      if (time === '12:00' || time === '13:30') return 'Perfect for a long lunch. The kitchen sends out bread while you decide.';
      if (selectedSeating() === 'Terrace') return 'Terrace tables catch the evening sun until about eight. Bring a layer for later.';
      if (selectedSeating() === 'Counter') return 'Counter seats look straight into the pass. Best for two and very good for squid.';
      return 'Dinner service runs at an easy pace. The lemon tart has been known to sell out.';
    }
    function updateReserve() {
      partyOutput.textContent = String(party);
      partyDec.disabled = party <= 1;
      partyInc.disabled = party >= MAX_PARTY;
      sumParty.textContent = 'Table for ' + party;
      sumWhen.textContent = dateSelect.value + ' / ' + selectedTime();
      sumSeat.textContent = selectedSeating();
      sumOccasion.textContent = occasionSelect.value;
      resHint.textContent = hintFor();
    }
    function renderResult(booking) {
      resResult.hidden = false;
      resResult.innerHTML = '<div class="res-result__inner"><p class="kicker">Table held / ' + booking.reference + '</p>' +
        '<h2>Grazie, ' + booking.name + '. Your table is pencilled in.</h2>' +
        '<p>We have <strong>' + booking.party + (booking.party === 1 ? ' seat' : ' seats') + '</strong> for you on <strong>' + booking.date + ' at ' + booking.time + '</strong> in the <strong>' + booking.seating + '</strong>.</p>' +
        '<p>Occasion: ' + booking.occasion + (booking.notes ? '. Notes for the kitchen: ' + booking.notes : '') + '. A confirmation will go to ' + booking.email + '. Tables are held for fifteen minutes.</p></div>';
    }
    partyDec.addEventListener('click', function () { party = Math.max(1, party - 1); updateReserve(); });
    partyInc.addEventListener('click', function () { party = Math.min(MAX_PARTY, party + 1); updateReserve(); });
    reserveForm.addEventListener('change', updateReserve);
    reserveForm.addEventListener('submit', function (event) {
      event.preventDefault();
      resStatus.classList.remove('is-error');
      if (!reserveForm.checkValidity()) {
        resStatus.textContent = 'Add your name and a valid email so we can confirm the table.';
        resStatus.classList.add('is-error');
        reserveForm.reportValidity();
        return;
      }
      var digest = 0;
      var combined = nameInput.value + emailInput.value + dateSelect.value + selectedTime();
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 5)) % 9000;
      var booking = {
        reference: 'OD-2026-' + String(1000 + digest),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        date: dateSelect.value,
        time: selectedTime(),
        party: party,
        seating: selectedSeating(),
        occasion: occasionSelect.value,
        notes: notesInput.value.trim()
      };
      Site.storage.set('onda-booking', booking);
      renderResult(booking);
      resStatus.textContent = 'Table saved on this device. A confirmation will follow by email.';
      Site.toast('Table held: ' + booking.reference);
      resResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    updateReserve();
    var saved = Site.storage.get('onda-booking', null);
    if (saved && saved.reference) renderResult(saved);
  }
})();
