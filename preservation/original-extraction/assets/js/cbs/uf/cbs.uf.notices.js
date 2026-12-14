CBS.declareNS('CBS.UF.Notices');
CBS.UF.Notices = {
  Counter: 0,	NoticeURL: '/ultimate-fan/notices/',  __queue: [],	
	Get: function () {
    var cn = CBS.UF.Notices; cn.Counter++;
		$.ajax({
			url: cn.NoticeURL + 'read/', dataType: 'JSON',
			success: function(resp) {
				if (resp.success === true) {
          try {
            var n = resp.notifications;
            for (var i=0; i<n.length;i++) {
              if ( $.inArray(n[i].id,cn.__queue) == -1 ) {
                cn.__queue.push(n[i].id);
                $.jnotify("Congratulations!",n[i].text,undefined,{id: n[i].id,lifeTime:0, close: function (a) { cn.Close(a); } });
              }
            }
          } catch (e) {}
				}		
			}
		});
    if (cn.Counter < 100) { setTimeout("CBS.UF.Notices.Get()",10000); }
	},
	Close: function (n_id) {
		$.ajax({ url: CBS.UF.Notices.NoticeURL + 'mark/' + n_id + '/', dataType: 'JSON', success: function(resp) {} });
	}
};
(function(a){a.jnotify=function(b,c,d,e){var f,g,h,i,j,k,l;e=a.extend({id:0,lifeTime:0,click:undefined,close:undefined,customClass:""},e);f=a("#cbs-notification-box");if(!f.length){f=a("<div>",{id:"cbs-notification-box"}).prependTo(document.body)}g=a("<div>",{"class":"message-box",css:{display:"none"}});messageHeader=a("<div>",{"class":"message-header",html:b});h=a("<div>",{"class":"message-body"});i=a("<span>",{html:c});j=a("<a>",{"class":"message-close",href:"#",title:"Click for close this message",click:function(){a(this).parent().fadeOut(500,function(){a(this).remove()})}});if(typeof d!="undefined"){k=a("<div>",{"class":"thumb"});l=a("<img>",{src:d})}g.appendTo(f).fadeIn(500);j.appendTo(g);messageHeader.appendTo(g);h.appendTo(g);if(typeof k!="undefined"){k.appendTo(h);l.appendTo(k)}i.appendTo(h);if(e.lifeTime>0){setTimeout(function(){a(g).fadeOut(500,function(){a(this).remove()})},e.lifeTime)}if(e.customClass!=""){g.addClass(e.customClass)}if(typeof e.click!="undefined"){g.click(function(a){if(!jQuery(a.target).is(".message-close")){e.click.call(this)}})}if(typeof e.close!="undefined"){g.click(function(a){if(jQuery(a.target).is(".message-close")){e.close.call(this,e.id)}})}return this}})(jQuery)