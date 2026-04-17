(function () {

  var emailGlobalUnsub = document.querySelector('input[name="globalunsub"]');
  

  // Functions

  // Function for executing code on document ready
  function domReady(callback) {
    if (['interactive', 'complete'].indexOf(document.readyState) >= 0) {
      callback();
    } else {
      document.addEventListener('DOMContentLoaded', callback);
    }
  }

  // Function to disable the other checkbox inputs on the email subscription system page template
  function toggleDisabled() {
    var emailSubItem = document.querySelectorAll('#email-prefs-form .item');

    emailSubItem.forEach(function (item) {
      var emailSubItemInput = item.querySelector('input');

      if (emailGlobalUnsub.checked) {
        item.classList.add('disabled');
        emailSubItemInput.setAttribute('disabled', 'disabled');
        emailSubItemInput.checked = false;
      } else {
        item.classList.remove('disabled');
        emailSubItemInput.removeAttribute('disabled');
      }
    });
  }

  // Execute JavaScript on document ready
  domReady(function () {
    if (!document.body) {
      return;
    } else {

      // Function dependent on email unsubscribe from all input
      if (emailGlobalUnsub) {
        emailGlobalUnsub.addEventListener('change', toggleDisabled);
      }
      
      // Search
      const hideBtn = document.querySelectorAll('.hideBtn');
      const showBtn = document.querySelectorAll('.showBtn');
      
      if( hideBtn ) {
        hideBtn.forEach(btn => {
          btn.addEventListener('click', hideSearch);
        });
      }
      
      if( showBtn ) {
        showBtn.forEach(btn => {
          btn.addEventListener('click', showSearch);
        });
      }

      function showSearch(e) {
        const element = e.currentTarget.nextElementSibling;
        if(element) {
          element.style.display = "block";
          setTimeout(function() { 
            element.style.opacity = 1;
          }, 100);
        }
      }

      function hideSearch(e) {
         const element = e.currentTarget.closest('.elements-overlay-search');
         element.style.opacity = 0;
         setTimeout(function() { 
           element.style.display = "none"; 
         }, 200);
      }

      
      // Mobile nav

      const navlinks = document.querySelectorAll(".nav-link")
      const navToggler = document.querySelector("#nav-toggler");
      const navWrapper = document.querySelector("#nav-wrapper");
      const mobileQuery = window.matchMedia("(max-width: 1279px");

      /* Slide toggle */
      function slideToggle(element, duration = 300) {
        if (element.classList.contains("is-animating")) return;

        const isOpen = element.classList.contains("is-open");

        element.classList.add("is-animating");

        if (isOpen) {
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
       * Setup mobile nav
       */
      function setupMobileNav() {
        navToggler.onclick = null;

        if (mobileQuery.matches) {
          navWrapper.classList.remove("is-open");
          navWrapper.style.height = "0px";

          navToggler.onclick = () => {
            navToggler.classList.toggle("is-active");
            slideToggle(navWrapper);
          };

        } else {
          navWrapper.classList.remove("is-open");
          navWrapper.style.removeProperty("height");
          navWrapper.style.removeProperty("transition");
          navToggler.classList.remove("is-active");
        }
      }

      setupMobileNav();

      mobileQuery.addEventListener("change", setupMobileNav);

    }
  });
})();
