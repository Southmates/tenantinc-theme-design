document.addEventListener("DOMContentLoaded", () => {

  const isDesktop = window.matchMedia("(min-width: 1280px)");

  const allDropdowns = document.querySelectorAll(".dropdown, .mega-dropdown");
  const navItemsWithMenu = document.querySelectorAll(".navbar__item.has-dropdown, .navbar__item.has-mega");
  const togglers = document.querySelectorAll(".dropdown__toggler, .mega-dropdown__toggler");

  function slideToggle(element) {
    if (element.classList.contains("is-animating")) return;

    const isOpen = element.classList.contains("is-open");
    element.classList.add("is-animating");

    if (isOpen) {
      // CLOSE
      element.style.height = element.scrollHeight + "px";
      requestAnimationFrame(() => {
        element.style.transition = `height 100ms ease`;
        element.style.height = "0px";
      });

      setTimeout(() => {
        element.classList.remove("is-open", "is-animating");
        element.style.removeProperty("height");
        element.style.removeProperty("transition");
      }, 10);
    } else {
      // OPEN
      element.classList.add("is-open");
      element.style.height = "0px";

      requestAnimationFrame(() => {
        element.style.transition = `height 250ms ease`;
        element.style.height = element.scrollHeight + "px";
      });

      setTimeout(() => {
        element.style.height = "auto";
        element.classList.remove("is-closed", "is-animating");
        element.style.removeProperty("transition");
      }, 250);
    }
  }

  // 3. Mobile Clicks
  togglers.forEach(toggler => {
    toggler.addEventListener("click", () => {
      // Ignore clicks on desktop
      if (isDesktop.matches) return; 

      const parentItem = toggler.closest(".navbar__item");
      const menu = parentItem?.querySelector(".dropdown, .mega-dropdown");
      
      if (menu) slideToggle(menu);
    });
  });

  // 4. Desktop Hovers
  navItemsWithMenu.forEach(item => {
    let closeTimeout;
    const menu = item.querySelector(".dropdown, .mega-dropdown");

    item.addEventListener("mouseenter", () => {
      // Ignore hovers on mobile
      if (!isDesktop.matches) return; 
      
      clearTimeout(closeTimeout);
      item.classList.add("is-hovered");
      menu.classList.add("is-open");
      menu.classList.remove("is-closed");
    });

    item.addEventListener("mouseleave", () => {
      if (!isDesktop.matches) return;
      
      closeTimeout = setTimeout(() => {
        item.classList.remove("is-hovered");
        menu.classList.remove("is-open");
        menu.classList.add("is-closed");
      }, 10);
    });
  });

  // 5. Cleanup
  function handleBreakpointChange() {
    allDropdowns.forEach(dropdown => {
      dropdown.classList.remove("is-open", "is-closed", "is-animating");
      dropdown.style.removeProperty("height");
      dropdown.style.removeProperty("transition");
    });

    navItemsWithMenu.forEach(item => {
      item.classList.remove("is-hovered");
    });
  }

  // Listen for resize
  isDesktop.addEventListener("change", handleBreakpointChange);
  
  // Initialize state on load
  handleBreakpointChange();
});