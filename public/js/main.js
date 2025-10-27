function is_mobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
$(window).on('load', function () {
  setTimeout(function () {
    $('.wrapper-loader').fadeOut(200);
  }, 300);
});
window.jQuery = jQuery;
window.jReady = ($) => {
  $('.hamburger').on('click', function () {
    $(this).toggleClass('is-active');
    $('.head-nav').fadeToggle(200);
    if (is_mobile()) {
      $('html').toggleClass('is-hidden');
    }
  });
  $('.close-menu_btn').on('click', function () {
    $('.hamburger').removeClass('is-active');
    $('.head-nav').fadeToggle(200);
    if (is_mobile()) {
      $('html').removeClass('is-hidden');
    }
  });
  $(window).resize(function () {
    if ($(window).width() > 1200) {
      $('.head-nav').removeAttr('style');
      $('.hamburger').removeClass('is-active');
      $('html').removeClass('is-hidden');
    }
  });
  if (is_mobile()) {
    $('.head-menu_item-mod').on('click', function (e) {
      $(this).toggleClass('is-active');
    });
    $('.head-adress_dropdown').on('click', function (e) {
      e.stopPropagation();
    });
  }
  $('.scroll-content').mCustomScrollbar({
    scrollInertia: 100,
  });
  // $('.switch-btn').click(function() {
  // 	$(this).toggleClass('switch-on');
  // });
  $('#file').change(function () {
    var filename = $(this).val().replace(/.*\\/, '');
    var fileSize = parseInt($(this).get(0).files[0].size / 1000);
    $('.input_file-field').addClass('is-active');
    $('.input_file-field .name').text(filename);
    $('.input_file-field .file-weight').text(fileSize + ' ' + 'кб');
  });
  $('.input_file-field .file-remove').on('click', function () {
    $(this).closest('.input_file-field').find('.name').text(' ');
    $(this).closest('.input_file-field').find('.file-weight').text(' ');
    $('.input_file-field').removeClass('is-active');
  });
  $('.js_glipf-view').on('click', function () {
    var type =
      $(this).closest('.wrapper_input-password').find('.form-control').attr('type') == 'text' ? 'password' : 'text';
    $(this).toggleClass('is-active');
    $(this).closest('.wrapper_input-password').find('.form-control').prop('type', type);
  });
  window.jQuery.datetimepicker.setLocale('ru');
  $('.date-input').datetimepicker({
    timepicker: false,
    format: 'd.m.Y',
  });
  if ($('#paymentsChart').length) {
    var speedCanvas = document.getElementById('paymentsChart');
    Chart.defaults.global.defaultFontFamily = 'Lato';
    Chart.defaults.global.defaultFontSize = 14;

    var speedData = {
      labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июнь', 'Июль', 'Авг', 'Сен', 'Окт', 'Ноябрь', 'Дек'],
      datasets: [
        {
          label: ' Сумма ₽',
          data: [1200, 1300, 1500, 1700, 2000, 2200, 3000, 1200, 1300, 1500, 1700, 2000],
          lineTension: 0,
          fill: false,
          borderColor: 'red',
          backgroundColor: 'transparent',
          borderDash: [0, 0],
          pointBorderColor: 'red',
          pointBackgroundColor: 'red',
          pointRadius: 3,
          pointHoverRadius: 6,
          pointHitRadius: 30,
          pointBorderWidth: 1,
          pointStyle: '#fff',
        },
      ],
    };

    var chartOptions = {
      legend: {
        display: false,
        position: 'top',
        labels: {
          boxWidth: 80,
          fontColor: 'black',
        },
      },
    };
    var lineChart = new Chart(speedCanvas, {
      type: 'line',
      data: speedData,
      options: chartOptions,
    });
  }
  function lazyLoad($content) {
    $content.find('img[data-src], source[data-src], audio[data-src], iframe[data-src]').each(function () {
      $(this).attr('src', $(this).data('src'));
      $(this).removeAttr('data-src');
      if ($(this).is('source')) {
        $(this).closest('video').get(0).load();
      }
    });
  }
  lazyLoad($('body'));
  $('.news-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
    ],
  });
  $('.special-offers_slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 6000,
        },
      },
    ],
  });
  $('.preview-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    arrows: false,
    dots: true,
  });
  window.jQuery(window).on('scroll load resize', function () {
    if ($(window).scrollTop() > $(window).height()) {
      $('.scroll-to-top').addClass('scroll-to-top-visible');
    } else {
      $('.scroll-to-top').removeClass('scroll-to-top-visible');
    }
  });
  $('.scroll-to-top').on('click', function () {
    $('html, body').animate(
      {
        scrollTop: 0,
      },
      800,
    );
    return false;
  });
  // $('input[type="tel"]').inputmask("+7 (999) 999 99 99", {
  // 	"clearIncomplete": true,
  // 	showMaskOnHover: false,
  // });
  // $('.mask-code').inputmask('9999');
};

// jQuery(document).ready(function() {
// 	window.jReady(window.jQuery)
// });
