document.addEventListener("DOMContentLoaded", () => {
  /* Mobile nav */
  const mobileQuery = window.matchMedia("(max-width: 1279px)");
  const megaDropdownTogglers = document.querySelectorAll(".mega-dropdown__toggler");
  const dropdownTogglers = document.querySelectorAll(".dropdown__toggler");

  /* Smooth slide toggle animation */
  function slideToggle(element, duration = 250) {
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
        element.classList.remove("is-closed", "is-animating");
        element.style.removeProperty("transition");
      }, duration);
    }
  }

  /**
   * Setup mobile mega dropdowns
   */
  function setupMegaDropdowns() {
    const megaDropdowns = document.querySelectorAll(".mega-dropdown");

    megaDropdowns.forEach(dropdown => {
      dropdown.classList.remove("is-open");
      dropdown.style.removeProperty("height");
      dropdown.style.removeProperty("transition");
    });

    megaDropdownTogglers.forEach(toggler => {
      toggler.onclick = null;

      if (mobileQuery.matches) {
        toggler.onclick = () => {
          const parentItem = toggler.closest(".navbar__item");
          const megaDropdown = parentItem?.querySelector(".mega-dropdown");

          if (megaDropdown?.classList.contains("mega-dropdown")) {
            slideToggle(megaDropdown);
          }
        };
      }
    });
  }

  setupMegaDropdowns();
  
  /**
   * Setup mobile dropdowns
   */
  function setupDropdowns() {
    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {
      dropdown.classList.remove("is-open");
      dropdown.style.removeProperty("height");
      dropdown.style.removeProperty("transition");
    });

    dropdownTogglers.forEach(toggler => {
      toggler.onclick = null;

      if (mobileQuery.matches) {
        toggler.onclick = () => {
          const parentItem = toggler.closest(".navbar__item");
          const dropdown = parentItem?.querySelector(".dropdown");

          if (dropdown?.classList.contains("dropdown")) {
            slideToggle(dropdown);
          }
        };
      }
    });
  }
  
  setupDropdowns();
  
  mobileQuery.addEventListener("change", setupMegaDropdowns);
  mobileQuery.addEventListener("change", setupDropdowns);
  

  // Desktop
  
  const desktopQuery = window.matchMedia("(min-width: 1280px)");
  
  // Deskop mega dropdowns
  const navMegaItems = document.querySelectorAll(".navbar__item.has-mega");

  function setupDesktopMegaHover() {
    navMegaItems.forEach(item => {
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
            menu.classList.remove("is-open");
          }, 10); // delay in ms
        };
      } else {
        item.classList.remove("is-hovered");
        menu.classList.add("is-closed");
        menu.classList.remove("is-open");
      }
    });
  }

  setupDesktopMegaHover();
  desktopQuery.addEventListener("change", setupDesktopMegaHover);
  
  // Desktop dropdowns
  
  const navDropdownItems = document.querySelectorAll(".navbar__item.has-dropdown");
  
  function setupDesktopDropdownHover() {
    navDropdownItems.forEach(item => {
      item.onmouseenter = null;
      item.onmouseleave = null;
      const menu = item.querySelector(".dropdown");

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
            menu.classList.remove("is-open");
          }, 10); // delay in ms
        };
      } else {
        item.classList.remove("is-hovered");
        menu.classList.add("is-closed");
        menu.classList.remove("is-open");
      }
    });
  }

  setupDesktopDropdownHover();
  desktopQuery.addEventListener("change", setupDesktopDropdownHover);
  
});