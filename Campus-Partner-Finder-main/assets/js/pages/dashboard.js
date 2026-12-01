// Papan kampanye: status, kategori, kata kunci, fakultas, jadwal, dan mode.
App.init(function (user) {
  document.getElementById('greet-name').textContent = user.displayName;
  document.getElementById('pin-btn').innerHTML = App.icon('plus') + 'Pasang kampanye';
  document.getElementById('search-btn').innerHTML = App.icon('search') + 'Cari partner';

  var filter = document.getElementById('board-filter');
  var categories = document.getElementById('board-categories');
  var list = document.getElementById('campaign-list');
  var count = document.getElementById('campaign-count');
  var scopes = Array.from(document.querySelectorAll('input[name="camp-filter"]'));
  var query = new URLSearchParams(location.search);
  var campaigns;
  var params = ['q', 'kategori', 'fakultas', 'ketersediaan', 'mode'];
  categories.innerHTML = [''].concat(Api.KATEGORI_KAMPANYE).map(function (value, index) {
    return '<input type="radio" class="btn-check" name="kategori" id="board-cat-' + index + '" value="' + App.escape(value) + '"' +
      (!index ? ' checked' : '') + '><label class="category-filter" for="board-cat-' + index + '">' +
      App.escape(value || 'Semua kategori') + '</label>';
  }).join('');
  App.fillSelect(filter.elements.fakultas, Api.FAKULTAS, 'Semua fakultas');
  App.fillSelect(filter.elements.ketersediaan, Api.KETERSEDIAAN, 'Semua jadwal');
  App.fillSelect(filter.elements.mode, Api.MODE, 'Semua mode');

  params.forEach(function (key) {
    var saved = query.get(key);
    var element = filter.elements[key];
    if (saved) {
      var previous = element.value;
      element.value = saved;
      if (!element.value) element.value = previous;
    }
  });
  scopes.forEach(function (scope) {
    if (scope.value === query.get('scope')) scope.checked = true;
  });
  filter.querySelector('.keyword-icon').innerHTML = App.icon('search');

  function render() {
    if (!campaigns) return;
    var values = Object.fromEntries(new FormData(filter));
    values.scope = scopes.find(function (scope) { return scope.checked; }).value;
    var shown = Api.filterCampaigns(campaigns, values);
    var query = new URLSearchParams();
    params.concat('scope').forEach(function (key) {
      if (values[key] && values[key] !== 'all') query.set(key, values[key]);
    });
    history.replaceState(null, '', 'dashboard.html' + (query.size ? '?' + query.toString() : ''));
    count.textContent = shown.length + ' kampanye ditemukan';
    if (!shown.length) {
      list.innerHTML = campaigns.length ? App.emptyState('Belum ada kampanye yang cocok.', 'Ubah kata kunci atau atur ulang filter.',
        '<button class="btn btn-outline-primary" type="reset" form="board-filter">Reset filter</button>') :
        App.emptyState('Belum ada kampanye.', 'Pasang kampanye untuk memulai.',
          '<a class="btn btn-primary" href="campaign-new.html">Pasang kampanye</a>');
      return;
    }
    list.innerHTML = shown.map(function (campaign) { return App.campaignCard(campaign, { link: true }); }).join('');
  }

  filter.addEventListener('submit', function (e) { e.preventDefault(); render(); });
  filter.addEventListener('input', render);
  filter.addEventListener('reset', function (event) {
    event.preventDefault();
    categories.querySelector('input').checked = true;
    ['q', 'fakultas', 'ketersediaan', 'mode'].forEach(function (key) { filter.elements[key].value = ''; });
    scopes[0].checked = true;
    filter.elements.q.focus();
    render();
  });
  scopes.forEach(function (scope) { scope.addEventListener('change', render); });

  App.loading(list, 'Memuat papan...');
  Api.listCampaigns().then(function (data) {
    campaigns = data;
    render();
  }).catch(function (err) {
    list.innerHTML = '';
    App.showError('campaign-alert', err.message);
  });
});
