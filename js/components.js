/* Shared page pieces (header, footer, loader) so every page uses one source.
   Each page sets <body data-root="" | "../" data-page="home|about|creations|social">. */
(function () {
  var body = document.body;
  var root = body.dataset.root || "";
  var page = body.dataset.page || "";
  var logoSrc = root + "assets/pictures/iyel-mainlogo.png";

  var links = [
    { id: "home", label: "Home", href: root + "index.html" },
    { id: "about", label: "About", href: root + "pages/about.html" },
    { id: "creations", label: "Creations", href: root + "pages/creations.html" },
    { id: "social", label: "Social", href: root + "pages/social.html" }
  ];

  var navLinks = links.map(function (link) {
    var current = link.id === page ? ' class="is-active" aria-current="page"' : "";
    return '<a href="' + link.href + '"' + current + ">" + link.label + "</a>";
  }).join("");

  var header =
    '<header class="site-header" id="top">' +
      '<a class="logo" href="' + root + 'index.html" aria-label="iyel, home">' +
        '<img class="logo__mark" src="' + logoSrc + '" alt="">' +
      "</a>" +
      '<nav class="nav" aria-label="Main">' + navLinks + "</nav>" +
      '<button class="theme-toggle" id="themeToggle" type="button" role="switch" aria-checked="false" aria-label="Dark mode">' +
        '<span class="theme-toggle__knob"></span>' +
      "</button>" +
    "</header>";

  var footer =
    '<footer class="site-footer">' +
      '<div class="site-footer__dates">' +
        '<div><span class="bar bar--small">Website created:</span><time datetime="2026-11-27">November 27, 2026</time></div>' +
        '<div><span class="bar bar--small">Website updated:</span><time datetime="2026-11-27">November 27, 2026</time></div>' +
      "</div>" +
      '<p class="site-footer__quote">creating new, hallelujah<br>learning new, hallelujah</p>' +
      '<p class="site-footer__copy">© Princess Miel Dimaculangan</p>' +
    "</footer>";

  // The loader is your original logo, split into two layers cut from the same image:
  // the lettering (always visible) and the ring, which a mask reveals as loading progresses
  // (see runLoader in main.js). Together the two layers are pixel-identical to the original.
  var loader =
    '<div class="loader" id="loader" role="status" aria-label="Loading">' +
      '<svg class="loader__logo" viewBox="0 240 1024 540" aria-hidden="true">' +
        '<defs><mask id="ringReveal" maskUnits="userSpaceOnUse" x="0" y="240" width="1024" height="540">' +
          '<ellipse id="loaderSweep" cx="492.1" cy="485.1" rx="460.7" ry="193.7" transform="rotate(-3.3 492.1 485.1)" ' +
            'fill="none" stroke="#fff" stroke-width="170"/>' +
        "</mask></defs>" +
        '<image href="' + root + 'assets/pictures/iyel-ring.png" x="0" y="240" width="1024" height="540" mask="url(#ringReveal)"/>' +
        '<image href="' + root + 'assets/pictures/iyel-letters.png" x="0" y="240" width="1024" height="540"/>' +
      "</svg>" +
    "</div>";

  body.insertAdjacentHTML("afterbegin", header);
  body.insertAdjacentHTML("beforeend", footer);
  if (document.documentElement.classList.contains("is-loading")) {
    body.insertAdjacentHTML("afterbegin", loader);
  }
})();
