// Hasil pencarian memakai data profil publik dan mempertahankan filter di URL.
App.init(function () {
  var form = document.getElementById('filter-form');
  var list = document.getElementById('result-list');
  var count = document.getElementById('result-count');
  var button = document.getElementById('partner-search');
  var requestId = 0;
  var defaults = { q: '', kategori: 'Semua', fakultas: 'Semua', gender: 'Random' };
  var fields = Object.keys(defaults);

  function fillFilter(name, options, label) {
    App.fillSelect(form.elements[name], [defaults[name]].concat(options));
    form.elements[name].options[0].textContent = label;
  }
  fillFilter('kategori', Api.KATEGORI, 'Semua kategori');
  fillFilter('fakultas', Api.FAKULTAS, 'Semua fakultas');
  fillFilter('gender', Api.GENDER, 'Siapa saja');
  form.querySelector('.keyword-icon').innerHTML = App.icon('search');

  function card(p) {
    var url = 'partner.html?id=' + encodeURIComponent(p.userId);
    return '<div class="col-12 col-md-6 col-xl-4">' +
      '<article class="idcard search-profile"><div class="idcard-head">' + App.avatar(p.label, 46) +
      '<div><h3 class="idcard-name">' + App.escape(p.label) + '</h3>' +
      '<p class="small-text muted">' + App.escape(p.gender) + ' · angkatan ' + App.escape(p.angkatan) + '</p></div>' +
      (p.diambil ? '<span class="campaign-status campaign-status--matched">Diambil</span>' : '') +
      '</div><dl class="idcard-facts">' +
      '<div><dt>Fakultas</dt><dd>' + App.escape(p.fakultas) + '</dd></div>' +
      '<div><dt>Prodi</dt><dd>' + App.escape(p.prodi) + '</dd></div></dl>' +
      '<p class="idcard-bio text-break-anywhere">' + App.escape(p.deskripsi) + '</p>' +
      App.tags(p.kategori) +
      '<footer class="search-profile-footer"><a class="btn btn-outline-primary btn-sm" href="' + url +
      '" aria-label="Lihat profil ' + App.escape(p.label) + '">Lihat profil</a></footer></article></div>';
  }

  function search() {
    var filter = Object.fromEntries(new FormData(form));
    filter.q = filter.q.trim();
    var query = new URLSearchParams();
    fields.forEach(function (key) {
      if (filter[key] !== defaults[key]) query.set(key, filter[key]);
    });
    history.replaceState(null, '', 'search.html' + (query.size ? '?' + query.toString() : ''));
    var id = ++requestId;
    App.clearError('search-alert');
    App.loading(list, 'Mencari profil…');
    count.textContent = '';
    if (!button.disabled) App.busy(button, true, 'Mencari…');
    Api.searchProfiles(filter).then(function (results) {
      if (id !== requestId) return;
      App.busy(button, false);
      count.textContent = results.length + ' profil ditemukan';
      list.innerHTML = results.length ? results.map(card).join('') :
        '<div class="col-12">' + App.emptyState('Belum ada profil yang cocok.',
          'Coba kata kunci yang lebih umum atau atur ulang filter.',
          '<button class="btn btn-outline-primary" type="reset" form="filter-form">Reset filter</button>') + '</div>';
    }).catch(function (err) {
      if (id !== requestId) return;
      App.busy(button, false);
      list.innerHTML = '';
      App.showError('search-alert', err.message);
    });
  }

  form.addEventListener('submit', function (event) { event.preventDefault(); search(); });
  form.addEventListener('reset', function (event) {
    event.preventDefault();
    fields.forEach(function (name) { form.elements[name].value = defaults[name]; });
    form.elements.q.focus();
    search();
  });

  var query = new URLSearchParams(location.search);
  fields.forEach(function (name) {
    var control = form.elements[name];
    control.value = query.get(name) || defaults[name];
    if (!control.value) control.value = defaults[name];
  });
  search();
});
