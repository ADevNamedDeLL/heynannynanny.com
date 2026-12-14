$(function () {
	$("ul#cbs-show-navigation-more-menu li a").each(function() {      
	    var label = $(this).text();
	   	if (label == 'Shop') {
	   		$(this).attr('target','_blank');
	   	}
	});
});