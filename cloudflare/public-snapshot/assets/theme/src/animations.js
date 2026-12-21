$(document).ready(function () {
  var __run = function () {
  $(".text-reveal").each(function () {
    const $el = $(this);
    const stagger = parseFloat($el.data("stagger")) || 0.04;
    const duration = parseFloat($el.data("duration")) || 0.6;
    const delay = parseFloat($el.data("delay")) || 0;
    const useScrollTrigger =
      $el.data("scroll") === true || $el.data("scroll") === "true";

    const split = new SplitType($el[0], {
      types: "words, chars",
      tagName: "span",
    });

    gsap.set(split.chars, { y: "20%", opacity: 0 });

    const animation = {
      y: 0,
      opacity: 1,
      duration: duration,
      ease: "power3.out",
      stagger: stagger,
      delay: delay,
    };

    if (useScrollTrigger) {
      animation.scrollTrigger = {
        trigger: $el,
        start: "top 85%",
        toggleActions: "play none none none",
        once: true,
      };
    }

    gsap.to(split.chars, animation);
  });

  /*   // IMAGE REVEAL
  gsap.fromTo(
    ".image-reveal-big",
    { scale: 1.4, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".image-reveal-big",
        start: "top 80%",
      },
    },
  ); */

  // Küçükten büyüğe (scale 0.8 → 1)
  $(".image-reveal-small").each(function () {
    const el = this;

    gsap.fromTo(
      el,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el, // kendi kendine trigger
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      },
    );
  });

  // CARD REVEAL
  const cards = $(".card-reveal");

  cards.each(function (index, el) {
    const $el = $(el);
    const direction = $el.data("direction") || "bottom";
    const delay = parseFloat($el.data("delay")) || 0;
    const duration = parseFloat($el.data("duration")) || 0.6;
    const stagger = parseFloat($el.data("stagger")) || 0.1;
    const useScrollTrigger =
      $el.data("scroll") === true || $el.data("scroll") === "true";
    const triggerSelector = $el.data("trigger");

    const isMobile = window.innerWidth <= 768;

    // Mobilde her zaman kendi tetikleyici olsun
    const triggerElement = isMobile
      ? el
      : triggerSelector
        ? $el.closest(triggerSelector)[0]
        : el;

    let fromVars = { opacity: 0 };
    if (direction === "left") fromVars.x = -100;
    else if (direction === "right") fromVars.x = 100;
    else if (direction === "top") fromVars.y = -100;
    else fromVars.y = 100;

    gsap.set(el, fromVars);

    const animation = {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      duration: duration,
      delay: delay + index * stagger,
      ease: "power3.out",
    };

    if (useScrollTrigger) {
      animation.scrollTrigger = {
        trigger: triggerElement,
        start: "top 90%",
        toggleActions: "play none none none",
        once: true,
      };
    }

    gsap.to(el, animation);
  });

  $(".text-scroll-stagger").each(function () {
    const $el = $(this);
    const stagger = parseFloat($el.data("stagger")) || 0.01;

    const split = new SplitType($el[0], {
      types: "chars",
      tagName: "span",
    });

    const chars = split.chars;

    gsap.set(chars, { opacity: 0.2, display: "inline" });

    chars.forEach((char, index) => {
      ScrollTrigger.create({
        trigger: char,
        scroller: document.body, // Eğer Lenis varsa burayı güncel tut!
        start: `top+=${index * stagger * 100} bottom-=100`,
        end: `top+=${index * stagger * 100 + 1} bottom`,
        onEnter: () => {
          gsap.to(char, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to(char, {
            opacity: 0.2,
            duration: 0.3,
            ease: "power2.out",
          });
        },
      });
    });
  });
  };
  if (window.requestIdleCallback) { requestIdleCallback(__run, { timeout: 1200 }); } else { setTimeout(__run, 1); }
});
