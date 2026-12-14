Array.prototype.jsonClass = function () {
    var x = this;
    var constr = function () {
        var a = arguments;
        var u;
        for (var i = 0; i < x.length; i++) {
            if (typeof x[i] == "object") {
                for (var j in x[i]) {
                    this[j] = this[j] != u ? this[j] : x[i][j]
                }
            };
            if (typeof x[i] != "string" || a[i] === u) {
                continue
            };
            this[x[i]] = a[i]
        }
    };
    var nextProto = false;
    for (var i = 0; i <= x.length; i++) {
        var a = x[i] || constr;
        if (typeof a == "function") {
            a.prototype = nextProto || a.prototype;
            nextProto = new a()
        }
    };
    constr.addMembers = function (obj) {
        for (var i in obj) {
            constr.prototype[i] = obj[i]
        }
    };
    return constr
};

var debugDomainName = "";

function debugDomain() {
    var currentDomain = "" + document.location;
    if (currentDomain.indexOf("cbsstatic.dev.drt.cbsig.net") != -1) {
        currentDomain = "cbsstatic.dev.drt.cbsig.net"
    } else if (currentDomain.indexOf("madison.dev.drt.cbsig.net") != -1) {
        currentDomain = "madison.dev.drt.cbsig.net"
    } else if (currentDomain.indexOf("stage.drt.cbsig.net") != -1) {
        currentDomain = "stage.drt.cbsig.net"
    } else if (currentDomain.indexOf("cbs.drt.cbsig.net") != -1) {
        currentDomain = "cbs.drt.cbsig.net"
    } else {
        currentDomain = ".cbs.com"
    }
    debugDomainName = currentDomain
}
debugDomain();

function getHPCookie(name) {
    var pos1 = document.cookie.indexOf(name + "=");
    return unescape(document.cookie.substring(pos1 + name.length + 1, pos1 + name.length + 2))
}

var daysSince = "";
var repeatVisitor = "";
var currentPath = document.location.pathname;
var pageURL = currentPath.toString();
var windowURL = window.location.href;
var sliceURL = windowURL.indexOf(pageURL);
sliceURL = sliceURL + pageURL.length;
var currentURL = windowURL.substring(sliceURL);
var pageurlName = document.location.pathname;
if (pageurlName == "/") {
    pageurlName = "/index"
}
pageurlLength = pageurlName.length;
slashcheck = pageurlName.charAt(pageurlLength - 1);
if (slashcheck == "/") {
    pageurlName = pageurlName + "index"
}
if (pageurlName.indexOf("index.php") != -1) {
    chop = pageurlName.split("index.php");
    pageurlName = chop[0] + "index"
}
if (pageurlName.indexOf("index.shtml") != -1) {
    chop = pageurlName.split("index.shtml");
    pageurlName = chop[0] + "index"
}
if (pageurlName.indexOf("index.html") != -1) {
    chop = pageurlName.split("index.html");
    pageurlName = chop[0] + "index"
}
var date = new Date("23 Oct 2007 22:36:18 +0000");
var date = new Date();
var days = new Array("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday");
var pageHour = date.getHours() + ":00";
var pageDay = days[date.getDay()];
var serverName = "www.cbs.com";
var userID = "Anonymous";

function checkLoginCookie() {
    if (document.cookie.indexOf("cbscomm_name") != -1) {
        userID = "Named"
    } else {
        userID = "Anonymous"
    }
}
checkLoginCookie();



function setGenAd() {
    vTag = defaultVTag
}
function getRand() {
    var now = new Date();
    randomnum = parseInt(now.getTime() + (Math.random() * 100));
    return randomnum
}
var ord = getRand();
shuffle = function (o) {
    for (var j, x, i = o.length; i; j = parseInt(Math.random() * i), x = o[--i], o[i] = o[j], o[j] = x);
    return o
};

function randAdvCookie() {
    if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {} else {
        myArray = new Array("a", "b", "c", "d", "e", "f");
        shuffle(myArray);
        var randAdvChar = myArray[0];
        document.cookie = "CBS_ADV_VAL=" + randAdvChar + ";domain=" + debugDomainName + ";path=/"
    }
}
randAdvCookie();

function getAdvCookie(name) {
    var pos = document.cookie.indexOf(name + "=");
    return unescape(document.cookie.substring(pos + name.length + 1, pos + name.length + 2))
}
var newAd = "";
var defaultAd = "";
var defaultVTag = "";

function genAd(size, param1, param2) {
    if (typeof size == 'undefined') {
        alert("You must define ad size")
    };
    if (typeof param1 == 'undefined') {
        param1 = 0
    };
    var tkoOverride = false;
    var tkoHomepage = false;
    var tkoOverrideLB = false;
    var tkoHomepageLB = false;
    var homepageBG = false;
    var sponsorTile = "6";
    var sponsorFeature = "presenting";
    var param1val = param1;
    var param2val = param2;
    if (typeof (param2val) == 'undefined') param2val = '';
    if (param1val == "r4") {
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "tko") {
        tkoOverride = true;
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "lbtko") {
        tkoOverrideLB = true;
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "bgtko") {
        homepageBG = true;
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "hptko") {
        tkoHomepage = true;
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "lbhptko") {
        tkoHomepageLB = true;
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    } else if (param1val == "f4") {
        sponsorTile = "2";
        sponsorFeature = "feature";
        if (document.cookie.indexOf("CBS_ADV_VAL") != -1) {
            var randval = getAdvCookie('CBS_ADV_VAL');
            switch (randval) {
                case "a":
                    var advRandom = ";adv=a";
                    break;
                case "b":
                    var advRandom = ";adv=b";
                    break;
                case "c":
                    var advRandom = ";adv=c";
                    break;
                case "d":
                    var advRandom = ";adv=d";
                    break;
                case "e":
                    var advRandom = ";adv=e";
                    break;
                case "f":
                    var advRandom = ";adv=f";
                    break;
                default:
                    var advRandom = "";
                    break
            }
        }
    }
    var dim = size.split('x');
    var width = dim[0];
    var height = dim[1];
    adTile = 1;
    if (size == "728x90") {
        adTile = 1
    } else if (size == "160x600") {
        adTile = 3
    } else if (size == "300x250") {
        adTile = 4
    } else if (size == "300x600") {
        adTile = 5
    } else if (size == "985x40") {
        adTile = 7
    } else if (size == "300x60") {
        adTile = 8
    } else if (size == "234x60") {} else if (size == "300x43") {
        adTile = 2
    } else if (size == "1185x800") {
        adTile = 7
    } else if (size == "160x86") {
        adTile = 3
    } else if (size == "300x150") {
        adTile = 3
    }
    var secId = "0";
    var dcopt = "ist";
    if (tkoOverride == true) {
        var tkoad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTagTakeover + ';' + userIDTakeover + ';prod=takeover' + ';sz=' + size + ';tile=1' + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>'
    } else if (tkoOverrideLB == true) {
        var lbtkoad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTagTakeover + ';' + userIDTakeover + ';prod=leavebehind' + ';sz=' + size + ';tile=1' + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>'
    } else if (tkoHomepage == true) {
        var hpad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTagTakeover + ';' + userIDTakeover + ';prod=takeover' + ';sz=' + size + advRandom + ord + '?"></SC' + 'RIPT>'
    } else if (tkoHomepageLB == true) {
        var lbhpad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTagTakeover + ';' + userIDTakeover + ';prod=leavebehind' + ';sz=' + size + advRandom + ord + '?"></SC' + 'RIPT>'
    } else if (homepageBG == true) {
        var bgad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTag + ';' + "sec=" + secId + ';' + "dcopt=" + dcopt + ';' + 'sz=1x1;' + 'tile=' + (adTile++) + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>'
    } else {
        if (size == "160x86") {
            var ad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTag + ';sec=' + secId + ';sz=' + size + ';tile=' + sponsorTile + ';prod=' + sponsorFeature + ';dcopt=' + dcopt + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>';
            newAd = ad
        } else if (size == "300x150") {
            var ad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTag + ';sec=' + secId + ';sz=' + size + ';tile=' + sponsorTile + ';prod=' + sponsorFeature + ';dcopt=' + dcopt + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>';
            newAd = ad
        } else if (size == "300x250") {
            if (param2val == '') {
                var cbsiad16_100 = {
                    'SP': "16",
                    'POS': "100"
                };
                cbsiGetAd(cbsiad16_100)
            } else if (param2val == '200') {
                var cbsiad16_200 = {
                    'SP': "16",
                    'POS': "200"
                };
                cbsiGetAd(cbsiad16_200)
            }
        } else if (size == "120x60") {
            if (param2val == '') {
                var cbsiad139_100 = {
                    'SP': "139",
                    'POS': "100"
                };
                cbsiGetAd(cbsiad139_100)
            } else if (param2val == '200') {
                var cbsiad139_200 = {
                    'SP': "139",
                    'POS': "200"
                };
                cbsiGetAd(cbsiad139_200)
            }
        } else if (size == "300x600") {
            var cbsiad122_100 = {
                'SP': "122",
                'POS': "100"
            };
            cbsiGetAd(cbsiad122_100)
        } else if (size == "160x600") {
            var cbsiad18_100 = {
                'SP': "18",
                'POS': "100"
            };
            cbsiGetAd(cbsiad18_100)
        } else if (size == "234x60") {
            var cbsiad63_100 = {
                'SP': "63",
                'POS': "100"
            };
            cbsiGetAd(cbsiad63_100)
        } else if (size == "981x300") {
            var cbsiad203_100 = {
                'SP': "203",
                'POS': "100"
            };
            cbsiGetAd(cbsiad203_100)
        } else if (size == "728x90") {
            if (param2val == '') {
                var cbsiad15_100 = {
                    'SP': "15",
                    'POS': "100"
                };
                cbsiGetAd(cbsiad15_100)
            } else if (param2val == '200') {
                var cbsiad15_200 = {
                    'SP': "15",
                    'POS': "200"
                };
                cbsiGetAd(cbsiad15_200)
            }
        } else if (size == "1185x800") {
            var cbsiad205_100 = {
                'SP': "205",
                'POS': "100"
            }
        } else if (size == "1600x1000") {
            var cbsiad119_100 = {
                'SP': "119",
                'POS': "100"
            };
            cbsiGetAd(cbsiad119_100)
        } else if (size == "970x418") {
            var cbsiad234_100 = {
                'SP': "234",
                'POS': "100"
            };
            cbsiGetAd(cbsiad234_100)
        } else {
            var ad = '<SCR' + 'IPT language="JavaScript" SRC="http://ad.doubleclick.net/adj/' + vTag + ';sec=' + secId + ';sz=' + size + ';tile=' + (adTile++) + ';dcopt=' + dcopt + advRandom + ';abr=!webtv;ord=' + ord + '?"></SC' + 'RIPT>';
            newAd = ad
        }
    }
    try {
        defaultAd = 'http://ad.doubleclick.net/adj/' + vTag + ';sec=0;sz=300x250;tile=4;dcopt=ist' + advRandom + ';abr=!webtv;ord=' + ord + '?'
    } catch (e) {
    }

}
function checkAd() {
    alert(newAd)
}
function checkDART() {
    var a = newAd.match(/SRC="(.*)"/);
    if (a) {
        alert(a[1])
    } else {
        alert(newAd)
    }
}
var recapSeasonValue = "";
var recapEpisodeValue = "";
var recapURL = "";

function extractUrlFragment(myobj) {
    var full_url = myobj;
    if (full_url.indexOf("recaps") > -1) {
        var start_mark = full_url.indexOf("recaps") + 7;
        var recap_fragment = full_url.substr(start_mark);
        var end_mark = recap_fragment.indexOf("/");
        recap_fragment = recap_fragment.substr(0, end_mark);
        if (recap_fragment.length == 3) {
            var recap_season = recap_fragment.substr(0, 1);
            recapSeasonValue = recap_season;
            var recap_episode = recap_fragment.substr(1);
            if (recap_episode.indexOf("0") == 0) {
                recap_episode = recap_episode.substr(1)
            }
            recapEpisodeValue = recap_episode
        }
        if (recap_fragment.length == 4) {
            var recap_season = recap_fragment.substr(0, 2);
            recapSeasonValue = recap_season;
            var recap_episode = recap_fragment.substr(2);
            if (recap_episode.indexOf("0") == 0) {
                recap_episode = recap_episode.substr(1)
            }
            recapEpisodeValue = recap_episode
        }
    }
};