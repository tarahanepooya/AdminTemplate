
//کد زير با تغییر هر چک باکس مقدار آنرا به آدرس مرورگر پاس می دهد
$(window).on('hashchange', function () {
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
                document.getElementById("searchProducttext").value = hash[1].split('+').join(' ');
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
    //به روزرسانی لیست تورها هنگامی که آدرس مرورگر تغییر میکند
    UpdateListOfProducts();
});
//ارسال اطلاعات چک باکس ها و دکمه فیلتر به آدرس بار
function SearchButton() {
    //خواندن چک باکس ها برای مقداردهی لینک شماره صفحه و ارسال به همراه شماره صفحه با آدرس مرورگر
    var values = $('input[type=checkbox]').filter(':checked').map(function () {
        return this.value;
    }).get().join("/");
    searchbox = document.getElementById("searchProducttext").value.toString().split(' ').join('+');
    pricemax = document.getElementById("price-max").value;
    pricemin = document.getElementById("price-min").value;
    var sortby = $('input[type=radio]').filter(':checked').map(function () {
        return this.value;
    }).get().join("/");
    window.location.hash = '!' + (sortby ? '/' + sortby : '') + (values ? '/' + values : '') + (pricemax != "" && pricemin != "" && pricemax - pricemin != 0 ? '/pMin-' + pricemin + '/pMax-' + pricemax : '') + (searchbox ? '/sb-' + searchbox : '');
}
/////////////////////////////////////////////////////////////////////////////////// END