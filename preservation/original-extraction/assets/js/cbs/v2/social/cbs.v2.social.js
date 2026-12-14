CBS.declareNS('CBS.V2.Social');

CBS.V2.Social = function () {

    this.settings = { type:'facebook',app_id: '', win:{width:'', height:''}};

    this.packet = {
        message:'',
        status:'',
        picture:'',
        link:'',
        name:'',
        caption:'',
        twitter_tag:'',
        app_id:'',
        redirect_uri:'/social/share_callback/'
    };

    this.callback = {
        onShare: {
            toFacebook: null,
            toTwitter: null
        },
        onPost: {
            toFacebook: null,
            toTwitter: null
        }
    };

    this.ToQs = function () {
        var qs = [];
        $.each(this.packet, function (key, val) {
            qs.push(key + '=' + encodeURIComponent(val));
        });
        return qs.join('&');
    };

    this.ValidatePost = function () {
        if (this.packet.message == '') {
            if (console) {
                console.error('Social: Message is not set');
            }
            return false;
        }
        if (this.packet.link == '') {
            if (console) {
                console.error('Social: Link is not set');
            }
            return false;
        }
        return true;
    };

    this.ValidateShare = function () {
        if (this.settings.type == 'twitter') {
            if (!this.packet.status || !this.packet.link) {
                if (console) {
                    console.error('ShareToTwitter(): Status/HashTag/Link are required');
                }
                return false;
            }
        }
        if (this.settings.type == 'facebook') {
            if (CBS.Host == '') {
                if (console) {
                    console.error('CBS.Host is not set');
                }
                return false;
            }
            if (!this.settings.app_id || !this.packet.link || !this.packet.caption || !this.packet.redirect_uri || !this.packet.picture) {
                if (console) {
                    console.error('ShareToFacebook(): AppId/Link/Caption/Redirect Uri/Picture are required');
                }
                return false;
            }
        }
        return true;
    };

    this.PostToFacebook = function () {
        var width = 500, height = 350;
        if (this.settings.win != undefined || this.settings.win.width != '') {
            width = this.settings.win.width;
        }
        if (this.settings.win != undefined || this.settings.win.height != '') {
            height = this.settings.win.height;
        }

        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);
        window.open('/social/session/facebook/?' + this.ToQs(), 'SOCIAL_FB', "width=" + width + ",height=" + height + ",status=0,toolbar=0,top=" + top + ",left=" + left);
    };

    this.PostToTwitter = function () {
        var width = 500, height = 580;
        if (this.settings.win != undefined || this.settings.win.width != '') {
            width = this.settings.win.width;
        }
        if (this.settings.win != undefined || this.settings.win.height != '') {
            height = this.settings.win.height;
        }

        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);
        window.open('/social/session/twitter/?' + this.ToQs(), 'SOCIAL_TW', "width=" + width + ",height=" + height + ",status=0,toolbar=0,top=" + top + ",left=" + left);
    };

    this.ShareToFacebook = function () {
        var width = 700, height = 350;
        if (this.settings.win.width) {
            width = this.settings.win.width;
        }
        if (this.settings.win.height) {
            height = this.settings.win.height;
        }

        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);

        var url = 'http://www.facebook.com/dialog/feed/?app_id=' + this.settings.app_id + '&display=popup';
        url += '&link=' + this.packet.link;
        url += '&caption=' + escape(this.packet.caption);
        url += '&description=';
        url += '&redirect_uri=' + CBS.Host + this.packet.redirect_uri;
        url += '&picture=' + encodeURIComponent(this.packet.picture);
        window.open(url, 'SHARE_TO_FB', "width=" + width + ",height=" + height + ",status=0,toolbar=0,top=" + top + ",left=" + left);
    };

    this.ShareToTwitter = function() {
        try {
            twttr.events.unbind('tweet');
        } catch(e) {}
        if (typeof this.callback.onShare.toTwitter == 'function') {
            twttr.events.bind('tweet', this.callback.onShare.toTwitter);
        }

        var evObj, tx = this.packet.status;
        if (this.packet.twitter_tag) {
            tx += ' ' + this.packet.twitter_tag;
        }

        var a = document.createElement('a');
        a.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(tx) + '&url=' + encodeURIComponent(this.packet.link);
        a.style.display = 'none';
        document.getElementsByTagName('body')[0].appendChild(a);
        if(document.createEvent) {
            evObj = document.createEvent('MouseEvents');
            evObj.initMouseEvent('click', true, true, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
            setTimeout(function() {
                a.dispatchEvent(evObj);
            }, 50);
        } else if(document.createEventObject) {
            evObj = document.createEventObject();
            setTimeout(function() {
                a.fireEvent('onclick', evObj);
            }, 50);
        }
    };

    // auto post
    this.Post = function () {
        var state = this.ValidatePost();
        if (!state) {
            return;
        }
        if (this.settings.type == 'facebook') {
            this.PostToFacebook();
        }

        if (this.settings.type == 'twitter') {
            this.PostToTwitter();
        }
    };

    this.Share = function () {
        var state = this.ValidateShare();
        if (!state) {
            return;
        }
        if (this.settings.type == 'facebook') {
            this.ShareToFacebook();
        }

        if (this.settings.type == 'twitter') {

            this.ShareToTwitter();
        }
    };
};

/**
 * following methods are deprecated not maintained use Social.V2.Share() method instead
 */
CBS.V2.Social.TW = {
    Share:function (text, hashtag, link) {
        var width = 500;
        var height = 500;
        var tx = text + '#' + hashtag;
        link = escape(link);
        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);
        window.open('https://twitter.com/share?text=' + escape(tx) + '&url=' + link, 'SOCIAL_TW', "width=" + width + ",height=" + height + ",status=0,toolbar=0,top=" + top + ",left=" + left);
    }
};

CBS.V2.Social.FB = {
    Share:function (link, desc, app_id, redirect_uri, picture) {
        var width = 700;
        var height = 350;
        var left = (screen.width / 2) - (width / 2);
        var top = (screen.height / 2) - (height / 2);
        var url = 'http://www.facebook.com/dialog/feed/?app_id=' + app_id + '&display=popup';
        url += '&link=' + link;
        url += '&description=' + escape(desc);
        url += '&redirect_uri=' + redirect_uri;
        if (arguments.length == 5) {
            url += '&picture=' + encodeURIComponent(picture);
        }
        window.open(url, 'SOCIAL_SHARE', "width=" + width + ",height=" + height + ",status=0,toolbar=0,top=" + top + ",left=" + left);
    }
};
