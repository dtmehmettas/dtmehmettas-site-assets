$(document).ready(function () {
  $(window).scroll(function () {
    // Sayfanın ne kadar aşağı kaydırıldığını al
    var scroll = $(window).scrollTop();

    // Belirli bir eşik değerini geçtiyse (örneğin 50px)
    if (scroll > 50) {
      // Header'a class ekle
      $("header").addClass("scrolled");
    } else {
      // Eşik değerin altındaysa class'ı kaldır
      $("header").removeClass("scrolled");
    }
  });

  // contact widget

  let isOpen = false;
  const options = document.querySelectorAll(".contact-option");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");

  // GSAP timeline hazırlama
  const tl = gsap.timeline({ paused: true });

  // Widget animasyonları ayarlama
  tl.to("#contact-options", {
    duration: 0.3,
    visibility: "visible",
    ease: "power2.out",
  });

  // Her bir seçenek için farklı zamanlarda animasyon
  tl.to(
    options,
    {
      duration: 0.5,
      opacity: 1,
      x: 0,
      stagger: 0.1,
      ease: "back.out(1.7)",
    },
    "-=0.1"
  );

  // Ana buton animasyonu
  const toggleButton = $("#contact-toggle");

  // Butona tıklandığında
  toggleButton.on("click", function () {
    if (!isOpen) {
      // Açılış animasyonu
      tl.play();

      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    } else {
      // Kapanış animasyonu
      tl.reverse();
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
    isOpen = !isOpen;
  });

  // Sayfa yüklendiğinde iletişim widget'ını otomatik aç (reklam trafiği için
  // görünürlüğü artırır, kullanıcı küçük simgeyi fark etmek zorunda kalmaz)
  setTimeout(function () {
    if (!isOpen) {
      tl.play();
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
      isOpen = true;
    }
  }, 1200);

  // Sayfa herhangi bir yerine tıklandığında widget'ı kapat
  $(document).on("click", function (e) {
    if (
      !$(e.target).closest("#contact-options, #contact-toggle").length &&
      isOpen
    ) {
      tl.reverse();
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      isOpen = false;
    }
  });

  // Her seçenek üzerine gelindiğinde hover animasyonu
  options.forEach((option) => {
    option.addEventListener("mouseenter", () => {
      gsap.to(option, {
        scale: 1.05,
        duration: 0.3,
        ease: "power1.out",
      });
    });

    option.addEventListener("mouseleave", () => {
      gsap.to(option, {
        scale: 1,
        duration: 0.3,
        ease: "power1.out",
      });
    });
  });

  if (typeof GLightbox !== "undefined") {
    const homeLightbox = GLightbox({
      selector: ".home-lightbox",
    });
    const videoLightbox = GLightbox({
      selector: ".video-lightbox",
    });
    const photoLightbox = GLightbox({
      selector: ".photo-lightbox",
    });
  }

  $(".menu-toggle").click(function () {
    $("#drawer").toggleClass("open");
    $("#overlay").toggleClass("active");
    $("body").toggleClass("overflow-hidden");
  });

  // Overlay'e tıklayınca hem menü kapansın hem de buton animasyonu sıfırlansın
  $("#overlay").click(function () {
    $("#drawer").removeClass("open");
    $("#overlay").removeClass("active");
    $("body").removeClass("overflow-hidden");

    // Butonun aria-pressed değerini false yaparak animasyonu sıfırla
    $(".menu-toggle").attr("aria-pressed", "false");
  });

  $(".dropdown-toggle").click(function (e) {
    e.stopPropagation();

    $(this).next(".dropdown-menu").slideToggle(200);

    $(".dropdown-menu").not($(this).next(".dropdown-menu")).slideUp(200);
  });

  $(document).click(function () {
    $(".dropdown-menu").slideUp(200);
  });

  $(".dropdown-menu li").click(function () {
    $(this).closest(".dropdown-menu").slideUp(200);
  });

  const $track = $(".marquee-track");
  const $text = $(".marquee-text");
  const textWidth = $text.first().outerWidth(true); // padding + margin dahil
  let posX = 0;
  const speed = 1; // px/frame

  function animate() {
    posX -= speed;
    if (posX <= -textWidth) {
      posX = 0; // döngü: başa sar
    }
    $track.css("transform", `translateX(${posX}px)`);
    requestAnimationFrame(animate);
  }

  animate();

  // Accordion fonksiyonu
  $(".faq-question").click(function () {
    // Tıklanan öğenin parent div'i
    var item = $(this).parent();

    // Diğer tüm öğelerden active class'ı kaldır ve kapalı simgesini göster
    $(".faq-item").not(item).removeClass("active");
    $(".faq-item").not(item).find(".toggle-icon").removeClass("rotate-icon");

    // Diğer tüm cevapları gizle
    $(".faq-answer").not($(this).next()).slideUp(300);

    // Tıklanan sorunun cevabını göster/gizle
    $(this).next(".faq-answer").slideToggle(300);

    // Active class toggle
    item.toggleClass("active");

    // + simgesini döndür (45 derece dönünce X gibi görünür)
    $(this).find(".toggle-icon").toggleClass("rotate-icon");
  });
});
