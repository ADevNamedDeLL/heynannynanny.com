CBS.declareNS('CBS.Form');

CBS.Form = function () {

    this.settings = {id:null, fields:{}, type:''};

    this.callback = {};
    this.errors = 0;
    this.errorMsg = '';
    var obj = this;
    

    this.ShowError = function (field, msg) {

        if (field.next('.err__').length > 0) {
            field.next('.err__').show().html(msg);
        } else {
            field.parent().find('.err__').show().html(msg);
        }
    };

    this.ShowErrorMobile = function ( msg) {
        this.errorMsg += msg;

    };

    this.ClearError = function () {
        $('.err__').html('');
    }

    this.HideError = function (field) {
        field.next('.err__').html('');
        field.parent().find('.err__').html('');
    }

    this.Reset = function () {
        try {
            document.getElementById(this.settings.id).reset();
        } catch (e) {
        }
    }

    this.EnableFormatters = function () {
        return;//TODO

        var i, fields = this.settings.fields;
        var obj = this;
        for (var i in fields) {
            var __field = $('#' + obj.settings.id).find('input[name="' + i + '"]');
            var cache = i;
            if (fields[i].rule == 'phone') {
                __field.bind('keyup', function () {
                    alert(cache)
                    __field.val(obj.Format.phone(__field.val()));
                });
            }
        }
    };

    this.Validate = function () {
        var i, fields = this.settings.fields;
        obj.errors = 0;
        for (var i in fields) {
            var __field = $('#' + obj.settings.id).find(':input[name="' + i + '"]');
            if (fields[i].optional === true && __field.length == 0) continue;
            if (fields[i].required === true) {
                if (this.Rules.required(i, __field)) {
                    if (fields[i].rule != null)
                        this.ValidateRule(i, __field, fields[i].rule, fields[i].matcher);

                }
            } else {
                if (__field.val() != '') {
                    this.ValidateRule(i, __field, fields[i].rule, fields[i].matcher);

                }
            }
        }
    };

    this.ValidateRule = function (key, field, rule, other_field) {
        try {
            if (typeof other_field != 'undefined') {
                this.Rules[rule](key, field, other_field);
            } else {
                this.Rules[rule](key, field);
            }
        } catch (e) {
            if (console) {
                console.warn(field.attr('name') + ': "' + rule + '" is not a valid validation rule');
            }
        }
    };

    this.State = function () {
        this.Validate();
        return ( this.errors > 0 ) ? false : true;
    };

    this.Submit = function () {
        if (this.State()) {
            document.getElementById(this.settings.id).submit();
        }
    }

    this.Rules = {

        required:function (key, field) {
            var fieldType = field.attr('type');
            if (fieldType == 'checkbox') {
                if (!field.is(':checked')) {
                    if (field.attr('title')) {
                        obj.ShowError(field, field.attr('title'));
                    } else {
                      if(obj.settings.type == 'mobile'){
                          obj.ShowErrorMobile(key.toNormalCase() +  ' required <br/>');
                      }else{
                        obj.ShowError(field, 'Required');
                      }
                    }
                    obj.errors += 1;
                    return false;
                } else {
                    obj.HideError(field);
                    return true;
                }
            } else if (fieldType == 'radio') {
                var empty = true;
                field.each(function () {
                    if ($(this).is(':checked')) {
                        empty = false;
                    }
                });

                if (empty) {
                    obj.errors += 1;
                    obj.ShowError(field.first(), key.toNormalCase() + ' required');

                    return false;
                } else {
                    obj.HideError(field.first());

                    return true;
                }
            }

            if ($.trim(field.val()) == '') {
              if(obj.settings.type == 'mobile'){
                  obj.ShowErrorMobile(key.toNormalCase() +  ' required <br/>');
              }else{
                  obj.ShowError(field, key.toNormalCase() + ' required');
              }
                obj.errors += 1;
                return false;
            } else {
                obj.HideError(field);
                return true;
            }
        },

        email:function (key, field) {
            obj.Rules.__run(field,
                /^[-a-z0-9~!$%^&*_=+}{\'?]+(\.[-a-z0-9~!$%^&*_=+}{\'?]+)*@([a-z0-9_][-a-z0-9_]*(\.[-a-z0-9_]+)*\.(aero|arpa|biz|com|coop|edu|gov|info|int|mil|museum|name|net|org|pro|travel|mobi|[a-z][a-z])|([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}))(:[0-9]{1,5})?$/i,
                key.toNormalCase() + ' address is invalid');
        },

        alpha:function (key, field) {
            obj.Rules.__run(field, /^[-A-Za-z' ]*$/, 'only alphabets allowed');
        },

        phone:function (key, field) {
            obj.Rules.__run(field,
                /^(?:\+?1[-. ]?)?(?:\(?([0-9]{3})\)?[-. ]?)?([0-9]{3})[-. ]?([0-9]{4})$/,
                'invalid phone number');
        },

        alnum:function (key, field) {
            obj.Rules.__run(field, /^[-A-Za-z0-9\-#.' ]*$/, 'invalid address');
        },

        address:function (key, field) {
            obj.alnum(field);
        },

        zip_country: function (key, field, matcher) {
            matcher = $('#' + obj.settings.id).find(':input[name="' + matcher + '"]');
            if (matcher.length > 0) {
                switch (matcher.val()) {
                    case 'CA':
                        return this.zip_ca(key, field);
                }
            }

            return this.zip(key, field);
        },

        zip:function (key, field) {
            obj.Rules.__run(field, /^\d{5}(-\d{4})?$/, 'invalid zipcode');
        },

        zip_ca:function (key, field) {
            obj.Rules.__run(field, /^([A-Z][0-9][A-Z])\s*([0-9][A-Z][0-9])$/i, 'invalid zipcode')
        },

        alnumsp:function (key, field) {
            obj.Rules.__run(field, /^[-A-Za-z0-9\-#.@(),_' ]*$/, 'invalid input');
        },

        state:function (key, field) {
            obj.Rules.__run(field,
                /^(AK|AL|AR|AZ|CA|CO|CT|DC|DE|FL|GA|HI|IA|ID|IL|IN|KS|KY|LA|MA|MD|ME|MI|MN|MO|MS|MT|NB|NC|ND|NE|NH|NJ|NM|NV|NY|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VA|VT|WA|WI|WV|WY|ON|QC|NS|NB|MB|BC|PE|SK|AB|NL)$/i,
                'invalid state');
        },

        number:function (key, field) {
            var val = $.trim(field.val());
            if ((parseFloat(val) == parseInt(val)) && !isNaN(val)) {
                obj.HideError(field);
                return true;
            } else {
                obj.ShowError(field, 'only numbers allowed');
                obj.errors += 1;
                return false;
            }
        },

        length:function (key, field, matcher) {
            if ($.trim(field.val()).length < matcher) {
                obj.ShowError(field, key.toNormalCase() + ' must be at least ' + matcher + ' characters long');
                obj.errors += 1;
                return false;
            } else {
                obj.HideError(field);
                return true;
            }
        },

        length_max:function (key, field, matcher) {
            if ($.trim(field.val()).length > matcher) {
                obj.ShowError(field, key.toNormalCase() + ' is over ' + matcher + ' characters long');
                obj.errors += 1;
                return false;
            } else {
                obj.HideError(field);
                return true;
            }
        },

        match_with:function (key, field, matcher) {
            matcher = $('#' + obj.settings.id).find(':input[name="' + matcher + '"]');
            if ($.trim(matcher.val()) != $.trim(field.val())) {
                obj.ShowError(field, 'Value does not match');
                obj.errors += 1;
                return false;
            } else {
                obj.HideError(field);
                return true;
            }
        },

        __run:function (field, pattern, msg) {
            if ($.trim(field.val()).search(pattern) == -1) {
                obj.ShowError(field, msg);
                obj.errors += 1;
                return false;
            } else {
                obj.HideError(field);
                return true;
            }
        }

    };

    this.Format = {

        phone:function (number) {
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
        }

    };
};
