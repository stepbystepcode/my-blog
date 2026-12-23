const setScrollToMain = () => {
  window.scrollToMain = () => {
    const target = document.querySelector(".main-content-container");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };
};

const syncHomeBannerImage = () => {
  const img = document.querySelector(".home-banner-img");
  if (!img) {
    return;
  }

  const dark = document.documentElement.classList.contains("dark");
  const nextSrc = dark
    ? img.getAttribute("data-banner-dark")
    : img.getAttribute("data-banner-light");

  if (nextSrc && img.getAttribute("src") !== nextSrc) {
    img.setAttribute("src", nextSrc);
  }
};

export default function initHomeBanner({ signal } = {}) {
  setScrollToMain();
  syncHomeBannerImage();

  const themeObserver = new MutationObserver(syncHomeBannerImage);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  if (signal) {
    signal.addEventListener("abort", () => {
      themeObserver.disconnect();
    });
  }

  const qrToggleItems = document.querySelectorAll(".qr-toggle-item");
  if (!qrToggleItems.length) {
    return;
  }

  let activeItem = null;

  const closeOtherItems = (currentItem) => {
    qrToggleItems.forEach((item) => {
      if (item !== currentItem) {
        item.classList.remove("qr-active");
      }
    });
  };

  qrToggleItems.forEach((item) => {
    const trigger = item.querySelector(".qr-trigger");
    if (!trigger) {
      return;
    }

    const handleClick = (event) => {
      event.preventDefault();

      closeOtherItems(item);

      const isActive = item.classList.contains("qr-active");
      if (isActive) {
        item.classList.remove("qr-active");
        activeItem = null;
      } else {
        item.classList.add("qr-active");
        activeItem = item;
      }
    };

    const handleBlur = () => {
      setTimeout(() => {
        if (activeItem !== item) {
          item.classList.remove("qr-active");
        }
      }, 100);
    };

    if (signal) {
      trigger.addEventListener("click", handleClick, { signal });
      trigger.addEventListener("blur", handleBlur, { signal });
    } else {
      trigger.addEventListener("click", handleClick);
      trigger.addEventListener("blur", handleBlur);
    }
  });

  const handleDocClick = (event) => {
    const isQrElement = event.target.closest(".qr-toggle-item");
    if (!isQrElement && activeItem) {
      activeItem.classList.remove("qr-active");
      activeItem = null;
    }
  };

  if (signal) {
    document.addEventListener("click", handleDocClick, { signal });
  } else {
    document.addEventListener("click", handleDocClick);
  }
}
