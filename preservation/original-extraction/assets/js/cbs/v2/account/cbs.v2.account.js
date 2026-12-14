CBS.declareNS('CBS.V2.Account');

CBS.V2.Account = function () {
    this.settings = {dom_id:null};
    var prvt = {
        obj:null,
        base_url:'/account/',
        default_redirect_url:'/user',
        formtype:'',
        forms:{
            login:'id-v2-account-login-form',
            forgot_password:'id-v2-forgot-password-form',
            reset_password:'id-account-password-form',
            register:'id-v2-account-register-form',
            social:'id-account-register-window-missing-fields-form',
            editBasicInfo:'id-v2-account-edit-basic-info',
            changeEmail:'id-v2-account-change-email-form',
            changePassword:'id-v2-account-change-password-form'
        },
        buttons:{
            sign_up_button:'signUpButton',
            basic_info_save:'basicInfoSaveButton',
            change_email_save:'changeEmailSaveButton',
            change_email_cancel:'changeEmailCancelButton',
            change_password_save:'changePasswordSaveButton',
            change_password_cancel:'changePasswordCancelButton'
        },
        dom_wrappers:{
            forgot_password:'id-forgot-password-wrapper',
            login_reg:'id-login-reg-parent-wrapper'
        },
        texts:{
            registration_loading:'Loading...',
            reauth_failed:'The password you entered is invalid. Please enter the valid password to change personal data',
            basic_info_edit_success:'You have successfully changed your personal information',
            change_email_success:'You have successfully changed your email',
            change_password_success:'You have successfully changed your password'
        }
    };
    prvt.obj = this;
    this.path = null;

    var zipPresent = false;
    var confirmEmailPresent = false;

    this.callback = {
        onLogin:null,
        onLogout:null,
        onRegister:null,
        onLoginSocial:null,
        onRegisterSocial:null,
        onRegisterSocialErrors:null,
        onRegisterSocialExists:null,
        onFailLogin:null,
        onFailRegister:null,
        onLoadLoginView:null,
        onLoadRegisterView:null,
        onRegisterButtonWait:null,
        onRegistrationErrors:null
    };

    var userId;

    this.getUserId = function() {
        return userId;
    };

    this.setUserId = function(value) {
        if (typeof value != 'undefined' && value) {
            userId = value;
        }
    };

    this.log = function (message) {
        if (console) {
            console.log(message);
        }
    };

    this.setForms = function (arr) {
        for (var i in arr) {
            prvt.forms[i] = arr[i];
        }
    };
    this.getForm = function (key) {
        return prvt.forms[key];
    };

    this.message = {
        error:function (el_id, message, inline) {

            if (arguments.length == 3 && inline === true) {
                $('#' + el_id).parent().find('.err__').html(message);
                return;
            }

            var trg = $('#' + el_id).find('div.form-message');
            trg.find('div.error').remove();
            trg.find('div.info').remove();
            var html = '<div class="error">' + message + '</div>';
            trg.prepend(html).show();
        },
        errorV2:function (el_id, message) {
            var wrapper = $('#' + el_id).find('div.cbs-og-error-message-wrapper');
            wrapper.find('div.cbs-og-error-message-box').remove();
            var box = '<div class="cbs-og-error-message-box">' + message + '</div>';
            wrapper.prepend(box).show();
        },
        errorInlineV2:function (element, message) {
            element.parent().next('.err__').html(message);
        },
        clearErrorInlineV2:function (element) {
            element.parent().next('.err__').html('');
        },
        clearErrorsV2:function (el_id) {
            var wrapper = $('#' + el_id).find('div.cbs-og-error-message-wrapper');
            wrapper.find('div.cbs-og-error-message-box').remove();
        },
        errorTooltip:function (element, message) {
            var tooltip = element.parent().find('.error-tooltip');
            if (tooltip.length == 0) {
                tooltip = $('<div></div>').addClass('error-tooltip');
                var arrow = $('<div></div>').addClass('error-tooltip-arrow');
                var inner = $('<div></div>').addClass('error-tooltip-inner cbs-og box');
                tooltip.append(arrow).append(inner);
                element.after(tooltip);

                element.tooltip({
                    position:'center right',
                    events:{
                        def:",",
                        tooltip:",",
                        input:",",
                        widget:","
                    },
                    effect:'slide',
                    offset:[15, 0]
                });
            }

            tooltip.find('.error-tooltip-inner').html(message);
            element.data('tooltip').show();
        },
        clearTooltip:function (element) {
            var tooltip = element.data('tooltip');
            if (tooltip) {
                tooltip.hide();
            }
        },
        info:function (wrapper_id, message) {
            var wrapper = $('#' + wrapper_id);
            wrapper.find('.info').remove();
            wrapper.html('<div class="info">' + message + '</div>');
        },
        clear:function (el_id) {
            var trg = $('#' + el_id).find('div.form-message');
            trg.find('div.info').remove();
            trg.find('div.error').remove();
            trg.html('').hide();
        },
        clearAll:function (type) {
            if (type == 'error') {
                $('div.form-message .error').html('').hide();
            }
        }
    };

    this.invoke = function (callback, resp) {
        if (callback != null) {
            try {
                if (typeof(callback) == 'string') {
                    window[callback](resp);
                }
                if (typeof(callback) == 'function') {
                    callback(resp);
                }
            } catch (e) {
                this.log(e.message);
            }
        }
    };

    this.initCaptcha = function (type) {

        if (type == undefined) {
            typeurl = 'default';
        }

        try {
            Recaptcha.create(recaptcha_key, 'id-recaptcha', {
                theme:"white"
            });
        } catch (e) {
            console.log(e.message);
        }

    };

    this.view = {
        modal:{
            forgotPassword:function () {

            }
        },
        type_game:{
            login:function () {

            },
            register:function (type) {
                var base = '';
                if (type == 'undefined') {
                    type = "game";
                }
                $.ajax({
                    url:prvt.base_url + 'display/inline/registration/' + type,
                    type:'GET',
                    dataType:'json',
                    error:function () {
                    },
                    success:function (resp) {
                        try {
                            $('#' + prvt.dom_wrappers.login_reg).html(resp.html);
                            prvt.obj.invoke(prvt.obj.callback.onLoadRegisterView);
                            $.getScript('//www.google.com/recaptcha/api/js/recaptcha_ajax.js', function () {
                                prvt.obj.initCaptcha(type);
                            });
                        } catch (e) {
                            prvt.obj.log(e.message);
                        }
                    }
                });
            }
        },

        forgotPassword:function (type) {
            prvt.obj.message.clearAll('error');
            if (type == undefined) {
                type = 'default';
            }

            if (type == 'default') {
                $('#' + prvt.dom_wrappers.forgot_password + '.forgot-password').fadeIn();
            } else {
                $('#' + type + '.forgot-password').fadeIn();
            }

            $('.cbs-v2-account.forgot-password #id-forgot-password-one').show();
            $('.cbs-v2-account.forgot-password #id-forgot-password-two').hide();
        },

        userBar:function (type) {
            if (type == 'user') {
                $.ajax({
                    url:prvt.base_url + 'user_bar/',
                    type:'GET',
                    dataType:'json',
                    error:function () {
                    },
                    success:function (resp) {
                        try {
                            if (resp.success === true) {
                                $('#cbs-user-bar').html(resp.html);
                            }
                        } catch (e) {
                        }
                    }
                });
            }
        },

        socialMissingForm:function (type, html) {
            $('#' + prvt.dom_wrappers.login_reg).html(html);
            $('#id-btn-social-register').live('click', function () {
                prvt.obj.session.socialRegister(type);
            });
        }
    };

    this.validate = {
        registerForm:function () {
            var form = new CBS.Form();
            form.settings.id = prvt.forms.register;
            form.settings.fields = {
                email:{required:true, rule:'email'},
                password:{required:true, rule:'length', matcher:4},
                confirmPassword:{required:true, rule:'match_with', matcher:'password'},
                firstName:{required:true, rule:'alpha'},
                lastName:{required:true, rule:'alpha'},
                gender:{required:true},
                _agree:{required:true, rule:null},
                confirmEmail:{required:true, rule:'match_with', matcher:'email', optional: true},
                zip:{required:true, rule:'zip_country', matcher: 'country'},
                country:{required: true},
                state:{required: true}
            };

            form.EnableFormatters();
            return form.State();
        },
        editBasicInfoForm:function () {
            var form = new CBS.Form();
            form.settings.id = prvt.forms.editBasicInfo;
            form.settings.fields = {
                firstName:{required:true, rule:'alpha'},
                lastName:{required:true, rule:'alpha'},
                address:{required:true, rule:'alnum'},
                city:{required:true},
                zip:{required:true, rule:'zip_country', matcher: 'country'},
                state:{required:true, rule:'state'},
                country:{required:true},
                phone:{required:true, rule:'phone'},
                gender:{required:true}
            };

            if (prvt.obj.path == 'CBS') {
                form.settings.fields.password = {required:true, rule:'length', matcher:4};
            }

            return this.validateSettings(form);
        },
        changeEmailForm:function () {
            var form = new CBS.Form();
            form.settings.id = prvt.forms.changeEmail;
            form.settings.fields = {
                email:{required:true, rule:'email'},
                confirmEmail:{required:true, rule:'match_with', matcher:'email'},
                password:{required:true, rule:'length', matcher:4}
            };

            return this.validateSettings(form);
        },
        changePasswordForm:function () {
            var form = new CBS.Form();
            form.settings.id = prvt.forms.changePassword;
            form.settings.fields = {
                password:{required:true, rule:'length', matcher:4},
                newPassword:{required:true, rule:'length', matcher:4},
                confirmPassword:{required:true, rule:'match_with', matcher:'newPassword'}
            };

            return this.validateSettings(form);
        },
        resetPasswordForm:function () {
            var form = new CBS.Form();
            form.settings.id = prvt.forms.reset_password;
            form.settings.fields = {
                newPassword:{required:true, rule:'length', matcher:4},
                confirmPassword:{required:true, rule:'match_with', matcher:'newPassword'}
            };

            return this.validateSettings(form);
        },
        validateSettings:function (form) {
            // uncomment for pop-up error messages
            /*form.ShowError = function (field, msg) {
             prvt.obj.message.errorTooltip(field, msg);
             };
             form.HideError = function (field) {
             prvt.obj.message.clearTooltip(field);
             };*/
            form.ShowError = function (field, msg) {
                prvt.obj.message.errorInlineV2(field, msg);
            };
            form.HideError = function (field) {
                prvt.obj.message.clearErrorInlineV2(field);
            };

            form.EnableFormatters();
            return form.State();
        }
    };

    this.session = {

        logout:function () {
            var host = CBS.Host;
            $.ajax({
                url:host + '/account/logout/', type:'GET', dataType:'json',
                error:function () {
                    alert('Error occured, please try again later');
                },
                success:function (resp) {
                    if (resp.success === true) {
                        if (resp.isLoggedIn === false) {
                            //CBS.Account.View.Update.Bar('anon',resp.html);
                            if (prvt.obj.callback.onLogout != null) {
                                try {
                                    if (typeof(prvt.obj.callback.onLogout) == 'string') {
                                        window[prvt.obj.callback.onLogout](resp);
                                    }
                                    if (typeof(prvt.obj.callback.onLogout) == 'function') {
                                        prvt.obj.callback.onLogout(resp);
                                    }
                                } catch (e) {
                                }
                            } else {
                                if ((window.location.pathname + '/').substr(0, 6) != '/user/') {
                                    window.location.reload();
                                } else {
                                    window.location.href = '/';
                                }
                            }
                        }
                    }
                }
            });
        },

        login:function () {
            var setFocus = function () {
                return $('#j_username.rInput').focus();
            };
            prvt.obj.message.clear(prvt.forms.login);
            $.ajax({
                url:prvt.base_url + 'login/',
                type:'POST',
                data:$('#' + prvt.forms.login).serialize(),
                dataType:'json',
                error:function () {
                },
                success:function (resp) {
                    if (resp.success === true) {
                        prvt.obj.setUserId(resp.userId);
                        if (prvt.obj.callback.onLogin != null) {
                            prvt.obj.view.userBar('user');
                            prvt.obj.invoke(prvt.obj.callback.onLogin);
                        } else {
                            window.location.reload();
                        }
                    } else {
                        setFocus();
                        prvt.obj.message.error(prvt.forms.login, resp.messages);
                    }
                }
            });
        },
        loginToHttps:function () {
            var form = $('#' + prvt.forms.login);
            if ($('#cbsLoginIframe').length == 0) {
                var iframe = $('<iframe name="cbsLoginIframe" id="cbsLoginIframe"></iframe>').css('display', 'none');

                form.attr({
                    target:'cbsLoginIframe',
                    method:'post'
                }).parent().append(iframe);

                iframe.bind('load', function () {
                    setTimeout(function(){
                        if ($.cookie('CBS_COM')) {
                            if (prvt.obj.callback.onLogin != null) {
                                prvt.obj.view.userBar('user');
                                prvt.obj.invoke(prvt.obj.callback.onLogin);
                            } else {
                                window.location.reload();
                            }
                        } else {
                            prvt.obj.message.error(prvt.forms.login, 'Invalid email and/or password');
                        }
                    }, 1000)
                });
            }

            form.submit();
        },
        register:function () {
            var form = $('#' + prvt.forms.register);
            var validation = prvt.obj.validate.registerForm();
            if (!validation) {
                window.scrollTo(0, 0);
                return;
            }

            prvt.obj.invoke(prvt.obj.callback.onRegisterButtonWait);

            var param = {
                email:$.trim(form.find('input[name="email"]').val()),
                password:$.trim(form.find('input[name="password"]').val()),
                confirmPassword:$.trim(form.find('input[name="confirmPassword"]').val()),
                firstName:$.trim(form.find('input[name="firstName"]').val()),
                lastName:$.trim(form.find('input[name="lastName"]').val()),
                birthday:form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val(),
                gender:form.find('input[name="gender"]:checked').val(),
                recaptcha_challenge_field:Recaptcha.get_challenge(),
                recaptcha_response_field:Recaptcha.get_response(),
                mpid:4812
            };

            var optionalFields = ['confirmEmail', 'zip', 'country', 'state'];

            for (var i in optionalFields) {
                var fieldName = optionalFields[i], field = form.find(':input[name="' + fieldName + '"]');
                if (field.length > 0) {
                    param[fieldName] = field.val();
                }
            }

            $.ajax({
                url:prvt.base_url + 'do_register/', type:'POST', data:param, dataType:'json',
                error:function () {

                    prvt.obj.invoke(prvt.obj.callback.onRegistrationErrors);

                    prvt.obj.log('Error occured');
                },
                success:function (resp) {
                    var html = '';
                    if (resp.success === true) {
                        document.getElementById(prvt.forms.register).reset();
                        if (prvt.obj.callback.onRegister != null) {
                            prvt.obj.view.userBar('user');
                            prvt.obj.invoke(prvt.obj.callback.onRegister);
                        } else {
                            window.location.reload();
                        }
                    } else {
                        prvt.obj.invoke(prvt.obj.callback.onRegistrationErrors);
                        prvt.obj.initCaptcha();
                        if (resp.message == 'CAPTCHA_ERROR') {
                            prvt.obj.message.error('id-recaptcha', 'Please enter the text as it appears in the image', true)
                        } else if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.error(prvt.forms.register, html);
                        } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                            prvt.obj.message.error(prvt.forms.register, resp.message + '.');
                        } else {
                            if (resp.errorMessages) {

                                for (var x in resp.errorMessages) {
                                    html += resp.errorMessages[x] + '<br />';
                                }
                            }
                            prvt.obj.message.error(prvt.forms.register, html);
                            window.scrollTo(0, 0);
                        }
                    }
                }
            });
        },
        initChangeEmail:function () {
            var saveButton = new prvt.obj.ActiveButton(prvt.buttons.change_email_save, prvt.obj.session.saveChangeEmail);
            var cancelButton = new prvt.obj.ActiveButton(prvt.buttons.change_email_cancel, function () {
                prvt.obj.setContent('profile-email', 'view_email');
            });
        },
        saveChangeEmail:function (button) {
            var validation = prvt.obj.validate.changeEmailForm();
            if (!validation) {
                return;
            }

            button.wait();

            var form = $('#' + prvt.forms.changeEmail);
            var param = {
                newEmail:$.trim(form.find('input[name="email"]').val()),
                confirmEmail:$.trim(form.find('input[name="confirmEmail"]').val()),
                password:$.trim(form.find('input[name="password"]').val())
            };

            $.ajax({
                url:prvt.base_url + 'change_email/', type:'POST', data:param, dataType:'json',
                error:function () {
                    button.ready();
                    prvt.obj.log('Error occured');
                },
                success:function (resp) {
                    var html = '';
                    if (resp.success === true) {
                        prvt.obj.setContent('profile-email', 'view_email', function () {
                            prvt.obj.message.info('email-message-box', prvt.texts.change_email_success);
                        });
                    } else {
                        button.ready();
                        if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.errorV2(prvt.forms.changeEmail, html);
                        } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                            prvt.obj.message.errorV2(prvt.forms.changeEmail, resp.message + '.');
                        }
                    }
                }
            });
        },
        initChangePassword:function () {
            var saveButton = new prvt.obj.ActiveButton(prvt.buttons.change_password_save, prvt.obj.session.saveChangePassword);
            var cancelButton = new prvt.obj.ActiveButton(prvt.buttons.change_password_cancel, function () {
                prvt.obj.setContent('profile-password', 'view_password');
            });
        },
        saveChangePassword:function (button) {
            var validation = prvt.obj.validate.changePasswordForm();
            if (!validation) {
                return;
            }

            button.wait();

            var form = $('#' + prvt.forms.changePassword);
            var param = {
                newPassword:$.trim(form.find('input[name="newPassword"]').val()),
                confirmPassword:$.trim(form.find('input[name="confirmPassword"]').val()),
                currentPassword:$.trim(form.find('input[name="password"]').val())
            };

            $.ajax({
                url:prvt.base_url + 'change_password/', type:'POST', data:param, dataType:'json',
                error:function () {
                    button.ready();
                    prvt.obj.log('Error occured');
                },
                success:function (resp) {
                    var html = '';
                    if (resp.success === true) {
                        prvt.obj.setContent('profile-password', 'view_password', function () {
                            prvt.obj.message.info('password-message-box', prvt.texts.change_password_success);
                        });
                    } else {
                        button.ready();
                        if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.errorV2(prvt.forms.changePassword, html);
                        } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                            prvt.obj.message.errorV2(prvt.forms.changePassword, resp.message + '.');
                        }
                    }
                }
            });
        },
        initCountryStates: function(countryStates, currentState) {
            $('select#country').change(function () {
                var stateSelect = $('select#state').html('');
                var country = $(this).val();
                if (country in countryStates) {
                    var states = countryStates[country];
                    $.each(states, function (key, value) {
                        var option = $('<option></option>').attr({
                            value:key
                        }).html(value);
                        if (key == currentState) {
                            option.attr('selected', 'selected');
                        }
                        stateSelect.append(option);
                    });
                }
            }).change();
        },
        initBasicInfo:function (countryStates, currentState, path) {
            prvt.obj.path = path;
            this.initCountryStates(countryStates, currentState);

            var saveButton = new prvt.obj.ActiveButton(prvt.buttons.basic_info_save, function (button) {
                var validation = prvt.obj.validate.editBasicInfoForm();
                if (!validation) {
                    return;
                }

                if (path == 'CBS') {
                    prvt.obj.session.saveBasicInfo(button);
                } else {
                    prvt.obj.callback.onRegisterSocial = function () {
                        prvt.obj.session.saveBasicInfo(button);
                    };

                    if (path == 'FB') {
                        prvt.obj.session.facebook();
                    } else if (path == 'TW') {
                        prvt.obj.session.twitter();
                    }
                }
            });
        },
        saveBasicInfo:function (button) {
            button.wait();

            var form = $('#' + prvt.forms.editBasicInfo);
            var param = {
                firstName:$.trim(form.find('input[name="firstName"]').val()),
                lastName:$.trim(form.find('input[name="lastName"]').val()),
                address:$.trim(form.find('input[name="address"]').val()),
                city:$.trim(form.find('input[name="city"]').val()),
                zip:$.trim(form.find('input[name="zip"]').val()),
                state:$.trim(form.find('select[name="state"]').val()),
                country:$.trim(form.find('select[name="country"]').val()),
                phone:$.trim(form.find('input[name="phone"]').val()),
                gender:form.find('input[name="gender"]:checked').val(),
                birthday:form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val()
            };

            if (prvt.obj.path == 'CBS') {
                param.password = $.trim(form.find('input[name="password"]').val());
            }

            $.ajax({
                url:prvt.base_url + 'save_settings/', type:'POST', data:param, dataType:'json',
                error:function () {
                    button.ready();
                    prvt.obj.log('Error occured');
                },
                success:function (resp) {
                    var html = '';
                    if (resp.success === true) {
                        prvt.obj.setContent('profile-basic-info', 'view_basic_info', function () {
                            prvt.obj.message.info('basic-info-message-box', prvt.texts.basic_info_edit_success);
                        });
                    } else {
                        button.ready();
                        if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.errorV2(prvt.forms.editBasicInfo, html);
                        } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                            prvt.obj.message.errorV2(prvt.forms.editBasicInfo, resp.message + '.');
                        }
                    }
                }
            });
        },
        forgotPassword:function () {
            var f = new CBS.Form();
            f.settings.id = prvt.forms.forgot_password;
            f.settings.fields = {
                email:{required:true, rule:'email'}
            };
            if (!f.State()) {
                return;
            }

            $.ajax({
                url:prvt.base_url + 'forgot_password/', type:'POST', dataType:'json',
                data:$('#' + prvt.forms.forgot_password).serialize(),
                error:function () {
                    prvt.obj.message.error(prvt.forms.forgot_password, 'Error occured. Please try again later.');
                },
                success:function (resp) {
                    if (resp.success === true) {
                        $('.cbs-v2-account.forgot-password #id-forgot-password-one').hide();
                        $('.cbs-v2-account.forgot-password #id-forgot-password-two').fadeIn();
                        document.getElementById(prvt.forms.forgot_password).reset();
                    } else {
                        var html = '';
                        if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.error(prvt.forms.forgot_password, html);
                        }
                    }
                }
            });
        },
        resetPassword:function () {
            prvt.obj.message.clearErrorsV2(prvt.forms.reset_password);


            if (!prvt.obj.validate.resetPasswordForm()) {
                return;
            }

            var form = $('#' + prvt.forms.reset_password);

            $.ajax({
                url:prvt.base_url + 'reset_password/', type:'POST',
                data:{token:form.find('input[name="token"]').val(), password:form.find('input[name="newPassword"]').val(), confirmPassword:form.find('input[name="confirmPassword"]').val()},
                dataType:'json',
                error:function (e) {
                },
                success:function (resp) {
                    if (resp.success === true) {
                        prvt.obj.message.info('reset-password-message-box', 'Password successfully changed. Use your new password to login.');
                        $('#id-account-password-form').remove();
                        $('#reset-password-button').remove();
                        setTimeout(function () {
                            window.location.href = '/';
                        }, 2000);
                    } else {
                        prvt.obj.message.errorV2(prvt.forms.reset_password, resp.message);
                    }
                }
            });
        },
        socialRegister:function (type) {
            var f = new CBS.Form();
            f.settings.id = prvt.forms.social;
            f.settings.fields = {
                firstName:{required:true, rule:'alpha'},
                lastName:{required:true, rule:'alpha'},
                email:{required:true, rule:'email'},
                confirmEmail:{required:true, rule:'match_with', matcher:'email'},
                gender:{required:true},
                zip:{required:true, rule:'zip'}
            };
            if (!f.State()) {
                return;
            }

            var form = $('#' + prvt.forms.social);
            var end_point = 'fb_register/';

            var param = {
                email:form.find('input[name="email"]').val(),
                confirmEmail:form.find('input[name="confirmEmail"]').val(),
                firstName:form.find('input[name="firstName"]').val(),
                lastName:form.find('input[name="lastName"]').val(),
                birthday:form.find('select[name="month"]').val() + '/' + form.find('select[name="day"]').val() + '/' + form.find('select[name="year"]').val(),
                gender:form.find('input[name="gender"]:checked').val(),
                zip:$.trim(form.find('input[name="zip"]').val()),
                accessToken:form.find('input[name="accessToken"]').val(),
                mpid:4812
            };

            if (type == 'twitter') {
                param.secret = form.find('input[name="secret"]').val();
                end_point = 'twitter_register/';
            }

            $.ajax({
                url:prvt.base_url + end_point, type:'POST', data:param, dataType:'json',
                error:function () {
                    prvt.obj.message.error(prvt.forms.social, 'Error occured. Please try again later.');
                },
                success:function (resp) {
                    if (resp.success) {
                        if (prvt.obj.callback.onRegisterSocial != null) {
                            prvt.obj.invoke(prvt.obj.callback.onRegisterSocial);
                            prvt.obj.view.userBar('user');
                        } else {
                            window.location.href = "/user/";
                        }

                    } else {
                        var html = '';
                        if (resp.message == 'VALIDATION_FAILED') {
                            for (var x in resp.errors) {
                                html += x + ' ' + resp.errors[x] + "<br />";
                            }
                            prvt.obj.message.error(prvt.forms.social, html);

                        } else {
                            html = '';
                            if (resp.errorMessages) {
                                for (var x in resp.errorMessages) {
                                    html += resp.errorMessages[x] + '<br />';
                                }
                            } else if (resp.message.search(/We are sorry, but we are unable/i) >= 0) {
                                html += resp.message;
                            }
                            prvt.obj.message.error(prvt.forms.social, html);
                        }
                    }
                }
            });
        },

        socialWindow:function (url, title, width, height) {
            if (arguments.length == 2) {
                width = 500;
                height = 350;
            }

            var left = (screen.width / 2) - (width / 2);
            var top = (screen.height / 2) - (height / 2);
            window.open(prvt.base_url + url, title, "width=" + width + ",height=" + height + ",status=0,toolbar=0,scrollbars=1,top=" + top + ",left=" + left);
        },
        facebook:function (re_auth) {
            if (arguments.length == 0)
                prvt.obj.session.socialWindow("fb_login/display/inline/", "Account_FB_Login");
            else {
                if (re_auth)
                    prvt.obj.session.socialWindow("fb_relogin/", "Account_FB_ReLogin");
            }
        },
        twitter:function (in_page) {
            if (arguments.length == 0)
                prvt.obj.session.socialWindow("twitter_login/display/inline/", "Account_TW_Login", 500, 580);
            else {
                if (in_page)
                    prvt.obj.session.socialWindow("twitter_login/display/page/", "Account_TW_Login", 500, 580);
            }
        },
        facebookConnect:function () {
            prvt.obj.session.socialWindow("fb_connect", "Account_FB_Login");
        },
        twitterConnect:function () {
            prvt.obj.session.socialWindow("twitter_connect", "Account_TW_Login", 500, 580);
        },
        twitterRegisterForm:function (secret, accessToken) {
            if ($('#registration-wrapper').length > 0) {
                prvt.obj.setContent('registration-wrapper', 'signup/twitter/?secret=' + secret + '&accessToken=' + accessToken);
            } else {
                window.location.href = '/user/signup/twitter/?secret=' + secret + '&accessToken=' + accessToken + '&standalone=1&redirectUrl=' + encodeURIComponent(window.location.href);
            }
        },
        profilePhoto:function () {
            $(".profile-photo.error").hide();
            $('#id-upload-frame').attr('src', '');

            $('#id-profile-photo-field').bind('change', function () {
                var form = $('#id-form-profile-photo');
                var file_field = form.find('input[name="profile_picture"]');
                if (file_field.val() == '') {
                    return;
                }
                form.submit();

                var t = setInterval(function () {
                    var resp = $.parseJSON($('#id-upload-frame').contents().text());
                    if (resp != null && typeof resp.success == 'boolean') {
                        clearInterval(t);
                        if (resp.success) {
                            $('#og-profile-pic img').attr('src', resp.filepath);
                            $('#og-user-profile-bar-user img').attr('src', resp.filepath);
                            $(".profile-photo.error").hide();
                        } else {
                            $(".profile-photo.error").html(resp.message).fadeIn();
                        }
                        file_field.val('');
                    }
                }, 500);
            });
        },

        initRegistration:function (contest) {
            var callback = prvt.obj.callback;
            prvt.obj.initCaptcha();
            prvt.obj.session.initRegistrationCallbacks(contest);

            // TODO: refactor to use this.ActiveButton
            callback.onRegisterButtonWait = function () {
                prvt.obj.ajaxButtonWait($button);
            };
            callback.onRegistrationErrors = function () {
                prvt.obj.ajaxButtonReady($button);
            };
            var $button = $('#' + prvt.buttons.sign_up_button);
            $button.click(function () {
                if (!$button.hasClass('disabled')) {
                    prvt.obj.session.register();
                }
            });
        },
        initRegistrationCallbacks:function (contest) {
            var callback = prvt.obj.callback;
            callback.onRegister = callback.onRegisterSocial = function () {
                if (contest) {
                    doRedirect();
                } else {
                    prvt.obj.setContent('registration-wrapper', 'registration_success', function () {
                        $.getScript('/assets/js/cbs/v2/survey/cbs.v2.survey.js', function () {
                            prvt.obj.setContent('registration_survey', 'survey/modal', function () {
                                $(window).scrollTop(0);
                                window.location.hash = '#survey';
                            });
                        });
                    });
                }
            };

            callback.onRegisterSocialExists = doRedirect;

            function doRedirect() {
                window.location.href = prvt.obj.getRedirectUrl();
            }
        }
    };

    this.ajaxButtonWait = function ($button) {
        $button.addClass('disabled').after('<span class="registration-loading">' + prvt.texts.registration_loading + '</span>');
    };

    this.ajaxButtonReady = function ($button) {
        $button.removeClass('disabled').next('.registration-loading').remove();
    };

    this.ActiveButton = function ($button, click) {
        if (typeof $button != 'object') {
            $button = $('#' + $button);
        }
        var obj = this;
        var originalText = $button.html();

        $button.click(function () {
            if (!disabled()) {
                click(obj);
            }
        });

        this.wait = function () {
            $button.html(prvt.texts.registration_loading).addClass('disabled');
        };

        this.ready = function () {
            $button.html(originalText).removeClass('disabled');
        };

        this.click = function () {
            $button.click();
        };

        function disabled() {
            return $button.hasClass('disabled');
        }
    };

    this.setContent = function (target_id, include_content, success) {
        $.ajax({
            url:CBS.Host + '/user/' + include_content,
            type:'GET',
            dataType:'json',
            error:function () {
                alert('error!');
            },
            success:function (resp) {
                if (resp.success === true) {
                    $('#' + target_id).html(resp.html);
                    if (typeof(success) == 'function') {
                        success();
                    }
                }
            }
        });
    };

    function getRedirectUrlFromCookies() {
        var cookie = $.cookie('graph');
        if (cookie) {
            var cookieObj = $.parseJSON(cookie);
            if ('redirectUrl' in cookieObj) {
                return cookieObj.redirectUrl;
            }
        }

        return null;
    }

    this.getRedirectUrl = function () {
        var urlFromCookies = getRedirectUrlFromCookies();
        if (urlFromCookies) {
            return urlFromCookies;
        }

        return prvt.default_redirect_url;
    }
};
var CBSAccount = new CBS.V2.Account();
CBS.Account = CBSAccount;
CBS.Account.View = {};
CBS.Account.View.LoginInline = function (id, off_set, callback) {
    graph.tooltip.login(id, off_set, callback, true);
};