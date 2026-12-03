(function () {
  var STORAGE_KEY = 'easy-bus';

  var params = new URLSearchParams(location.search);
  var isReset = params.get('reset') === '1';
  if (isReset) {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  var SAMPLE_BUSES = [
    {
      name: '90A',
      stops: ['Ukkadam', 'Town Hall', 'Peelamedu', 'Hopes College', 'CIT'],
      arrival: '7:30 AM',
      departure: '7:35 AM'
    },
    {
      name: '32B',
      stops: ['Gandhipuram', 'Singanallur'],
      arrival: '',
      departure: ''
    },
    {
      name: '2',
      stops: [],
      arrival: '',
      departure: ''
    }
  ];

  function loadState() {
    if (isReset) {
      return { buses: [], lastSearch: { from: '', to: '' } };
    }
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      var initial = { buses: SAMPLE_BUSES, lastSearch: { from: '', to: '' } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    try {
      var parsed = JSON.parse(raw);
      return {
        buses: Array.isArray(parsed.buses) ? parsed.buses : [],
        lastSearch: parsed.lastSearch || { from: '', to: '' }
      };
    } catch (e) {
      return { buses: SAMPLE_BUSES, lastSearch: { from: '', to: '' } };
    }
  }

  var state = loadState();
  var busListEl = document.getElementById('bus-list');
  var busCountEl = document.getElementById('bus-count');
  var searchForm = document.getElementById('search-form');
  var searchMessageEl = document.getElementById('search-message');

  function renderBuses(buses) {
    busCountEl.textContent = String(buses.length);
    busListEl.innerHTML = '';

    if (buses.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No buses saved yet.';
      busListEl.appendChild(empty);
      return;
    }

    buses.forEach(function (bus) {
      var card = document.createElement('article');
      card.className = 'bus-item';

      var title = document.createElement('h3');
      title.className = 'bus-name';
      title.textContent = 'Bus ' + bus.name;
      card.appendChild(title);

      if (bus.arrival || bus.departure) {
        var timing = document.createElement('p');
        timing.className = 'bus-meta';
        timing.textContent = 'Arrival: ' + (bus.arrival || 'Not set') + ' | Departure: ' + (bus.departure || 'Not set');
        card.appendChild(timing);
      }

      if (bus.stops && bus.stops.length > 0) {
        var stops = document.createElement('p');
        stops.className = 'bus-meta';
        stops.textContent = 'Stops: ' + bus.stops.join(', ');
        card.appendChild(stops);
      } else {
        var note = document.createElement('p');
        note.className = 'bus-meta';
        note.textContent = 'Sample bus from notebook';
        card.appendChild(note);
      }

      busListEl.appendChild(card);
    });
  }

  searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    searchMessageEl.textContent = 'Bus search will be added in Part 2.';
  });

  renderBuses(state.buses);
})();
