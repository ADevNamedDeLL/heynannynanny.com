 CBS.declareNS('CBS.Account');

/**
 * CBS.Account
 * CBS.Account.Modal
 * CBS.Account.Session
 * CBS.Account.Register
 * CBS.Account.Settings
 * CBS.Account.Response
 */


(function () {

CBS.Account = {
  api: '',
  bucket: '',
  redirect: '',
  callback: '',
  callback_logout: '',
  callback_register: '',
  callback_social: '',
  id: {
    src: {login: 'id-account-login',relogin: 'id-account-relogin', register: 'id-account-register'},
    modal: {login: 'id-account-login-window',relogin: 'id-account-relogin-window', register: 'id-account-register-window',register_facebook:'id-account-register-window-missing-fields'},
    wrapper: {settings_form: 'id-account-settings-form-wrapper',password_form:'id-account-password-form-wrapper',forgot_password:'id-forgot-password-wrapper'},
    form: {login: 'id-account-login-form', register: 'id-account-register-form', register_facebook: 'id-account-register-window-missing-fields-form',settings:'id-account-settings-form',password:'id-account-password-form',forgot_password:'id-forgot-password-form',profile_photo:'id-form-profile-photo'}
  },
  
  IsNumber: function (val) {
		if((parseFloat(val) == parseInt(val)) && !isNaN(val)){
			return true;
		} else {
			return false;
		}
	},
  
  View: {
    Close: function () {
      if (CBS.Account.api != '') {
        try {
          CBS.Account.api.hide();
        } catch (e) {}
      }
    },
    ClearPrevStates: function () {
      $('#' + CBS.Account.id.modal.login).removeClass('inline').removeClass('to-right').removeClass('to-left');
      $('#' + CBS.Account.id.modal.register).removeClass('inline').removeClass('to-right').removeClass('to-left');
    },

    CloseForgotPassword: function () {
      $('#id-forgot-password-one').show();
      $('#id-forgot-password-two').hide();
      
      CBS.Account.View.CleanFormMessage(CBS.Account.id.modal.relogin);
      CBS.Account.View.CleanFormMessage(CBS.Account.id.modal.login);
      $('#' + CBS.Account.id.wrapper.forgot_password).hide();
    },

    Update: {
      Bar: function (type,html) {
        if (type == 'user') {
          $.ajax({
            url: CBS.Host + '/account/user_bar/',
            type: 'GET',
            dataType: 'json',
            error: function () { window.location.reload(); },
            success: function (resp) {
              try {
                if (resp.success === true) {
                  $('#cbs-user-bar').html(resp.html);
                }
              } catch (e) {}
            }
          });
        }
        if (type == 'anon') {
          $('#cbs-user-bar').html(html);
        }
      }
    },
    
    Register: function () {
      CBS.Account.View.Close();
      CBS.Account.View.ClearPrevStates();
      
      $.ajax({
        url: CBS.Host + '/account/register',
        type: 'GET',
        dataType: 'json',
        error: function () {
        },
        success: function (resp) {
          if (resp.success === true) {
          	// remove prev
            $('body').append(resp.html);
            
            CBS.Account.View.InitRecaptcha();
            
            try {
              $('a#' + CBS.Account.id.src.register).tooltip( {
                position:'bottom left',
                events: {
                  def: "click, ''",
                  tooltip: "click"
                },
                effect:'slide',
                offset: [13,40],
                tip: '#' + CBS.Account.id.modal.register
              });
              CBS.Account.api = $('a#' + CBS.Account.id.src.register).data('tooltip');
              CBS.Account.api.show();
            } catch (e) {}
          }
        }
      });
      
    },
    
    RegisterInline: function (settings) {
      CBS.Account.View.Close();
      var os = [13,40];
      var el_id = 'a#' + CBS.Account.id.src.register;
      var pos = 'bottom';
      
      if (typeof settings == 'object') {
        el_id = '#' + settings.id + '-t-l-k';
        $('#' + settings.id).append('<a id="'+settings.id+'-t-l-k" href="#" style="display:;"></a>');
        pos = 'bottom center';
        if (settings.off_set != undefined && settings.off_set != '') { os = settings.off_set; }
      }
      
      $.ajax({
        url: CBS.Host + '/account/register',
        type: 'GET',
        dataType: 'json',
        error: function () {
        },
        success: function (resp) {
          if (resp.success === true) {
          	// remove prev
            $('body').append(resp.html);
            
            try {
              $(el_id).tooltip( {
                position:pos,
                events: {
                  def: "click, ''",
                  tooltip: "click"
                },
                effect:'slide',
                offset: os,
                positionLeft:true,
                tip: '#' + CBS.Account.id.modal.register,
                onBeforeShow: function () {
                  $('#' + CBS.Account.id.modal.register).addClass('inline ' + settings.position);
                }
              });
              CBS.Account.api = $(el_id).data('tooltip');
              CBS.Account.api.show();
              
              CBS.Account.View.InitRecaptcha();
            } catch (e) {if (console) {console.log(e.message) }}
          }
        }
      });
      
    },

    Login: function () {
      CBS.Account.View.Close();
      CBS.Account.View.ClearPrevStates();
      try {
         $('a#' + CBS.Account.id.src.login).tooltip( {
          position:'bottom left',
          events: {
            def: "click, ''",
            tooltip: "click"
          },
          effect:'slide',
          offset: [13,70],
          tip: '#' +  CBS.Account.id.modal.login
        });
        CBS.Account.api = $('a#' + CBS.Account.id.src.login).data('tooltip');
        CBS.Account.api.show();
        
        $('#' + CBS.Account.id.form.login).bind('keydown', function (e) {
        	if (e.keyCode == 13) {
        		CBS.Account.Session.Login();
        	}
        });
      } catch (e) {}
    },
    
    LoginInline: function (id,off_set,callback,position,reg_off_set) {
      CBS.Account.View.Close();
      CBS.Account.View.ClearPrevStates();
      
      var os  = [12,0];
      var pos = '';
      var inline_reg = false;
      var reg_os = '';
      
      if (off_set != undefined && off_set != '') { os = off_set; }
      if (callback != undefined && callback != '') { CBS.Account.callback = callback; }
      if (position != undefined && position != '') { pos = 'to-' + position; }
      if (reg_off_set != undefined && reg_off_set != '') { reg_os = reg_off_set;inline_reg = true; }
      
      $('#' + CBS.Account.id.modal.login).addClass('inline ' + pos);
      
      if (inline_reg === true) {
        $('.inline a.cls-cbs-login-box-signup-link').removeAttr('onclick').bind('click', function () {
          CBS.Account.View.RegisterInline({id:id,off_set:reg_os,position:pos});
        });
      }
      
      try {
         $('#' + id).tooltip( {
          position:'bottom center',
          events: {
            def: "click, ''",
            tooltip: "click"
          },
          effect:'slide',
          offset:os,
          positionLeft:true,
          tip: '#' +  CBS.Account.id.modal.login
        });
        CBS.Account.api = $('#' + id).data('tooltip');
        CBS.Account.api.show();
        
        $('#' + CBS.Account.id.form.login).bind('keydown', function (e) {
        	if (e.keyCode == 13) {
        		CBS.Account.Session.Login();
        	}
        });
      } catch (e) {if (console) {console.log(e.message)}}
    },

    ReLogin: function () {
      
      $.ajax({
        url: CBS.Host + '/account/go_settings/',
        type: 'GET',
        dataType: 'json',
        error: function () {
          alert('Error occured, please try again later');
        },
        success: function (resp) {
          if (resp.success === true) {
            window.location.href = '/account/settings/';
          } else {
            try {
              $('a#' + CBS.Account.id.src.relogin).tooltip( {
                position:'bottom left',
                events: {
                  def: "click, ''",
                  tooltip: "click"
                },
                effect:'slide',
                offset: [13,70],
                tip: '#' +  CBS.Account.id.modal.relogin
              });
              CBS.Account.api = $('#' + CBS.Account.id.src.relogin).data('tooltip');
              CBS.Account.api.show();
              
              $('#' + CBS.Account.id.form.login).bind('keydown', function (e) {
                if (e.keyCode == 13) {
                  CBS.Account.Session.ReLogin();
                }
              });
            } catch (e) {}
          }
        }
      });
    },
    
    LoginWindow: function(r) {
      var redirect = '';
      if (arguments.length == 1) {
        redirect = r;
      }
      window.open('http://www.cbs.com/account/session/?r='+redirect,'CBS_COM_LoginWindow',"status=0,toolbar=0,menubar=0,resizable=0,scrollbars=1,width=970,height=800");
    },

    SocialMissing: function (el_id) {
      CBS.Account.View.Close(CBS.Account.id.src.register);
      CBS.Account.View.Close(CBS.Account.id.src.login);
      
      var _opacity = 0.7;
      var _top = 200;
      
      if (CBS.UserAgent.match(/iPhone|iPod|iPad|BlackBerry|webOS|Android/i)) {
        _top = 10;
        _opacity = 0.9;
      }
      
      $('#' + el_id).overlay({
        top: _top,
        load:true,
        closeOnClick:false,
        closeOnEsc:false,
        mask: {color:'#000', loadSpeed:200, opacity:_opacity},
        api:true
      });
      
      CBS.Account.api = $('#' + el_id).data('overlay');
      CBS.Account.api.show();
      
    },

    ForgotPassword: function () {
      CBS.Account.View.CleanFormMessage(CBS.Account.id.modal.login);
      CBS.Account.View.CleanFormMessage(CBS.Account.id.modal.relogin);
      $('#' + CBS.Account.id.wrapper.forgot_password).show();
      $('#' + CBS.Account.id.form.forgot_password).bind('keydown', function (e) {
      	if (e.keyCode == 13) return false;
      });
    },

    FormError: function (parent_el, content) {
      var trg = $('#' + parent_el).find('div.form-message');
      trg.find('div.error').remove();
      trg.find('div.info').remove();
      var html  = '<div class="error">' + content + '</div>';
      trg.prepend(html).show();
    },

    FormMessage: function (parent_el, content) {
      var trg = $('#' + parent_el).find('div.form-message');
      trg.find('div.info').remove();
      trg.find('div.error').remove();
      var html  = '<div class="info">' + content + '</div>';
      trg.prepend(html).show();
    },

    CleanFormMessage: function (parent_el) {
      var trg = $('#' + parent_el).find('div.form-message');
      trg.find('div.info').remove();
      trg.find('div.error').remove();
      trg.html('').hide();
    },
    
    ReadNotice: function (n_id) {
    	if (CBS.UF.Notices) {
    		CBS.UF.Notices.Close(n_id);
    		$('#cbs-account-notification-notice-row-' + n_id).fadeOut();
    	}
    },
    
    Notifications: function (tab) {
    	 $.ajax({
         url: CBS.Host + '/account/notifications/',
         type: 'GET',
         dataType: 'json',
         error: function () {
           alert('Error occured, please try again later');
         },
         success: function (resp) {
           if (resp.success === true) {
             tab.html(resp.html);
           }
         }
       });
    },
    
    InitRecaptcha: function () {
      if ( typeof(Recaptcha) != 'undefined' ) {
        if ($('#id-recaptcha').length > 0) {
          Recaptcha.create(recaptcha_key, 'id-recaptcha', {
          theme: "white",
          callback: Recaptcha.focus_response_field});
        }
      }
    }

  },
  
  Session: {
    Status: function () {

    },

    Logout: function () {
      $.ajax({
        url: CBS.Host + '/account/logout/',
        type: 'GET',
        dataType: 'json',
        error: function () {
          alert('Error occured, please try again later');
        },
        success: function (resp) {
          if (resp.success === true) {
            if (resp.isLoggedIn === false) {
              //CBS.Account.View.Update.Bar('anon',resp.html);
              if (CBS.Account.callback_logout != '') {
                try {
                  if (typeof(CBS.Account.callback_logout) == 'string') { window[CBS.Account.callback_logout](resp); }
                  if (typeof(CBS.Account.callback_logout) == 'function') { CBS.Account.callback_logout(resp); }
                } catch (e) { if (console) { console.log(e.message); } }
              } else {
                window.location.reload();
              }
            }
          }
        }
      });
    },

    Login: function () {
      $.ajax({
        url: CBS.Host + '/account/login/',
        type: 'POST',
        data: $('#' + CBS.Account.id.form.login).serialize(),
        dataType: 'json',
        error: function () {
          //alert('Error occured, please try again later');
        },
        success: function (resp) {
          if (resp.success === true) {
            CBS.Account.View.Update.Bar('user');
            CBS.Account.View.Close(CBS.Account.id.src.login);
            
            if (CBS.Account.callback != '') {
              try {
                if (typeof(CBS.Account.callback) == 'string') { window[CBS.Account.callback](resp); }
                if (typeof(CBS.Account.callback) == 'function') { CBS.Account.callback(resp); }
              } catch (e) { if (console) { console.log(e.message); } }
            } else {
              window.location.reload();
            }
          } else {
            CBS.Account.View.FormError(CBS.Account.id.modal.login, resp.messages);
          }
        }
      });
    },

    ReLogin: function () {
      $.ajax({
        url: CBS.Host + '/account/relogin/',
        type: 'POST',
        data: $('#' + CBS.Account.id.form.login).serialize(),
        dataType: 'json',
        error: function () {
          alert('Error occured, please try again later');
        },
        success: function (resp) {
          if (resp.success === true) {
            CBS.Account.View.Close(CBS.Account.id.src.relogin);
            window.location.href  = '/account/settings/';
          } else {

            if (resp.message.search(/Could not reverify/i) >= 0) {
              CBS.Account.View.FormError(CBS.Account.id.modal.relogin, 'Could not verify user. Please use the same email and password you used to login earlier.');
            } else if (resp.message.search(/did not match/i) >= 0) {
              CBS.Account.View.FormError(CBS.Account.id.modal.relogin, 'Bad user or password');
            } else {
              CBS.Account.View.FormError(CBS.Account.id.modal.relogin, resp.message);
            }
          }
        }
      });
    },

    SocialWindow: function (url,title,width,height) {
      if (arguments.length == 2) {
        width = 500;height=350;
      }

      var left = (screen.width/2)-(width/2);
      var top = (screen.height/2)-(height/2);
      window.open(url,title,"width="+width+",height="+height+",status=0,toolbar=0,top="+top+",left="+left);
    },

    Facebook: function (re_auth) {
    	if (arguments.length == 0)
    		CBS.Account.Session.SocialWindow("/account/fb_login/","Account_FB_Login");
    	else {
    		if (re_auth)
    			CBS.Account.Session.SocialWindow("/account/fb_relogin/","Account_FB_ReLogin");
    	}
    },
    
    Twitter: function (re_auth) {
    	if (arguments.length == 0)
    		window.open("/account/twitter_login/","Account_TW_Login","width=500,height=580,status=0,toolbar=0,scrollbars=1");
    	else {
    		if (re_auth)
    			window.open("/account/twitter_relogin/","Account_TW_ReLogin","width=500,height=580,status=0,toolbar=0,scrollbars=1");
    	}
    },

    Connect: {
      Facebook: function () {
        CBS.Account.Session.SocialWindow("/account/fb_connect/","Account_FB_Connect");
      },
      Twitter: function () {
        CBS.Account.Session.SocialWindow("/account/twitter_connect/","Account_TW_Connect",500,580);
      }
    },

    ForgotPassword: function () {
      CBS.Account.View.CleanFormMessage(CBS.Account.id.wrapper.forgot_password);

      if ( $('#' + CBS.Account.id.form.forgot_password ).find('input[name="email"]').val() == '' ) {
        CBS.Account.View.FormError(CBS.Account.id.wrapper.forgot_password, 'Enter your email address');
        return;
      } else {
        if ( !CBS.Account.Validate.Email($('#' + CBS.Account.id.form.forgot_password ).find('input[name="email"]').val())) {
          CBS.Account.View.FormError(CBS.Account.id.wrapper.forgot_password, 'Please enter a valid email address');
          return;
        }
      }

      $.ajax({
        url: CBS.Host + '/account/forgot_password/',
        type: 'POST',
        data: $('#' + CBS.Account.id.form.forgot_password).serialize(),
        dataType: 'json',
        error: function () {
          alert('Error occured, please try again later');
        },
        success: function (resp) {
          if (resp.success === true) {
            $('#id-forgot-password-one').hide();
            $('#id-forgot-password-two').fadeIn();
            document.getElementById(CBS.Account.id.form.forgot_password).reset();
          } else {
            var html = '';
            if (resp.message == 'VALIDATION_FAILED') {
              for (var x in resp.errors) {
                html += x + ' ' + resp.errors[x] + "<br />";
              }
              CBS.Account.View.FormError(CBS.Account.id.wrapper.forgot_password, html);
            }
          }
        }
      });
    }
  },

  Register: {

    Validate: function () {
      var form  = $('#' + CBS.Account.id.form.register);
      var err_count = CBS.Account.Validate.Registration(form);
      
      if ( form.find('input[name="_agree"]').is(':checked') === false ) {
        CBS.Account.Message.Error(form.find('input[name="_agree"]'),'You must read and agree the Terms of Use');
        err_count += 1;
      }
      
      return (err_count > 0) ? false: true;
    },
    
    ValidateSocial: function () {
      var form  = $('#' + CBS.Account.id.form.register_facebook);
      var err_count = CBS.Account.Validate.SocialRegistration(form);
      
      
      return (err_count > 0) ? false: true;
    },

    Default: function () {
      var state = CBS.Account.Register.Validate();

      if (state === true) {
        var form  = $('#' + CBS.Account.id.form.register);
        var param = {
          email: form.find('input[name="email"]').val(),
          password: form.find('input[name="password"]').val(),
          confirmPassword: form.find('input[name="confirmPassword"]').val(),
          firstName: form.find('input[name="firstName"]').val(),
          lastName: form.find('input[name="lastName"]').val(),
          birthday: form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val(),
          recaptcha_challenge_field: Recaptcha.get_challenge(),
          recaptcha_response_field: Recaptcha.get_response(),
          mpid: 4812
        };
        
        $.ajax({
          url: CBS.Host + '/account/do_register/',
          type: 'POST',
          data: param,
          dataType: 'json',
          error: function () {
            alert('Error occured, please try again later');
          },
          success: function (resp) {
            var html  = '';
            if (resp.success === true) {
              $('#'+CBS.Account.id.form.register).remove();
              
              if (CBS.Account.callback_register != '') {
                try {
                  if (typeof(CBS.Account.callback_register) == 'string') { window[CBS.Account.callback_register](resp); }
                  if (typeof(CBS.Account.callback_register) == 'function') { CBS.Account.callback_register(resp); }
                } catch (e) { if (console) { console.log(e.message); } }
              } else {
                html  = 'Account successfully created. <a href="javascript:void(0);" onclick="window.location.reload();">Login with your new account.</a>';
                CBS.Account.View.FormMessage(CBS.Account.id.modal.register, html);
              }
              
              document.getElementById(CBS.Account.id.form.register).reset();
            } else {
              if (resp.message == 'CAPTCHA_ERROR') {
                CBS.Account.Message.Error('#id-recaptcha','Please enter the text as it appears in the image');
                CBS.Account.View.InitRecaptcha();
              } else if (resp.message == 'VALIDATION_FAILED') {
                for (var x in resp.errors) {
                  html += x + ' ' + resp.errors[x] + "<br />";
                }
                CBS.Account.View.FormError(CBS.Account.id.modal.register, html);
              } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
              	CBS.Account.View.FormError(CBS.Account.id.modal.register, resp.message);
              } else {
                if (resp.errorMessages) {                  
                  for (var x in resp.errorMessages) {
                    html += resp.errorMessages[x] + '<br />';
                  }
                }
                CBS.Account.View.FormError(CBS.Account.id.modal.register, html);
              }
            }
          }
        });
      }
    },
    
    Social: function (which) {
      var form  = $('#' + CBS.Account.id.form.register_facebook);
      var end_point	=	'/account/fb_register/';
      
      var state = CBS.Account.Register.ValidateSocial();

      if (state === true) {
        var param = {
          email: form.find('input[name="email"]').val(),
          firstName: form.find('input[name="firstName"]').val(),
          lastName: form.find('input[name="lastName"]').val(),
          birthday: form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val(),
          accessToken: form.find('input[name="accessToken"]').val(),
          mpid: 4812
        };

        if (which == 'twitter') {
          param.secret  = form.find('input[name="secret"]').val();
          end_point	=	'/account/twitter_register/';
        }

        $.ajax({
          url: CBS.Host + end_point,
          type: 'POST',
          data: param,
          dataType: 'json',
          error: function () {
            alert('Error occured, please try again later');
          },
          success: function (resp) {
            if (resp.success === true) {
              //CBS.Account.View.Close();
              if (CBS.Account.callback_social_reg != undefined && CBS.Account.callback_social_reg != '') {
                try {
                  if (typeof(CBS.Account.callback_social_reg) == 'string') { window[CBS.Account.callback_social_reg](resp); }
                  if (typeof(CBS.Account.callback_social_reg) == 'function') { CBS.Account.callback_social_reg(resp); }
                } catch (e) { if (console) { console.log(e.message); } }
              } else {
                window.location.reload();
              }
            } else {
              var html  = '';
              if (resp.message == 'VALIDATION_FAILED') {
                for (var x in resp.errors) {
                  html += x + ' ' + resp.errors[x] + "<br />";
                }
                CBS.Account.View.FormError(CBS.Account.id.modal.register_facebook, html);
              } else {
                var trg = $('#' + CBS.Account.id.modal.register_facebook).find('div.content div.wrapper');
                trg.find('div.error').remove();
                html  = '<div class="error">';

                if (resp.errorMessages) {
                  for (var x in resp.errorMessages) {
                    html += resp.errorMessages[x] + '<br />';
                  }
                } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                  html += resp.message;
                }

                html += '</div>'
                trg.prepend(html);
              }
            }
          }
        });
      }

    }

  },

  Message: {
    Error: function (obj,message) {
      $(obj).parent().addClass('cbs-form-error').find('span.err__').html(message);
    },
    Clean: function (obj) {
      if (arguments.length == 1) {
        $(obj).parent().removeClass('cbs-form-error').find('span.err__').html('');
      } else {
        $('.cbs-account span.err__, .eula.contest-signup span.err__').each(function () {
          $(this).html('').parent().removeClass('cbs-form-error');
        });
      }
    }
  },

  Settings: {
    Validate: function (which) {
      var err_count = 0;
      var form  = null;

      if (which == 'settings') {
        form = $('#' + CBS.Account.id.form.settings);
        err_count = CBS.Account.Validate.Settings(form);
      } else if (which == 'pwd') {
        form  = $('#' + CBS.Account.id.form.password);
        err_count  = CBS.Account.Validate.Required(form);
        if (err_count == 0) {
          // passwords
          if ( form.find('input[name="newPassword"]').val().length < 4 ) {
            CBS.Account.Message.Error(form.find('input[name="newPassword"]'),'Please enter at least 4 characters');
            err_count += 1;
          }
          if ( form.find('input[name="confirmPassword"]').val() != form.find('input[name="newPassword"]').val() ) {
            CBS.Account.Message.Error(form.find('input[name="confirmPassword"]'),'Please enter same value again');
            err_count += 1;
          }
        }
      } else {
        throw('Invalid type selected');
      }
      
      return (err_count > 0) ? false: true;
    },
    Save: function () {
    	CBS.Loader.Show('Loading');
      var state = CBS.Account.Settings.Validate('settings');

      if (state === true) {
        var form  = $('#' + CBS.Account.id.form.settings);
        var param = {
          firstName: form.find('input[name="firstName"]').val(),
          lastName: form.find('input[name="lastName"]').val(),
          email: form.find('input[name="email"]').val(),
          address: form.find('input[name="address"]').val(),
          city: form.find('input[name="city"]').val(),
          state: form.find('input[name="state"]').val(),
          zip: form.find('input[name="zipcode"]').val(),
          country: form.find('input[name="country"]').val(),
          phone: form.find('input[name="phone"]').val(),
          birthday: form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val()
        };

        $.ajax({
          url: CBS.Host + '/account/save_settings/',
          type: 'POST',
          data: param,
          dataType: 'json',
          error: function () {
            alert('Error occured, please try again later');
          },
          success: function (resp) {
            var html = '';
            if (resp.success === true) {              
              CBS.Account.View.FormMessage(CBS.Account.id.wrapper.settings_form, 'Profile successfully updated');
            } else {
              if (resp.message == 'LOGIN_ERROR') {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.settings_form, 'Your session has expired. Please login again.');
              } else if (resp.message == 'RE_LOGIN_ERROR') {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.settings_form, 'You must re-login to update your settings');
              } else if (resp.message == 'VALIDATION_FAILED') {
                html  = '';
                for (var x in resp.errors) {
                  html += x + ' ' + resp.errors[x] + "<br />";
                }
                CBS.Account.View.FormError(CBS.Account.id.wrapper.settings_form, html);
              } else {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.settings_form, resp.message);
              }
            }
            CBS.Loader.Hide();
          }
        });
      }
    },
    
    ChangePassword: function () {
      var state = CBS.Account.Settings.Validate('pwd');
      
      if (state === true) {
        var form  = $('#' + CBS.Account.id.form.password);

        $.ajax({
          url: CBS.Host + '/account/change_password/',
          type: 'POST',
          data: form.serialize(),
          dataType: 'json',
          error: function () {
            alert('Error occured, please try again later');
          },
          success: function (resp) {
            if (resp.success === true) {
              CBS.Account.View.FormMessage(CBS.Account.id.wrapper.password_form, 'Password successfully changed');
            } else {              
              if (resp.message == 'LOGIN_ERROR') {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.password_form, 'Your session has expired. Please login again.');
              } else if (resp.message == 'RE_LOGIN_ERROR') {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.password_form, 'You must re-login to update your settings');
              } else {
                CBS.Account.View.FormError(CBS.Account.id.wrapper.password_form, 'Error occured, please try again later');
              }
            }
          }
        });
      }
    },
    ResetPassword: function () {
      var state = CBS.Account.Settings.Validate('pwd');

      if (state === true) {
        var form  = $('#' + CBS.Account.id.form.password);

        $.ajax({
          url: CBS.Host + '/account/reset_password/',
          type: 'POST',
          data: {token: form.find('input[name="token"]').val(), password: form.find('input[name="newPassword"]').val(), confirmPassword: form.find('input[name="confirmPassword"]').val()},
          dataType: 'json',
          error: function () {
            alert('Error occured, please try again later');
          },
          success: function (resp) {
            if (resp.success === true) {
              CBS.Account.View.FormMessage(CBS.Account.id.wrapper.password_form, 'Password successfully changed. Use your new password to login.');
            } else {
              CBS.Account.View.FormError(CBS.Account.id.wrapper.password_form, resp.message);
            }
          }
        });
      }
    },
    
    UploadPhoto: function () {
    	var form  = $('#' + CBS.Account.id.form.profile_photo);
    	// check
    	if ( form.find('input[name="profile_picture"]').val() == '' ) { return; }
    	// submit
    	form.submit();
    }
  },
  
  Validate: {
    Required: function (form) {
      var err_count = 0;
      form.find('input[rel="required"]').each (function () {
        if ( $(this).val() == '' ) {
          CBS.Account.Message.Error($(this),'This field is required');
          err_count += 1;
        }
      });
      return err_count;
    },
    Email: function (text) {
      var e_pattern = /^[-a-z0-9~!$%^&*_=+}{\'?]+(\.[-a-z0-9~!$%^&*_=+}{\'?]+)*@([a-z0-9_][-a-z0-9_]*(\.[-a-z0-9_]+)*\.(aero|arpa|biz|com|coop|edu|gov|info|int|mil|museum|name|net|org|pro|travel|mobi|[a-z][a-z])|([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}))(:[0-9]{1,5})?$/i;
      return (text.search(e_pattern) == -1) ? false:true;
    },
    
    Registration: function (form) {
      var err_count = 0;
      var n_pattern = /^[-A-Za-z' ]*$/;

      CBS.Account.Message.Clean();
      
      err_count  = CBS.Account.Validate.Required(form);

      if (err_count == 0) {
        
        if(form.find('input[name="email"]').length > 0) {
          if ( !CBS.Account.Validate.Email(form.find('input[name="email"]').val())) {
            CBS.Account.Message.Error(form.find('input[name="email"]'),'Please enter a valid email address');
            err_count += 1;
          }
        }
        if (form.find('input[name="firstName"]').val().search(n_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="firstName"]'),'Please enter a valid first name');
          err_count += 1;
        } else {
          if ( form.find('input[name="firstName"]').val().length > 200 ) {
            CBS.Account.Message.Error(form.find('input[name="firstName"]'),'First name is too long');
            err_count += 1;
          }
        }
        if (form.find('input[name="lastName"]').val().search(n_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="lastName"]'),'Please enter a valid last name');
          err_count += 1;
        } else {
          if ( form.find('input[name="lastName"]').val().length > 200 ) {
            CBS.Account.Message.Error(form.find('input[name="lastName"]'),'Last name is too long');
            err_count += 1;
          }
        }

        // passwords
        try {
          if ( form.find('input[name="password"]').val().length < 4 ) {
            CBS.Account.Message.Error(form.find('input[name="password"]'),'Please enter at least 4 characters');
            err_count += 1;
          }
          if ( form.find('input[name="password"]').val().length > 12 ) {
            CBS.Account.Message.Error(form.find('input[name="password"]'),'Password too long. Must be 4 to 12 characters long');
            err_count += 1;
          }
          if ( form.find('input[name="confirmPassword"]').val() != form.find('input[name="password"]').val() ) {
            CBS.Account.Message.Error(form.find('input[name="confirmPassword"]'),'Please enter same value again');
            err_count += 1;
          }
        } catch (e) {}
      }
      
      return err_count;
    },
    
    Settings: function (form) {
      var err_count = CBS.Account.Validate.Registration(form);
      var adr_pattern = /^[-A-Za-z0-9\-#.' ]*$/;
      var city_pattern = /^[-A-Za-z0-9' ]*$/;
      var state_pattern = /^(AK|AL|AR|AZ|CA|CO|CT|DC|DE|FL|GA|HI|IA|ID|IL|IN|KS|KY|LA|MA|MD|ME|MI|MN|MO|MS|MT|NB|NE|NC|ND|NH|NJ|NM|NV|NY|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VA|VT|WA|WI|WV|WY)$/i;
      var zip_pattern = /\d{5}(-\d{4})?/;
      var phone_pattern = /^(?:\+?1[-. ]?)?(?:\(?([0-9]{3})\)?[-. ]?)?([0-9]{3})[-. ]?([0-9]{4})$/;
      
      
      if (err_count == 0) {
        if (form.find('input[name="address"]').val().search(adr_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="address"]'),'Please enter a valid street address');
          err_count += 1;
        }
        if (form.find('input[name="city"]').val().search(city_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="city"]'),'Please enter a valid city');
          err_count += 1;
        }
        if ( $.trim( form.find('input[name="state"]').val() ).search(state_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="state"]'),'Invalid state');
          err_count += 1;
        }
        if (form.find('input[name="zipcode"]').val().search(zip_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="zipcode"]'),'Invalid zip code');
          err_count += 1;
        }
        if (form.find('input[name="country"]').val().search(adr_pattern) == -1) {
          CBS.Account.Message.Error(form.find('input[name="country"]'),'Please enter a valid country');
          err_count += 1;
        }
        if (form.find('input[name="phone"]').val().search(phone_pattern) === -1 ) {
          CBS.Account.Message.Error(form.find('input[name="phone"]'),'Please enter a valid phone number');
          err_count += 1;
        }
      }
      return err_count;
    },
    
    SocialRegistration: function (form) {
      return CBS.Account.Validate.Registration(form);
    }
  },
  
  Response: {
    SocialCB: function (resp) {
      if (resp == undefined) {
        resp = '';
      }
      if (CBS.Account.callback_social != '') {
        CBS.Account.View.Close();
        try {
          if (typeof(CBS.Account.callback_social) == 'string') { window[CBS.Account.callback_social](resp); }
          if (typeof(CBS.Account.callback_social) == 'function') { CBS.Account.callback_social(resp); }
        } catch (e) { if (console) { console.log(e.message); } }
      }
    }
  }
}
})();
