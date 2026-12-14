

//************************************************************************
// VARIABLE ARE SET AT BOTTOM OF PAGE - SEE CODE BELOW
//************************************************************************



// THESE ARE BEING REFERRED TO AS 
// onid / DW_onid / part one of ncat
var ARCHIVES = 					'19677';
var CLASSICS = 					'19655';
var DAYTIME = 					'19651';
var FORUM = 					'19402';
var GAME = 						'19798';
var LATE_NIGHT = 				'19652';
var ORIGINALS = 				'19653';
var PRIMETIME = 				'19650';
var SPECIALS = 					'19654';
var SPONSORED_MICRO_SITE = 		'19648';
var NON_SPONSORED_MICRO_SITE = 	'19649';
var CBS_SPORTS = 				'31133';
var CBS_NEWS = 					'31132';
var CBS_VIDEO = 				'31152';
var CBS_COMMUNITY = 			'31130';


// THESE ARE BEING REFERRED TO AS
// page types / DW_ptid/ DW_page_type
var HOME = 						'6710';
var VIDEO = 					'6711';
var COMMUNITY = 				'6724';
var PHOTOS = 					'6714';
var PHOTOS_INDIVIDUAL = 		'6715';
var RECAPS = 					'6712';
var RECAPS_INDIVIDUAL = 		'6713';
var BIO = 						'6717';
var BIO_INDIVIDUAL = 			'6718';
var FANTASY = 					'6720';
var ABOUT = 					'6719';
var BLOG = 						'6738';
var SITE_INDEX =		        '6727';

var FORUM = 					'6722';
var POLLS = 					'6723';

var INTERVIEWS = 				'6732';
var INTERVIEWS_INDIVIDUAL = 	'6753';
var VIEWING_ROOM = 				'6725';
var VIEWING_ROOM_INDIVIDUAL = 	'6716';

var REGISTER_INDIVIDUAL = '6754';

var UPLOAD = 					'6761';
var COLLECTIONS = 				'6747';
var VOTE = 						'6735';
var TICKETS = 					'6741';
var AIRDATES = 					'6743';
var ONE_OFF = 					'6751';

// GAMES SECTION
var GAMES = 					'6733';
var GAMES_MAIN = 				'6728';
var GAMES_LIST = 				'6729';
var GAMES_PAGE = 				'6730';
		
var SWEEPSTAKES = 				'6740';

var ARCADE = '6765';
var BOARDCARD = '6763';
var CASTING = '6744';
var FAQS = '6749';
var FEEDBACK = '6750';
var FRONTDOOR = '2000';
var HD = '6711';
var NEWSLETTER = '6739';
var PRINTABLE_INDIVIDUAL = '6752';
var PROMOTION = '6736';
var PUZZLE = '6764';
var SOCIALROOM = '6725';
var WEBISODES = '6755';
var FOLLOW = '6777';

// SHOW SPECIFIC
var PHILS_DIARY_INDIVIDUAL = '6745';
var PHILS_RIDE_INDIVIDUAL = '6745';
var PLAYER_OF_THE_WEEK = '6726';
var PONDEROSA_INDIVIDUAL = '6745';
var NOMINEES = '6742';

//******* THIS WAS ADDED TO BIG BROTHER LOCALLY - LEFT HERE FOR ORGANIZATION PURPOSES
// var MASHUP_CONTEST = '6768'; 

var FAN_PANEL = '6734';
var ELIMINATION_STATION_INDIVIDUAL = '6745';



// Possible deletion
var SHOW = 						'19401';
var FEATURE = 					'19595';
var UTILITY = 					'19596';
var VIDEO_INDIVIDUAL = 			'6727';
var FORUM_TOPIC = '6723';
var WATCH_AND_VOTE = '6746';
var VIDEO_CHAT_INDIVIDUAL = '6727';
var STARS = '6746';
var SPECIAL_VIDEOS = '6745';
var SPORTS = '6766';
var SPONSORED_SECTION = '6748';
var RECIPES_INDIVIDUAL = '6759';
var SCHEDULE_INDIVIDUAL = '6762';
var PARTNER_LANDING = '6731';
var MUSIC = '6760';
var INTERACT = '6767';
var MAGAZINE_EXCERPT = '6684';
var HOUSECALLS = '6737';
var HOUSECALLS_INDIVIDUAL = '6727';
var BOOK_EXCERPT = '6683';



if(typeof DW_onid == "undefined") { DW_onid = ""; } else { DW_onid = eval(DW_onid); }

if(typeof DW_subonid != "undefined") { DW_onid += ":"; }
if(typeof DW_subonid == "undefined") { DW_subonid = ""; } else { DW_subonid = DW_subonid; }

if(typeof DW_subsub == "undefined") { DW_subsub = ""; } else { DW_subsub = ":" + eval(DW_subsub); }

// ADDED 021010 - BRETT - for DW
if(DW_subsub == "") {
	if(DW_subonid == "") {
		onidFinal = DW_onid;
	} else {
		onidFinal = DW_subonid;
	}
} else {
	onidFinal = DW_subsub.replace(':', '');	
}

if(typeof DW_page_type == "undefined") { DW_page_type = ""; } else { DW_page_type = eval(DW_page_type); }
if(typeof DW_adnode == "undefined") { 
	if(DW_subsub != "") {DW_adnode = DW_subsub.replace(":", "")} else {DW_adnode = DW_subonid.replace(":", ""); }
}  else { DW_adnode = "";}


if(typeof(DW_siteid) == 'undefined') {
	var DW_siteid = "164";
}

var ncat = DW_onid + DW_subonid + DW_subsub + ":";

var DW_ptid = DW_page_type;
var DW_title = document.title;

function read_cookie(cookie_name) {
  var results = document.cookie.match ('(^|;) ?' + cookie_name + '=([^;]*)(;|$)');
  if (results) return (unescape(results[2]));
  else return null;
}

var DW_ursuid = read_cookie("cbscomm_u");

// THESE TWO VARIABLES ARE DEFINED cnetPack

	function getAdvCookie(name) {
		var pos = document.cookie.indexOf(name + "=");
		return unescape(document.cookie.substring(pos + name.length + 1, pos + name.length + 2));
	}

	if((document.location.href == "http://www.cbs.com/")||(document.location.href == "http://cbsstatic.dev.drt.cbsig.net/")||(document.location.href == "http://integ-www.cbs.com/")||(document.location.href == "http://170.20.125.193/"))    {
		DW_adnode = "1";
		DW_ptid = "2000";
		//Jcval = "22887;;CBS Homepage;;";
	}

if (typeof cbsiRegisterAdGlobals != 'undefined' && typeof cbsiSetDeferredLocalPage != 'undefined' && typeof cbsiGetAd != 'undefined') {

	var cbsiAdGlobal = new Object();
		
	if(typeof dvar_genre == "undefined") { dvar_genre = "" }
	cbsiAdGlobal.SITE = DW_siteid;
	cbsiAdGlobal.PTYPE = DW_ptid;
	//cbsiAdGlobal.PTYPE = "6710";
	cbsiAdGlobal.BRAND = '57';
	cbsiAdGlobal.DVAR_SESSION = getAdvCookie('CBS_ADV_VAL');
	cbsiAdGlobal.DVAR_GENRE = dvar_genre; //set proper dvar_genre here
	if (typeof(bypasskey) != 'undefined') {
		cbsiAdGlobal.BYPASSKEY = bypasskey;
	}
	cbsiAdGlobal.NCAT = ncat;
	//cbsiAdGlobal.NCAT = "31786";
	//cbsiAdGlobal.REFRESH = '1';
	
	if ( (window.location.hostname == "shadow.cbs.com") || (window.location.hostname == "stage-3.cbs.com") || (window.location.hostname == "10.0.2.2")) {
		cbsiAdGlobal.AD_HOST = "madstage.cbs.com";
	}
	else {
		cbsiAdGlobal.STAGING = '0';
	}
	
	
	cbsiAdGlobal.NODE = DW_adnode;
	//cbsiAdGlobal.NODE = "31786";
	
		
	cbsiRegisterAdGlobals(cbsiAdGlobal);
	
	cbsiSetDeferredLocalPage('/assets/local_file.html');
	
	//300x250 ad (POS 100)
	var cbsiad16_100 = {
		'SP' : '16',
		'POS' : '100',
		'WIDTH' : '300',
		'HEIGHT' : '260',
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//300x250 ad (POS 200)
	var cbsiad16_200 = {
		'SP' : '16',
		'POS' : '200',
		'WIDTH' : '300',
		'HEIGHT' : '260',
		'REFRESH' : '1'
	};
	
	//728x90 ad (POS 100)
	var cbsiad15_100 = {
		'SP' : "15",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//728x90 ad (POS 200)
	var cbsiad15_200 = {
		'SP' : "15",
		'POS' : "200",
		'WIDTH' : '738',
		'HEIGHT' : '90',
		'REFRESH' : '1'
	};
	
	//skin ad
	var cbsiad119_100 = {
		'SP' : "119",
		'POS' : "100",
		'REFRESH' : '1'
	};
	
	try
	  {
		if (device.isDesktop) {cbsiGetAd(cbsiad119_100)}
	  }
	catch(err)
	  {
		cbsiGetAd(cbsiad119_100)
	  }
	
	
	//skin ad 2
	var cbsiad119_200 = {
		'SP' : "119",
		'POS' : "200",
		'REFRESH' : '1'
	};
	
	
	
	
	//pushdown ad
	var cbsiad234_100 = {
		'SP' : "234",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//pushdown ad
	var cbsiad234_200 = {
		'SP' : "234",
		'POS' : "200",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//234x60 presented by ad
	var cbsiad63_100 = {
		'SP' : "63",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//300x60 ad
	var cbsiad110_100 = {
		'SP' : "110",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//300x100 ad
	var cbsiad162_100 = {
		'SP' : "162",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//magnet ad
	var cbsiad266_100 = {
		'SP' : "266",
		'POS' : "100",
		'CALLBACK' : {onembed: onEmbedCallback, onload: onLoadCallback},
		'REFRESH' : '1'
	};
	
	//interstitial ad
	var cbsiad80_100 = {
		'SP' : "80",
		'POS' : "100",
		'REFRESH' : '0'
	};
	
	try
	  {
		if (device.isDesktop) {cbsiGetAd(cbsiad80_100);}
	  }
	catch(err)
	  {
		cbsiGetAd(cbsiad80_100);
	  }
	
	
}

function onEmbedCallback (adObj) {
    jQuery('#'+ adObj.divId).css({'opacity':'0'});
}


function onLoadCallback (adObj) {
	
    var numChildren = jQuery('#'+ adObj.divId + ' div.adHolder').children().size();

    if ((adObj.divId == 'cbs-pushdown')&&(numChildren > 1)) {
        //jQuery('#cbs-pushdown').css({'padding-top':'10px'});
        //jQuery('#cbs-pushdown').css({'padding':'5px 0 5px 0'});
    }

    jQuery('#'+ adObj.divId).animate({"opacity": "1"}, 700);

    if (adObj.isBlank == 1) {
        jQuery('#'+ adObj.divId).css({"overflow": "hidden"});
        jQuery('#'+ adObj.divId).animate({"height": "0"}, 1500);
    }

    if((adObj.isBlank==0)&&(adObj.divId=="ads_magnet")){jQuery('#'+adObj.divId).css({"width": "100%"});}
    
    if((adObj.isBlank==1)&&(adObj.divId=="cbs-ad-300x250-0")){    	
    	jQuery('.cbs-show-content-right').css({"padding-top":"24px"});
    }
}