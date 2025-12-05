//اضافه کردن ، به مقادیر عددی
function commaSeparateNumber(val) {
    while (/(\d+)(\d{3})/.test(val.toString())) {
        val = val.toString().replace(/(\d+)(\d{3})/, '$1' + ',' + '$2');
    }
    return val;
}
//تبدیل تاریخ به تاریخ شمارنده معکوس
function getDateForCounter(d) {
    var dt = new Date(d);
    var stdt = dt.getMonth() + 1 + " " + dt.getDate() + " " + dt.getFullYear() + " " + dt.getHours().toString().padStart(2, '0') + ":" + dt.getMinutes().toString().padStart(2, '0') + ":" + dt.getSeconds().toString().padStart(2, '0');
    return stdt;
}
//تبدیل عدد به نمایش یا عدم نمایش
function CheckVisible(val) {
    if (val == 0)
        return 'none';
    else if (val == 1)
        return 'block';
}
//خط کشیدن روی اعداد تخفیف
function FontStrikeout(val) {
    if (val == 0)
        return 'none';
    else if (val == 1)
        return 'line-through';
}
function ClearURLHash() {
    window.location.hash = '';
}
//حذف کاراکترهای اضافه از عنوان و ساخت عنوان SEO
function URLGenerator(val) {
    if (val != "") {
        return val.toString().split(' ').join('-').split('/').join('-');
    }
}
// دکمه جستجوی پیشرفته در حالت موبایل
function toggle_visibility(id) {
    var e = document.getElementById(id);
    if (e.classList.contains("hidden-xs")) {
        e.classList.remove("hidden-xs");
        e.classList.remove("hidden-sm");
    }
    else {
        e.classList.add("hidden-xs");
        e.classList.add("hidden-sm");
    }
}
var PageSize = 12;
//کد زیر برای آپدیت دو تک دایو صفحه بندی و تگ اصلی لیست محصولات می باشد.
function UpdateListOfProducts() {
    var source = { UrlHash: decodeURI(document.URL.split('#!')[1]), CatID: document.getElementById("lblCatID").value };
    var DivProducts = $("#DivProducts");
    //var DivProductsPagerTop = $("#DivProductsPagerTop");
    var DivProductsPagerBottom = $("#DivProductsPagerBottom");
    //شروع صفحه بندی
    $('#progress').show(); //نشان دادن پروگرس بار از شروع لود اطلاعات
    $.ajax({
        type: "POST",
        url: "/products/getproductscount",
        async: true,
        data: source,
        success: function (result) {
            document.getElementById("lblCountProducts").innerHTML = commaSeparateNumber(result) + ' کالا ';
            //DivProductsPagerTop.html('');
            DivProductsPagerBottom.html('');
            if (result > PageSize) { // اگر تعداد نتیجه بیشتر از حجم صفحه بود 
                for (i = 1; i <= result / PageSize + 1; i++) {
                    var query = decodeURI(document.URL.split('#!')[1]);
                    if (query != "undefined") {//اگر آدرس مرورگر از قبل مقدار هش داشت
                        //خواندن چک باکس ها برای مقداردهی لینک شماره صفحه و ارسال به همراه شماره صفحه با آدرس مرورگر                        
                        var values = $("input[type=checkbox]").filter(':checked').map(function () {
                            return this.value;
                        }).get().join("/");
                        var sort = $("input[type=radio]").filter(':checked').map(function () {
                            return this.value;
                        }).get().join("/");
                        searchbox = document.getElementById("searchProducttext").value.toString().split('+').join(' ');
                        pricemax = document.getElementById("price-max").value;
                        pricemin = document.getElementById("price-min").value;
                        var row = '<li><a class="pager-item" name="pn-' + i + '" id="pn-' + i + '" href="' + window.location.pathname + '#!/pn-' + i + (values ? '/' + values : '') + (pricemax != "" && pricemin != "" && pricemax - pricemin != 0 ? '/pMin-' + pricemin + '/pMax-' + pricemax : '') + (searchbox ? '/sb-' + searchbox : '') + (sort ? '/' + sort : '') + '">' + i + '</a></li>';
                    }
                    else
                        var row = '<li><a class="pager-item" name="pn-' + i + '" id="pn-' + i + '" href="' + window.location.pathname + '#!/pn-' + i + '">' + i + '</a></li>';
                    //$(row, { text: row })
                    //    .appendTo($('#DivProductsPagerTop'));
                    $(row, { text: row })
                        .appendTo($('#DivProductsPagerBottom'));
                }
            }
            else {
                for (i = 1; i <= result / PageSize; i++) {
                    var query = decodeURI(document.URL.split('#!')[1]);
                    if (query != "undefined") {//اگر آدرس مرورگر از قبل مقدار هش نداشت
                        //خواندن چک باکس ها برای مقداردهی لینک شماره صفحه و ارسال به همراه شماره صفحه با آدرس مرورگر
                        var values = $("input[type=checkbox]").filter(':checked').map(function () {
                            return this.value;
                        }).get().join("/");
                        sort = document.getElementById("sr").value;
                        var row = '<li><a class="pager-item" name="pn-' + i + '" id="pn-' + i + '" href="' + window.location.pathname + '#!/' + values + '/pn-' + i + '">' + i + '</a></li>';
                    }
                    else
                        var row = '<li><a class="pager-item" name="pn-' + i + '" id="pn-' + i + '" href="' + window.location.pathname + '#!/pn-' + i + '">' + i + '</a></li>';
                    //$(row, { text: row })
                    //    .appendTo($('#DivProductsPagerTop'));
                    $(row, { text: row })
                        .appendTo($('#DivProductsPagerBottom'));
                };
            }
            PagerLiSelect(result);
        },
        error: function (jqXHR, exception) {
            alert(jqXhr);
        }
    });
    //پایان صفحه بندی
    //شروع پر کردن لیست محصولات
    $.ajax({
        type: "POST",
        url: "/products/getproducts",
        async: true,
        data: source,
        success: function (result) {
            DivProducts.html('');
            $.each(result, function (key, val) {
                var _colors = "";
                for (i = 0; i < val.colors.length; i++) {
                    _colors = _colors + '<span style="display: flex;margin-top: 5px;background-color: #' + val.colors[i] + ';border: 1px solid #000;width: 8px;height: 8px;border-radius: 50%;"></span>';
                };
                var row2 =
                    '<li class="col-xl-3 col-lg-4 col-md-6 col-12 no-padding">' +
                    '<div class="label-check">' +
                    '<ul class="gallery-options-products">' +
                    '<li><button onclick="addproductToFavorite(' + val.id + ', ' + source.CatID + ')" class="add-favorites"><i class="fa fa-heart"></i></button><span class="tooltip-option">علاقه</span></li>' +
                    '<li><button onclick="addproductToCompare(' + val.id + ', ' + source.CatID + ')" class="add-favorites"><i class="fa fa-adjust"></i></button><span class="tooltip-option">مقایسه</span></li>' +
                    '</ul>' +
                    '</div>' +
                    '<div class="label-check-colors">' + _colors + '</div>' +
                    '<div class="product-box">' +
                    '<div class="product-discount-details product-discount-details-item-grid" style="display:' + CheckVisible(val.price.price != -1 && val.price.off != 0) + '">' +
                    '<input id="ProductDateExecute_' + val.id + '" value="' + val.offDateTa + '" type="hidden" />' +
                    '<span id="ProductDateExecuteCountDown_' + val.id + '"></span>' +
                    '<script>' +
                    'var x = setInterval(function () {' +
                    'var now = new Date().getTime();' +
                    'var distance = new Date(document.getElementById("ProductDateExecute_' + val.id + '").value).getTime()-now;' +
                    'var days = Math.floor(distance / (1000 * 60 * 60 * 24));' +
                    'var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));' +
                    //'var hours = Math.floor(distance / (1000 * 60 * 60));' +
                    'var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));' +
                    'var seconds = Math.floor((distance % (1000 * 60)) / 1000);' +
                    'document.getElementById("ProductDateExecuteCountDown_' + val.id + '").innerHTML = days + " : " + hours + " : " + minutes + " : " + seconds;' +
                    '}, 1000);' +
                    '</script>' +
                    '</div>' +
                    '<a class="product-box-img" href="/product/' + val.id + '/' + URLGenerator(val.titleURL) + '">' +
                    '<img src="/Uploads/Shop/Product/' + val.pic + '" alt="' + val.title + '">' +
                    '</a>' +
                    '<div class="product-box-content">' +
                    '<div class="product-box-content-row">' +
                    '<div class="product-box-title">' +
                    '<a href="/product/' + val.id + '/' + URLGenerator(val.titleURL) + '">' +
                    val.title +
                    '</a>' +
                    '</div>' +
                    '</div>' +
                    '<div class="product-box-row product-box-row-price">' +
                    '<div class="price">' +
                    '<div class="price-value">' +
                    '<div class="price-value-wrapper">' +
                    '<del style="display:' + CheckVisible(val.price.price != -1 && val.price.off == 1 && val.price.saleForm == 0) + '"><span>' + commaSeparateNumber(val.price.price) + '<span class="price-currency">تومان</span></span></del>' +
                    '<ins style="display:' + CheckVisible(val.price.price != -1 && val.price.off == 1 && val.price.saleForm == 0) + '"><span>' + commaSeparateNumber(val.price.offPrice) + '<span class="price-currency">تومان</span></span></ins>' +
                    '<ins style="display:' + CheckVisible(val.price.price != -1 && val.price.off == 0 && val.price.saleForm == 0) + '"><span>' + commaSeparateNumber(val.price.price) + '<span class="price-currency">تومان</span></span></ins>' +
                    '<ins style="display:' + CheckVisible(val.price.price != -1 && val.price.price != 0 && val.price.saleForm == 1) + '"><span>' + commaSeparateNumber(val.price.price) + '<span class="price-currency">تومان</span></span></ins>' +
                    '<ins style="display:' + CheckVisible((val.price.price === -1 || val.price.price === 0) && val.price.saleForm == 1) + '"><span class="price-currency">' + val.price.text + '</span></ins>' +
                    '<ins style="display:' + CheckVisible((val.price.price === -1 || val.price.price === 0) && val.price.saleForm != 1) + '"><span class="price-currency">' + val.price.text + '</span></ins>' +
                    '</div>' +
                    '</div>' +
                    '</div>' +
                    '<div>' +
                    '<div>' +
                    '<div>' +
                    '</li>';
                $(row2, { text: row2 })  // Append the name.
                    .appendTo($('#DivProducts'));
            });
            $('#progress').hide(); //hide progress bar
            if (result.length > 0)
                $('body, html').animate({ scrollTop: $('#DivProducts').offset().top - 200 }, 'slow');//حرکت به بالای صفحه هنگام لود آژاکس
            //rebind countdown method

        },
        error: function (jqXHR, exception) {
            alert(jqXhr);
        }
    });
    //پایان پر کردن لیست 
};
//تابع انتخاب صفحه بندی در صورت داشتن صفحه بندی در آدرس مرورگر
function PagerLiSelect(CountProduct) {
    //خواندن مقادیر صفحه انتخاب شده از آدرس مرورگر
    var vars = [], hash;
    var query = decodeURI(document.URL.split('#!')[1]);
    if (query != undefined && query.length > 0) {
        query = query.split('/');
        if (query != "undefined") {
            for (var i = 1; i < 2; i++) {
                hash = query[i].split('-');
                if (hash[0] === 'pn') {
                    var myList = document.getElementsByName('pn-' + hash[1]);
                    document.getElementById("DivProductsPagerBottomText").innerHTML = 'نمایش رکوردهای ' + (hash[1] == 1 ? hash[1] : (hash[1] - 1) * PageSize) + ' تا ' + hash[1] * PageSize + ' از ' + CountProduct + ' محصول ';
                    for (j = 0; j < myList.length; j++) {
                        myList[j].className = "pager-item is-active";
                    }
                }
                else {
                    var myList = document.getElementsByName('pn-1');
                    document.getElementById("DivProductsPagerBottomText").innerHTML = 'نمایش رکوردهای ' + 1 + ' تا ' + PageSize + ' از ' + CountProduct + ' محصول ';
                    for (k = 0; k < myList.length; k++) {
                        myList[k].className = "pager-item is-active";
                    }
                }
            }
        }
        else {
            var myList = document.getElementsByName('pn-1');
            document.getElementById("DivProductsPagerBottomText").innerHTML = 'نمایش رکوردهای ' + 1 + ' تا ' + PageSize + ' از ' + CountProduct + ' محصول ';
            for (k = 0; k < myList.length; k++) {
                myList[k].className = "pager-item is-active";
            }
        }
    }
    else {
        var myList = document.getElementsByName('pn-1');
        for (m = 0; m < myList.length; m++) {
            myList[m].className = "pager-item is-active";
        }
    };
}
// هنگامی که صفحه لود می شود 
window.onload = function () {
    //ریست کردن چک باکس ها
    UncheckAll();
    //خواندن مقادیر آدرس مرورگر
    var vars = [], hash;
    var query = decodeURI(document.URL.split('#!')[1]);
    if (query != undefined) {
        query = query.split('/');
        for (var i = 1; i < query.length; i++) {
            hash = query[i].split('-');
            vars.push(hash[1]);
            // تیک زدن چک باکس هایی که از مرورگر انتخاب شده اند
            populateCheckBox();
            //متن و قیمت جستجو را در باکس جستحو قرار دادن
            if (hash[0] == 'sb')
                document.getElementById("searchProducttext").value = hash[1].toString().split('+').join(' ');
            if (hash[0] == 'pMin')
                document.getElementById("price-min").value = hash[1];
            if (hash[0] == 'pMax')
                document.getElementById("price-max").value = hash[1];
            if (hash[0] == 'sr')
                document.getElementById("sr-" + hash[1]).classList.add("active");
        }
    };
    ///////////////// ریست کردن همه تیک ها
    function UncheckAll() {
        var w = document.getElementsByTagName('input');
        for (var i = 0; i < w.length; i++) {
            if (w[i].type == 'checkbox') {
                w[i].checked = false;
            }
        }
    }
    ///////////////// تیک زدن چک باکس ها هنگام لود صفحه
    function populateCheckBox() {
        $("input[type=checkbox]").each(function () {
            $('input[value="' + hash[0] + "-" + hash[1] + '"]').prop('checked', true);
        });
    };
    // به روزرسانی لیست در لود صفحه
    UpdateListOfProducts();
};