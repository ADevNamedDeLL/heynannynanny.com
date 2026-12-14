var CBS = {};
CBS.declareNS = function (ns) {
    var nsParts = ns.split(".");
    var nsLength = nsParts.length;
    var root = window;
    var i;

    for (i = 0; i < nsLength; i++) {
        if (typeof root[nsParts[i]] == "undefined")
            root[nsParts[i]] = new Object();
        root = root[nsParts[i]];
    }
};

// host info (set only if needed)
CBS.Host = '';
CBS.UserAgent = navigator.userAgent;
CBS.UserAuthStatus = '';
CBS.UserDate = function () {
    var nowDate = new Date();
    nowDate.setMinutes(nowDate.getMinutes() + (nowDate.getTimezoneOffset() - 240));
    var year = nowDate.getFullYear(),
        month = ('0' + (nowDate.getMonth() + 1) ).slice(-2),
        day = ('0' + nowDate.getDate() ).slice(-2),
        hours = ('0' + nowDate.getHours() ).slice(-2),
        mins = nowDate.getMinutes();

    var floormin = Math.floor(mins / 5) * 5;
    if (floormin < 10) {
        floormin = '0' + floormin;
    }

    return year + '-' + month + '-' + day + '-' + hours + '-' + floormin;
};

CBS.CookieEnabled = function() {
	var testCookieName = "cookieEnabledTest";
	var cookieEnabled = (navigator.cookieEnabled)?true:false;
	if (typeof navigator.cookieEnabled == "undefined" && !cookieEnabled) { 
                document.cookie= testCookieName;
		cookieEnabled = (document.cookie.indexOf(testCookieName) != -1)?true:false;
	}
        if (cookieEnabled) {
            document.cookie = testCookieName + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        }
	return (cookieEnabled);
}

// check FB login/connect status
CBS.FBStatus = function () {
};

CBS.Message = {
    Show:function (message, klass) {
        $('div.cbs-message-notification').addClass(klass).html(message).fadeIn();
    },
    Clean:function () {
        $('div.cbs-message-notification').removeClass('info').removeClass('error').html('').hide();
    }
};

CBS.Loader = {
    Show:function (message) {
        $('#cbs--loader--master').html(message).fadeIn();
    },
    Hide:function () {
        $('#cbs--loader--master').html('').hide();
    }
};

CBS.FileUpload = function (target) {
    $('#id-profile-photo-field').click();
};

CBS.Form = {};
CBS.Form.FormatPhone = function (number) {
    var regexObj = /^(?:\+?1[-. ]?)?(?:\(?([0-9]{3})\)?[-. ]?)?([0-9]{3})[-. ]?([0-9]{4})$/;
    if (regexObj.test(number)) {
        var parts = number.match(regexObj);
        var phone = "";
        if (parts[1]) {
            phone += "1 (" + parts[1] + ") ";
        }
        phone += parts[2] + "-" + parts[3];
        return phone;
    }
    else {
        return number;
    }
};
String.prototype.parseLinks = function () {
    var urlPattern = /\b(?:https?|ftp):\/\/[a-z0-9-+&@#\/%?=~_|!:,.;]*[a-z0-9-+&@#\/%=~_|]/gim;
    var pseudoUrlPattern = /(^|[^\/])(www\.[\S]+(\b|$))/gim;
    var emailAddressPattern = /(([a-zA-Z0-9_\-\.]+)@[a-zA-Z_]+?(?:\.[a-zA-Z]{2,6}))+/gim;
    return this
        .replace(urlPattern, '<a target="_blank" href="$&">$&</a>')
        .replace(pseudoUrlPattern, '$1<a target="_blank" href="http://$2">$2</a>')
        .replace(emailAddressPattern, '<a target="_blank" href="mailto:$1">$1</a>');
};

String.prototype.parseTWHashTag = function () {
    return this.replace(/[#]+[A-Za-z0-9-_]+/g, function (t) {
        var tag = t.replace("#", "%23")
        return '<a target="_blank" href="http://search.twitter.com/search?q=' + tag + '">' + t + '</a>';
    });
};
String.prototype.parseTWUsername = function () {
    return this.replace(/[@]+[A-Za-z0-9-_]+/g, function (u) {
        var username = u.replace("@", "")
        return '<a target="_blank" href="http://www.twitter.com/' + username + '">' + u + '</a>';
    });
};
String.prototype.truncate = function (value) {
    return this.substr(0, value - 1) + (this.length > value ? '...' : '');
};
String.prototype.toNormalCase = function () {
    return this.replace(/([A-Z])/g, ' $1').replace(/^./, function (str) {
        return str.toUpperCase();
    });
};
jQuery.cookie = function (name, value, options) {
    if (typeof value != "undefined") {
        options = options || {};
        if (value === null) {
            value = "";
            options.expires = -1
        }
        var expires = "";
        if (options.expires && (typeof options.expires == "number" || options.expires.toUTCString)) {
            var date;
            if (typeof options.expires == "number") {
                date = new Date();
                date.setTime(date.getTime() + (options.expires * 24 * 60 * 60 * 1000))
            } else {
                date = options.expires
            }
            expires = "; expires=" + date.toUTCString()
        }
        var path = options.path ? "; path=" + (options.path) : "";
        var domain = options.domain ? "; domain=" + (options.domain) : "";
        var secure = options.secure ? "; secure" : "";
        document.cookie = [name, "=", encodeURIComponent(value), expires, path, domain, secure].join("")
    } else {
        var cookieValue = null;
        if (document.cookie && document.cookie != "") {
            var cookies = document.cookie.split(";");
            for (var i = 0; i < cookies.length; i++) {
                var cookie = jQuery.trim(cookies[i]);
                if (cookie.substring(0, name.length + 1) == (name + "=")) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break
                }
            }
        }
        return cookieValue
    }
};