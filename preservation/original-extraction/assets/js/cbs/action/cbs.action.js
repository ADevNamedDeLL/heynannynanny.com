CBS.declareNS('CBS.Action');

CBS.Action = function (url) {

    $.ajax({
      url: url,
      type: 'POST',
      data: {a: this.action},
      dataType: 'json',
      error: function () { },
      success: function (resp) { }
    });

};

$(document).ready(function () {
  if (typeof twttr == 'object') {
    try {
        twttr.events.bind('follow', function (e) {
          CBS.Action('/ultimate-fan/action/follow/?@' + e.data.screen_name);
        });
    } catch (e) {}
  }
  
});