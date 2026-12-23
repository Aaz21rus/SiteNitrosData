$(document).on('click', '.navbar-nav a.nav-link, .form__link', function () {
    var elementClick = $(this).attr("href");
    $('html, body').animate({ scrollTop: $(elementClick).offset().top }, 1000);
    return false;
});

$(document).ready(function () {
//     setTimeout(function () {
//         $("#cookieConsent").fadeIn(200);
//     }, 4000);

//     $("#closeCookieConsent, .cookieConsentOK").click(function () {
//         $("#cookieConsent").fadeOut(200);
//     });


    $(window).scroll(function () {
      if ($(window).scrollTop() > 600 ) {
        $('.navbar-expand-lg').addClass('fixed')
      } else {
        $('.navbar-expand-lg').removeClass('fixed')
      }
    })
});
