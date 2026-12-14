CBS.declareNS('CBS.UF');
CBS.declareNS('CBS.UF.Badge');

CBS.UF = {
	options: {
		sid: 0,
		url: '/uf/',
		notify: true
	},
	
	subscribe: function (path) {
		// like
		FB.Event.subscribe('edge.create',function (r,w) {
			CBS.UF.S(path,w._attr.ref,'L');
			$(document).trigger('uf.create');
		});
		// unlike
		FB.Event.subscribe('edge.remove',function (r,w) {
			CBS.UF.S(path,w._attr.ref,'UL');
		});
		// comment
		FB.Event.subscribe('comment.create',function (resp) {

			if(typeof assignToUserPrefs == 'function') { // THIS IS FOR CAPTURING A FORUM POSTS
				assignToUserPrefs();
			}

			CBS.UF.S(path,__c_ref,'C');
			$(document).trigger('uf.create');
		});
		// comment remove
		FB.Event.subscribe('comment.remove',function (r,w) {
			if (w !== undefined) CBS.UF.S(path,w._attr.ref,'UC');
		});
	},
	// give ultimate fan points
	S: function (path,attr,a) {
		if (attr === undefined) {
			return;
		}
		attr	=	attr+'::'+a;
		$.post(path + 'uf',{o:attr});
	},
	// push notification from server (if badge assigned in backend)
	Push: function () {
		jQuery.ajax({
			url: CBS.UF.options.url + 'push/' + CBS.UF.options.sid,
			type: 'GET',
			dataType: 'json',
			success: function (resp) {
				if (CBS.UF.options.notify === true) {
					CBS.UF.ShowNotification(resp.dom_id,resp);
				}
			}
		});
	},
	ShowNotification: function (id,resp) {
	    if (resp.success === true) {
	      $('body').append(resp.message);
	      $('#'+id).overlay({load:true,top:225});
	    }
	}
};

// UF Event handlers
$(document).bind('uf.create', function (event) {
	CBS.UF.Push();
} );

CBS.UF.Badge = function (options) {
	this.source_code	=	0;
		
	// set properties
	if (options.id !== undefined) {
		this.id = options.id;
	};
  
	if (options.source_code > 0) {
		// check if integer
		if (isNaN(parseInt(options.source_code)) === true) {
			throw('CBS.Badge: Source code is invalid');
		}
		this.source_code	=	options.source_code;
	};
  
	if (options.notify !== undefined) {
		CBS.UF.options.notify = options.notify;
	} else {
    CBS.UF.options.notify = false;
  };
	
	this.assign = function () {
    $.post(CBS.UF.options.url + 'badge_assign/',{sc:this.source_code}, function (resp) {
      
    });
    
//		jQuery.ajax({
//			url: CBS.UF.options.url + 'badge_assign/',
//			type: 'POST',
//			dataType: 'json',
//			data: {sc:this.source_code},
//			success: function (resp) {
//				if (CBS.UF.options.notify === true) {
//					CBS.UF.ShowNotification(resp.dom_id,resp);
//				}
//			}
//		});
	};
};