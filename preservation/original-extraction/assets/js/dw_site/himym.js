DW_onid = "PRIMETIME";
DW_subonid = "19819";
var dvar_genre = "comedy";

str = document.location.href;
if(str.indexOf("/games/")>1) {
        DW_page_type = "6729";
}
if(str.indexOf("/video/collections/")>1) {
        DW_page_type = "COLLECTIONS";
}
if(str.indexOf("/desktop/")>1) {
        DW_page_type = "ONE_OFF";
}
if(str.indexOf("vs=svr")>1) {
        DW_page_type = "VIEWING_ROOM";
}
if(str.indexOf("/forum/")>1) {
        DW_page_type = "FORUM";
}
if(str.indexOf("/wedding/")>1) {
        DW_page_type = "ONE_OFF";
}
if(str.indexOf("/ultimate_fan/")>1) {
        DW_subsub = "32397";
        DW_page_type = "6778";
}
if(str.indexOf("/feature_central/")>1) {
        DW_page_type = "10021";
}
if(str.indexOf("/how_i_met_my_other/")>1) {
    DW_page_type = "33495";
}
if(str.indexOf("/lilysinlabor/")>1) {
    DW_page_type = "ONE_OFF";
}
if(str.indexOf("heynannynanny")>1) {
    DW_page_type = "ONE_OFF";
    DW_subonid = "34282";
}

if(str.indexOf("brobibs")>1) {
	DW_page_type = "6751";
	DW_subsub = "34577";
}

if(str.indexOf("dudeaprons")>1) {
	DW_page_type = "6751";
	DW_subsub = "34571";
}
if(str.indexOf("/giveaway")>1) {
	DW_page_type  = "6740";
	DW_subsub = "34570";
	
}
if(str.indexOf("/bro-code-for-parents-giveaway")>1) {
    DW_page_type = "6740";
    DW_subonid = "34290";
}

if(str.indexOf("/video_trivia")>1) { 
    DW_subsub = "34738"; 
    DW_page_type = "6733";
}
if(str.indexOf("/music-vault")>1) { 
    DW_subsub = "34752"; 
    DW_page_type = "6735";
}
if(str.indexOf("/connect")>1) {
	DW_page_type = "6781";
}