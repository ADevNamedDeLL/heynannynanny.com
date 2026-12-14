CBS.declareNS('CBS.V2.Graph');

CBS.V2.Graph = function () {
    var pvt = { obj:null, base_url:'/graph', status:null, api:null };
    this.settings = {account:null, video:false};
    this.modal = {};
    this.tooltip = {};
    this.session = {};
    this.activity = {};
    pvt.obj = this;
    this.callback = {
        onOverlayOpen:null,
        onOverlayClose:null,
        onFacebookConnect:null,
        onFacebookConnectFromShare:null,
        onFacebookCancel:null,
        onActivityRecord:null
    };

    this.invoke = function (callback, resp) {
        if (callback != null) {
            try {
                if (typeof(callback) == 'string') {
                    window[callback](resp);
                }
                if (typeof(callback) == 'function') {
                    callback(resp);
                }
            } catch (e) {
            }
        }
    };

    this.modal.html = '<div id="id-graph-overlay"><div class="__wrapper__"></div></div>';

    this.modal.inject = function () {
        if ($('#id-graph-overlay').size() == 0) {
            $('body').append(pvt.obj.modal.html);
        }
        return pvt.obj.modal.box = $('#id-graph-overlay');
    };

    this.modal.facebook = function () {
    };

    this.modal.close = function () {
        pvt.obj.modal.box.overlay().close();
        pvt.obj.invoke(pvt.obj.callback.onOverlayClose);
    }

    this.modal.reposition = function (dom_id, auto_width) {
        //reposition window (if width has changed)
        var overlay = $('#' + dom_id);
        var screenWidth = '';
        if (window.innerWidth == undefined) {
            screenWidth = screen.width;
        } else {
            screenWidth = window.innerWidth;
        }
        var overlayWidth = overlay.width();
        var left = (screenWidth / 2 - overlayWidth / 2);
        overlay.css({left:left});
        if (arguments.length == 2 && auto_width === true) {
            overlay.css('width', 'auto');
        }
    };

    this.modal.openExternal = function (url, base_url) {
        var use_url = "";
        if (arguments.length == 1) {
            use_url = pvt.base_url + url;
        }
        if (arguments.length == 2 && base_url === false) {
            use_url = url;
        }

        pvt.obj.tooltip.closeAll();
        pvt.obj.modal.inject().overlay({
            mask:'black',
            load:true,
            //closeOnClick:false,
            onLoad:function () {
                pvt.obj.invoke(pvt.obj.callback.onOverlayOpen, null);
            },
            onBeforeLoad:function () {
                this.getOverlay().find(".__wrapper__").load(use_url);
            },
            onClose:function () {
                pvt.obj.modal.box.remove();
                pvt.obj.invoke(pvt.obj.callback.onOverlayClose, null);
            }
        }).load();
        pvt.obj.modal.reposition('id-graph-overlay', true);
        pvt.obj.invoke(pvt.obj.callback.onOverlayOpen);
        pvt.obj.modal.box.find('.close').live('click', function () {
            pvt.obj.modal.box.overlay().close();
        });
    }

    this.modal.connect = function () {
        pvt.obj.modal.openExternal('/modal/connect');
    };

    this.modal.socialSharing = function () {
        try {
            pvt.obj.modal.box.data('overlay').getOverlay().find(".__wrapper__").load(pvt.base_url + '/modal/share/');
        } catch (e) {
            pvt.obj.modal.openExternal('/modal/share');
        }
    };

    this.modal.survey = function () {
        pvt.obj.modal.openExternal('/user/survey/modal/', false);
    };

    this.tooltip.activities = function () {
        try {
            var src = $('#og-user-bar-status');
            pvt.obj.tooltip.arrow(src);
            src.tooltip({
                position:'bottom left',
                events:{
                    def:"click, ''",
                    tooltip:"click"
                },
                effect:'slide',
                offset:[3, 81],
                tip:'#id-og-tip-shared-activities'
            });
            if (typeof $('#og-user-bar-user').data('tooltip') != 'undefined') {
                pvt.obj.tooltip.close('og-user-bar-user');
            }
            src.data('tooltip').show();

            pvt.obj.activity.load();

        } catch (e) {
        }
    };

    this.tooltip.activitiesConnectConfirm = function () {
        $.get(pvt.base_url + "/modal/share/tip/", function (resp) {
            $('#id-og-tip-shared-activities div.body').html(resp);
        });
    };

    this.tooltip.account = function () {
        var os = [3, 74];
        if ((/iPad/i.test(navigator.userAgent)) || (/xoom/.test(navigator.userAgent.toLowerCase()))) {
            os = [-45, 74];
        }

        try {
            var src = $('#og-user-bar-user');
            pvt.obj.tooltip.arrow(src);
            src.tooltip({
                position:'bottom left',
                events:{
                    def:"click, ''",
                    tooltip:"click"
                },
                effect:'slide',
                offset:os,
                tip:'#id-og-tip-user-account'
            });
            if (typeof $('#og-user-bar-status').data('tooltip') != 'undefined') {
                pvt.obj.tooltip.close('og-user-bar-status');
            }
            src.data('tooltip').show();
        } catch (e) {
        }
    };

    this.tooltip.login = function (id, off_set, callback, is_contest) {
        try {
            var src = '';
            var os = [15];
            var position = 'bottom center';
            if (off_set != undefined && off_set != '') {
                os = off_set;
            }

            if (callback != undefined && callback != '') {
                CBSAccount.callback.onLogin = CBSAccount.callback.onRegisterSocial = callback;
            }

            if (id != undefined && id != '') {
                src = $('#' + id);
                $('#id-og-tip-user-login').addClass('middle');
            } else {
                src = $('#og-account-login');
                position = 'bottom left';
                $('#id-og-tip-user-login').removeClass('middle');
            }

            if (pvt.api != null) {
                $(pvt.api).removeData('tooltip');
            }
            pvt.api = src;
            pvt.obj.tooltip.arrow(src);
            src.tooltip({
                position:position,
                events:{
                    def:"click, ''",
                    tooltip:"click"
                },
                effect:'slide',
                offset:os,
                tip:'#id-og-tip-user-login'
            });
            var signUpLink = $('#id-og-tip-user-login .cls-cbs-login-box-signup-link');
            if (arguments.length >= 4 && is_contest) {
                signUpLink.attr('href', signUpLink.attr('href') + '?c');
            } else {
                signUpLink.attr('href', signUpLink.attr('href').replace('?c', ''));
            }
            src.data('tooltip').show();
            $('#id-og-tip-user-login .close').bind('click', function () {
                $(pvt.api).data('tooltip').hide();
                pvt.obj.tooltip.arrow(pvt.api, false);
            });
        } catch (e) {
        }
    };

    this.tooltip.close = function (id) {
        try {
            var src = $('#' + id);
            if (typeof src.data('tooltip') != 'undefined') {
                src.data('tooltip').hide();
                pvt.obj.tooltip.arrow(src, false);
            }
        } catch (e) {
        }
    };

    this.tooltip.closeAll = function () {
        var tips = ['og-account-login', 'og-user-bar-user', 'og-user-bar-status'];
        for (var x in tips) {
            pvt.obj.tooltip.close(tips[x]);
        }
    };

    this.tooltip.arrow = function (obj, state) {
        if (arguments.length == 2 && !state) {
            obj.find('div.og-account-login-arrow').removeClass('arrow-up').addClass('arrow-down');
        } else {
            obj.find('div.og-account-login-arrow').removeClass('arrow-down').addClass('arrow-up');
        }
    }

    this.session.facebook = function () {
        var width = 500, height = 350;
        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);
        window.open(pvt.base_url + "/session/facebook/", "ConnectWithFB", "width=" + width + ",height=" + height + ",status=0,toolbar=0,scrollbars=1,top=" + top + ",left=" + left);
    };

    this.silent = function (obj) {
        if ($(obj).is(':checked')) {
            $.get(pvt.base_url + "/silent/");
        }
    };

    this.share = function (status) {
        if (arguments.length == 0) {
            status = true;
        }
        var state;
        if (status) {
            state = 'on';
            $('.social-share-status-off').removeClass('active');
            $('.social-share-status-on').addClass('active');
        } else {
            state = 'off';
            $('.social-share-status-on').removeClass('active');
            $('.social-share-status-off').addClass('active');
        }
        pvt.obj.tooltip.closeAll();

        $.get(pvt.base_url + "/share/" + state, function (resp) {
            try {
                pvt.obj.modal.box.overlay().close();
            } catch (e) {
            }

            if (resp.success) {
                pvt.obj.settings.account.view.userBar('user');
            } else {
                if (resp.message == 'NOT_CONNECTED') {
                    pvt.obj.modal.connect();
                }
            }
        });
    };

    this.status = function () {
        $.get(pvt.base_url + '/status/', function (resp) {
            pvt.status = resp;
            if (resp.success) {
                if (resp.graph == 'silent') {
                    return;
                }
                if (!resp.user) {
                    try {
                        FB.getLoginStatus(function (resp) {
                            if (resp.status != 'unknown') {
                                pvt.obj.modal.connect();
                            }
                        }, true);
                    } catch (e) {
                    }
                }
            }
        });
    };

    this.activity.save = function (content_id) {
        $.get(pvt.base_url + "/activity/video/" + content_id, function (resp) {
            if (resp.post) {
                if ($('#og-video-share-info').size() != 0) {
                    $('#og-video-share-info').html(resp.html).fadeIn();
                }
                setTimeout(function () {
                    $('#og-video-share-info').html('').fadeOut();
                }, 30000)
            }
            pvt.obj.invoke(pvt.obj.callback.onActivityRecord, resp);
        });
    };

    this.activity.load = function () {
        $.get(pvt.base_url + "/activity/list/", function (resp) {
            $('#id-og-tip-shared-activities .activities-content-wrapper').html(resp.html);
        });
    };

    this.activity.videoInfoClose = function () {
        if ($('#og-video-share-info').size() != 0) {
            $('#og-video-share-info').html('').hide();
        }
    };

    this.activity.remove = function (id) {
        $.get(pvt.base_url + "/activity/" + id + "/remove/", function (resp) {
            if (resp.success && resp.removed) {
                $("a[rel='og-activity-id-" + id + "'].share-type-1")
                    .html('not shared')
                    .removeClass('activity-share-btn')
                    .addClass('not-shared');
                $("a[rel='og-activity-id-" + id + "'].share-type-2").remove();
                $("div[rel='og-activity-text-" + id + "']").html('not shared');
            } else {
                if (resp.message == 'NOT_CONNECTED') {
                    pvt.obj.modal.connect();
                }
            }
        });
    };
};

var graph = new CBS.V2.Graph();
if (typeof CBSAccount == 'undefined') {
    graph.settings.account = new CBSAccount;
} else {
    graph.settings.account = CBSAccount;
};
/*graph.settings.account.view.userBar('user');*/