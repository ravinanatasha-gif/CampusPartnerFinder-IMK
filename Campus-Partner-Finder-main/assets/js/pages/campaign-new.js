// Pasang kampanye: validasi, tinjau informasi, lalu terbitkan.
App.init(function (user) {
  var form = document.getElementById('campaign-form');
  var locationField = document.getElementById('location-field');
  var review = document.getElementById('review-campaign');
  var publish = document.getElementById('publish-campaign');
  var dialog = document.getElementById('campaign-preview');
  var modal = bootstrap.Modal.getOrCreateInstance(dialog);
  var draft;
  var publishing = false;

  App.fillSelect(form.elements.kategori, Api.KATEGORI_KAMPANYE, 'Pilih kategori');
  App.fillSelect(form.elements.ketersediaan, Api.KETERSEDIAAN, 'Pilih ketersediaan');
  App.fillSelect(form.elements.mode, Api.MODE, 'Pilih mode');
  form.elements.tanggal.min = Api.dateWIB();
  form.elements.tenggat.min = Api.dateWIB();

  function updateLocation() {
    var mode = form.elements.mode.value;
    var needsLocation = mode === 'Offline' || mode === 'Hybrid';
    locationField.hidden = !needsLocation;
    form.elements.lokasi.required = needsLocation;
  }

  form.elements.mode.addEventListener('change', updateLocation);
  updateLocation();
  dialog.addEventListener('hide.bs.modal', function (event) {
    if (publishing) event.preventDefault();
  });
  dialog.addEventListener('hidden.bs.modal', function () { review.focus(); });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (publishing) return;
    App.clearError('campaign-alert');
    App.clearFieldErrors(form);
    var result = Api.validateCampaign(Object.fromEntries(new FormData(form)));
    var errors = Object.keys(result.errors);
    if (errors.length) {
      errors.forEach(function (name) { App.fieldError(form.elements[name], result.errors[name]); });
      App.focusFirstInvalid(form);
      return;
    }
    draft = result.values;
    document.getElementById('preview').innerHTML = App.campaignCard(Object.assign({
      ownerLabel: user.label, status: 'Aktif', isOwner: true
    }, draft));
    modal.show(review);
  });

  publish.addEventListener('click', function () {
    if (!draft || publishing) return;
    publishing = true;
    App.clearError('campaign-alert');
    App.busy(publish, true, 'Menerbitkan...');
    Api.createCampaign(draft).then(function (campaign) {
      App.flash('Kampanye terbit.');
      window.location.href = 'campaign.html?id=' + encodeURIComponent(campaign.id);
    }).catch(function (err) {
      publishing = false;
      App.busy(publish, false);
      App.showError('campaign-alert', err.message);
    });
  });
});
