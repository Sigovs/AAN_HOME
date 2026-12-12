jQuery(window).scroll(function () {
    var scroll = jQuery(window).scrollTop();
    if (scroll >= 30) {
        jQuery(".fixed-top").addClass("addbg");
    } else {
        jQuery(".fixed-top").removeClass("addbg");
    }
});

jQuery(document).on('scroll', function () {
    if (jQuery(document).scrollTop() > 1) {
        jQuery('header').addClass('shrink');
    } else {
        jQuery('header').removeClass('shrink');
    }
});


jQuery('.filters ul li').click(function () {
    jQuery('.filters ul li').removeClass('active');
    jQuery(this).addClass('active');

    var data = jQuery(this).attr('data-filter');
    $grid.isotope({
        filter: data
    })
});

var $grid = jQuery(".grid").isotope({
    itemSelector: ".all",
    percentPosition: true,
    masonry: {
        columnWidth: ".all"
    }
})