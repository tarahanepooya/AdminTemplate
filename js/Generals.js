function commaSeparateNumber(val) {
    while (/(\d+)(\d{3})/.test(val.toString())) {
        val = val.toString().replace(/(\d+)(\d{3})/, '$1' + ',' + '$2');
    }
    return val;
}
function addCommas(a) {
    a = a.replace(/,/g, '');
    a = "" + a;
    i = a.length;
    b = "";
    while (i >= 3) {
        i -= 3;
        b = a.substr(i, 3) + ',' + b;
    }
    b = a.substr(0, i) + ',' + b;
    if (b.substr(0, 1) == ',')
        b = b.substr(1);
    if (b.substr(b.length - 1, 1) == ',')
        b = b.substr(0, b.length - 1);
    return b;
}
function SelectAllCheckboxes(spanChk) {
    var xState = spanChk.checked;
    //alert(xState);
    var theBox = spanChk;
    var j = 1;
    var k = 1;
    elm = theBox.form.elements;
    for (i = 0; i < elm.length; i++) {
        k = j;
        if (elm[i].type == "checkbox") {
            j = j + 1;
            if (elm[i].checked != xState) {
                elm[i].click();
             }
        }
    }
}
function isNumeric(keyCode) {
    var r = ((keyCode >= 48 && keyCode <= 57) || keyCode == 8)
    if (!r) {
        alert("Invalid number");
    }
    return r;
}
function ValidateRange() {
    var value = parseInt(document.getElementById("<%=txtNumeric.ClientID%>").value);
    if (value < 1 || value > 100) {
        alert("لطفا عدد را بین 1 تا 100 وارد نمایید");
        return false;
    }
    return true;
}
function validateLimit(obj, divID, maxchar) {

    objDiv = get_object(divID);

    if (this.id) obj = this;

    var remaningChar = maxchar - trimEnter(obj.value).length;

    if (objDiv.id) {
        objDiv.innerHTML = remaningChar + " characters left";
    }
    if (remaningChar <= 0) {
        obj.value = obj.value.substring(maxchar, 0);
        if (objDiv.id) {
            objDiv.innerHTML = "0 characters left";
        }
        return false;
    }
    else
    { return true; }
}
function get_object(id) {
    var object = null;
    if (document.layers) {
        object = document.layers[id];
    } else if (document.all) {
        object = document.all[id];
    } else if (document.getElementById) {
        object = document.getElementById(id);
    }
    return object;
}

function trimEnter(dataStr) {
    return dataStr.replace(/(\r\n|\r|\n)/g, "");
}
//Check Character
function checkChar(e, type, AllowSpace) {
    var keycode;
    if (window.event) keycode = window.event.keyCode;
    else if (e) keycode = e.which;
    if (keycode == 0 || keycode == 8 || keycode == 9 || keycode == 13 || (AllowSpace != undefined && keycode == 32))
        return true;
    switch (type) {
        case 1: if (keycode < 48 || keycode > 57) return false;  // Only Number 
            break;
        case 2: if (keycode < 1570 || keycode > 1740) return false;  // Only Persian
            break;
        case 3: if (keycode < 65 || (keycode > 90 && keycode < 97) || keycode > 122) return false; // Only English
            break;
        case 4: if (keycode < 48 || (keycode < 65 && keycode > 57) || (keycode > 90 && keycode < 97) || keycode > 122) return false; // Only English+Number
            break;
    }
    return true;
}
var newwindow;
function PopupPage(url, height, width) {
    newwindow = window.open(url, 'name', 'height=' + height + ',width=' + width + ',left=500,top=200');
    if (window.focus) { newwindow.focus() }
}
function printdiv(divID) {
    var headstr = "<html><head></head><body>";
    var footstr = "</body>";
    var newstr = document.all.item(divID).innerHTML;
    var oldstr = document.body.innerHTML;
    document.body.innerHTML = headstr + newstr + footstr;
    window.print();
    document.body.innerHTML = oldstr;
    return false;
}
//Check ChekBox For Hide Or Show
function OPTenableORdisable(sender, div) {
    document.getElementById(div).disabled = sender.checked ? 'true' : 'true';
}
function OPTshowORhide(sender, div) {
    document.getElementById(div).style.display = sender.checked ? 'block' : 'none';
}
function OPTshowANDhide(sender, div1, div2) {
    document.getElementById(div1).style.display = sender.checked ? 'block' : 'none';
    document.getElementById(div2).style.display = sender.checked ? 'none' : 'block';
}
function OPThide(sender, div1) {
    document.getElementById(div1).style.display = 'none';
}

//Lock When PostBack
function skm_LockScreen(str) {
    var lock = document.getElementById('skm_LockPane');
    if (lock)
        lock.className = 'LockOn';

    lock.innerHTML = str;
}

function searchurl() {
    if (searchtext.value != "")
        window.open("/search/" + searchtext.value, "_blank")
    else
        return;
}