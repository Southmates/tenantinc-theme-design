document.addEventListener("DOMContentLoaded", () => {
  /* Mobile nav */
  const mobileQuery = window.matchMedia("(max-width: 1279px)");
  const togglers = document.querySelectorAll(".mega-dropdown__toggler");

  /* Smooth slide toggle animation */
  function slideToggle(element, duration = 300) {
    if (element.classList.contains("is-animating")) return;

    const isOpen = element.classList.contains("is-open");

    element.classList.add("is-animating");

    if (isOpen) {
      // CLOSE
      element.style.height = element.scrollHeight + "px";

      requestAnimationFrame(() => {
        element.style.transition = `height ${duration}ms ease`;
        element.style.height = "0px";
      });

      setTimeout(() => {
        element.classList.remove("is-open", "is-animating");
        element.style.removeProperty("height");
        element.style.removeProperty("transition");
      }, duration);

    } else {
      // OPEN
      element.classList.add("is-open");
      element.style.height = "0px";

      requestAnimationFrame(() => {
        element.style.transition = `height ${duration}ms ease`;
        element.style.height = element.scrollHeight + "px";
      });

      setTimeout(() => {
        element.style.height = "auto";
        element.classList.remove("is-animating");
        element.style.removeProperty("transition");
      }, duration);
    }
  }

  /**
   * Setup mobile dropdowns
   */
  function setupMegaDropdowns() {
    const dropdowns = document.querySelectorAll(".mega-dropdown");

    dropdowns.forEach(dropdown => {
      dropdown.classList.remove("is-open");
      dropdown.style.removeProperty("height");
      dropdown.style.removeProperty("transition");
    });

    togglers.forEach(toggler => {
      toggler.onclick = null;

      if (mobileQuery.matches) {
        toggler.onclick = () => {
          const parentItem = toggler.closest(".navbar__item");
          const dropdown = parentItem?.querySelector(".mega-dropdown");

          if (dropdown?.classList.contains("mega-dropdown")) {
            slideToggle(dropdown);
          }
        };
      }
    });
  }

  setupMegaDropdowns();

  mobileQuery.addEventListener("change", setupMegaDropdowns);
  
  // Desktop dropdowns
  const desktopQuery = window.matchMedia("(min-width: 1280px)");
  const navItems = document.querySelectorAll(".navbar__item.has-mega");

  function setupDesktopHover() {
    navItems.forEach(item => {
      item.onmouseenter = null;
      item.onmouseleave = null;
      const menu = item.querySelector(".mega-dropdown");

      if (desktopQuery.matches) {
        let closeTimeout;

        item.onmouseenter = () => {
          clearTimeout(closeTimeout);
          item.classList.add("is-hovered");
          menu.classList.add("is-open");
        };

        item.onmouseleave = () => {
          closeTimeout = setTimeout(() => {
            item.classList.remove("is-hovered");
            menu.classList.add("is-closed");
            
          }, 300); // delay in ms
        };
      } else {
        item.classList.remove("is-hovered");
        menu.classList.add("is-closed");
      }
    });
  }

  setupDesktopHover();

  desktopQuery.addEventListener("change", setupDesktopHover);
  
});