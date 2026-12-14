CBS.declareNS('CBS.Show');

CBS.Show = function (options) {
	this.base	=	null;
	this.el_id = null;
  this.id = null;

  if (jQuery.trim(options.id) !== '') {
		this.id	=	options.id;
	}

  // set url (if any)
	if (jQuery.trim(options.base) !== '') {
		this.base	=	options.base;
	}

	//set element id (if any)
	if (jQuery.trim(options.el_id) !== '') {
		this.el_id	=	options.el_id;
	}

  // check required
  if ( this.id == null ) {
    throw('CBS.Show: Show ID is missing');
  }

  this.setDomId = function (el_id) {
    this.el_id = el_id;
    return this;
  }

  this.showSlider = function () {
    var id_cached = this.el_id;
    if ( $('#'+id_cached).length > 0 ) {
      $.get('/carousels/' + this.id + '/slider/', function (resp) {
        if (resp.success === true) {
          $('#' + id_cached).html(resp.html);
          $('#' + id_cached + ' div.slider').liteAccordion( { slideSpeed:400,containerHeight:173,containerWidth:574, headerWidth:50 } );
          var bg = $('div#cbs-show-content').css('backgroundColor');
          if (bg.search(/#/i) >= 0) {
            $('.cbs-show-slider .slider-item-metadata').css('background',$('div#cbs-show-content').css('backgroundColor'));
          } else {
            $('.cbs-show-slider .slider-item-metadata').css('background','#f5f5f5');
          }
          $('#' + id_cached + ' div.slider .slide h2').css('width','111px');
        }
      });
    }
  }
  
  this.showNexton = function () {
    var id_cached = this.el_id;
    if ( $('#'+id_cached).length > 0 ) {
      $.get('/show_items/' + this.id + '/nexton/', function (resp) {
        if (resp.success === true) {
          $('#' + id_cached).html(resp.html);
        }
      });
    }
  }

  this.showMarquee = function () {
    var currentName = this.el_id;
    var currentSlide = 1;
    var totalSlides;
    var facyFade = function(){
        $('.cbs-show-marquee-buylink').clearQueue().animate({opacity: 0.0}, 300, function(){
                        $('.cbs-show-marquee-buylink').hide(0, function(){
                            $('.nivo-lnkContainer[data-slidenum="'+ currentSlide +'"] > .cbs-show-marquee-buylink').show().clearQueue().animate({opacity: 1.0}, 500);      
                        });
                        
        });
    }
    
    var showHide = function(){
            $('.cbs-show-marquee-buylink').clearQueue().hide(0,function(){
            $('.nivo-lnkContainer[data-slidenum="'+ currentSlide +'"] > .cbs-show-marquee-buylink').clearQueue().show(0).css({opacity: 1.0});
        });
    }
    
    $('#' + currentName).cbsmarquee( {directionNav: true,pauseOnHover: true, animSpeed: 500,pauseTime: 6000, 
       
        onChangeSlide: function(){
             totalSlides = parseInt(($('#' + currentName).data('cbsSlider:vars').totalSlides));
             currentSlide = parseInt(($('#' + currentName).data('cbsSlider:vars').cS) + 1);
                if( $.browser.msie && parseInt($.browser.version) < 8 ){ 
                    showHide();
                }else{
                    if( $('.nivo-lnkContainer').length == totalSlides){ 
                         showHide();
                    }else if($('.nivo-lnkContainer[data-slidenum="'+ currentSlide +'"]').length == 0 ){
                        facyFade();
                    }else if($('.nivo-lnkContainer[data-slidenum="'+ currentSlide +'"]').length == 1 && $('.nivo-lnkContainer[data-slidenum="'+ (currentSlide - 1) +'"]').length == 0){
                        facyFade();
                    }else{
                        showHide();
                     }
                   }
                 }
            });
    showHide();  
    $('.buyLink').click(function(){
        $(this).parents("a").click(function () {
            return false;
        });
    });
  }
};
// NIVO sldr (formerly)

(function($){var cbsMarquee=function(element,options){var st=$.extend({},$.fn.cbsmarquee.defaults,options);var v={cS:0,cI:"",totalSlides:0,run:false,paused:false,stop:false};var sldr=$(element);sldr.data("cbsSlider:vars",v);sldr.css("position","relative");sldr.addClass("nivoSlider");var k=sldr.children().not("div");k.each(function(){var child=$(this);var link="";if(!child.is("img")){if(child.is("a")){child.addClass("nivo-imageLink");link=child}child=child.find("img:first")}if(link!=""){link.css("display","none")}child.css("display","none");v.totalSlides++});if(st.startSlide>0){if(st.startSlide>=v.totalSlides){st.startSlide=v.totalSlides-1}v.cS=st.startSlide}if($(k[v.cS]).is("img")){v.cI=$(k[v.cS])}else{v.cI=$(k[v.cS]).find("img:first")}if($(k[v.cS]).is("a")){$(k[v.cS]).css("display","block")}sldr.css("background",'url("'+v.cI.attr("src")+'") no-repeat');if(st.pauseOnHover){sldr.hover(function(){v.paused=true;clearInterval(tm);tm=""},function(){v.paused=false;if(tm==""&&!st.manualAdvance){tm=setInterval(function(){rn(sldr,k,st,false)},st.pauseTime)}})}sldr.bind("cbsSlider:animFinished",function(){v.run=false;$(k).each(function(){if($(this).is("a")){$(this).css("display","none")}});if($(k[v.cS]).is("a")){$(k[v.cS]).css("display","block")}if(tm==""&&!v.paused&&!st.manualAdvance){tm=setInterval(function(){rn(sldr,k,st,false)},st.pauseTime)}st.afterChange.call(this)});var tm=0;if(!st.manualAdvance&&k.length>1){tm=setInterval(function(){rn(sldr,k,st,false)},st.pauseTime)}if(st.directionNav){sldr.append('<div class="nivo-directionNav"><a class="nivo-prevNav">'+st.prevText+'</a><a class="nivo-nextNav">'+st.nextText+"</a></div>");if(st.directionNavHide){$(".nivo-directionNav",sldr).hide();sldr.hover(function(){$(".nivo-directionNav",sldr).show()},function(){$(".nivo-directionNav",sldr).hide()})}$("a.nivo-prevNav",sldr).live("click",function(){if(v.run){return false}clearInterval(tm);tm="";v.cS-=2;rn(sldr,k,st,"prev")});$("a.nivo-nextNav",sldr).live("click",function(){if(v.run){return false}clearInterval(tm);tm="";rn(sldr,k,st,"next")})}if(st.pauseOnHover){sldr.hover(function(){v.paused=true;clearInterval(tm);tm=""},function(){v.paused=false;if(tm==""&&!st.manualAdvance){tm=setInterval(function(){rn(sldr,k,st,false)},st.pauseTime)}})}sldr.bind("cbsSlider:animFinished",function(){v.run=false;$(k).each(function(){if($(this).is("a")){$(this).css("display","none")}});if($(k[v.cS]).is("a")){$(k[v.cS]).css("display","block")}if(tm==""&&!v.paused&&!st.manualAdvance){tm=setInterval(function(){rn(sldr,k,st,false)},st.pauseTime)}st.afterChange.call(this)})};var rn=function(sldr,k,st,nudge){var v=sldr.data("cbsSlider:vars");if(v&&(v.cS==v.totalSlides-1)){st.lastSlide.call(this)}if((!v||v.stop)&&!nudge){return false}st.beforeChange.call(this);if(!nudge){sldr.css("background",'url("'+v.cI.attr("src")+'") no-repeat')}else{if(nudge=="prev"){sldr.css("background",'url("'+v.cI.attr("src")+'") no-repeat')}if(nudge=="next"){sldr.css("background",'url("'+v.cI.attr("src")+'") no-repeat')}}v.cS++;if(v.cS==v.totalSlides){v.cS=0;st.slideshowEnd.call(this)}if(v.cS<0){v.cS=(v.totalSlides-1)}if($(k[v.cS]).is("img")){v.cI=$(k[v.cS])}else{v.cI=$(k[v.cS]).find("img:first")}st.onChangeSlide.call(this);if(st.controlNav){$(".nivo-controlNav a",sldr).removeClass("active");$(".nivo-controlNav a:eq("+v.cS+")",sldr).addClass("active")}$(".nivo-slice",sldr).remove();$(".nivo-box",sldr).remove();if(v.cI.attr("data-transition")){currentEffect=v.cI.attr("data-transition")}v.run=true;sldr.append($('<div class="nivo-slice"></div>').css({left:"0px",width:(v.cI.attr("width"))+"px",height:"0px",opacity:"0",background:'url("'+v.cI.attr("src")+'") no-repeat -'+0+"px 0%"}));var firstSlice=$(".nivo-slice",sldr);firstSlice.css({height:"100%",width:sldr.width()+"px"});firstSlice.animate({opacity:"1.0"},(st.animSpeed*2),"",function(){sldr.trigger("cbsSlider:animFinished")});st.afterLoad.call(this);return this};$.fn.cbsmarquee=function(options){return this.each(function(key,value){var element=$(this);if(element.data("cbsslider")){return element.data("cbsslider")}var cbsmarquee=new cbsMarquee(this,options);element.data("cbsslider",cbsmarquee)})};$.fn.cbsmarquee.defaults={animSpeed:500,pauseTime:3000,slices:15,startSlide:0,directionNav:true,directionNavHide:false,manualAdvance:false,prevText:"Prev",nextText:"Next",onChangeSlide:function(){},beforeChange:function(){},afterChange:function(){},slideshowEnd:function(){},lastSlide:function(){},afterLoad:function(){}}})(jQuery);