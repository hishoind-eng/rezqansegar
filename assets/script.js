/* =========================================================
                        NAVBAR 
        ========================================================= */
(function () {
  const navbar = document.getElementById("navbar");

  /* 1. Add "is-scrolled" after 40px so CSS can shrink the header and add a shadow */
  function onScroll() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Public helper: update a badge count and play a small "bump" animation.
                  Usage from other scripts:  setBadge('cart', 3);  setBadge('wishlist', 1); */
  window.setBadge = function (name, count) {
    const el = document.querySelector('[data-badge="' + name + '"]');
    if (!el) return;
    el.textContent = count;
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump"); // restart animation
  };

  /* 3. Icon buttons — placeholders to be connected to real pages/drawers later.
                  They fire a custom event so any other script can listen: document.addEventListener('nav:cart', ...) */
  const actions = {
    searchBtn: "search",
    wishBtn: "wishlist",
    cartBtn: "cart",
    loginBtn: "login",
  };
  Object.keys(actions).forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () {
      document.dispatchEvent(new CustomEvent("nav:" + actions[id]));
    });
  });
})();
/* =========================================================
                        SIDEBAR 
        ========================================================= */
(function () {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const openBtn = document.getElementById("openSidebar");

  function open() {
    sidebar.classList.add("is-open");
    sidebar.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll"); // lock page scroll
    document.getElementById("closeSidebar").focus(); // move keyboard focus into the menu
  }

  function close() {
    sidebar.classList.remove("is-open");
    sidebar.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    openBtn.focus(); // return focus to the hamburger
  }

  openBtn.addEventListener("click", open);
  document.getElementById("closeSidebar").addEventListener("click", close);
  overlay.addEventListener("click", close);
  sidebar.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar.classList.contains("is-open")) close();
  });

  /* Auto-close if the window is resized up to desktop width */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860 && sidebar.classList.contains("is-open"))
      close();
  });

  /* Sidebar icon shortcuts reuse the same events as the navbar icons */
  sidebar.querySelectorAll("[data-action]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.dispatchEvent(new CustomEvent("nav:" + btn.dataset.action));
      close();
    });
  });
})();
