(function () {
  "use strict";

  var data = window.GALLERY;
  if (!data || !data.collections) return;

  var app = document.getElementById("app");
  var navLinks = document.getElementById("navLinks");

  // Flat list of every work, in display order, for lightbox navigation.
  var flat = [];

  data.collections.forEach(function (coll, ci) {
    // nav
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + coll.id;
    a.textContent = coll.title;
    li.appendChild(a);
    navLinks.appendChild(li);

    // section
    var section = document.createElement("section");
    section.className = "collection";
    section.id = coll.id;

    var head = document.createElement("div");
    head.className = "coll-head";
    var roman = ["I", "II", "III", "IV", "V", "VI"][ci] || String(ci + 1);
    head.innerHTML =
      '<div class="coll-index">' + roman + "</div>" +
      '<h2 class="coll-title"></h2>' +
      '<p class="coll-tagline"></p>' +
      '<p class="coll-blurb"></p>' +
      '<span class="coll-count">' + coll.works.length + " works</span>";
    head.querySelector(".coll-title").textContent = coll.title;
    head.querySelector(".coll-tagline").textContent = coll.tagline;
    head.querySelector(".coll-blurb").textContent = coll.blurb;
    section.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "grid";

    coll.works.forEach(function (w) {
      var idx = flat.length;
      flat.push({ coll: coll.title, work: w, id: coll.id });

      var card = document.createElement("figure");
      card.className = "card";
      card.dataset.index = idx;

      var img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.src = "assets/thumbs/" + coll.id + "/" + w.file;
      img.alt = w.title;

      var cap = document.createElement("figcaption");
      cap.className = "card-cap";
      cap.innerHTML = '<span class="t"></span><span class="c"></span>';
      cap.querySelector(".t").textContent = w.title;
      cap.querySelector(".c").textContent = w.caption;

      card.appendChild(img);
      card.appendChild(cap);
      card.addEventListener("click", function () { openLightbox(idx); });
      grid.appendChild(card);
    });

    section.appendChild(grid);
    app.appendChild(section);
  });

  // Reveal on scroll
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  document.querySelectorAll(".card").forEach(function (c, i) {
    c.style.transitionDelay = (i % 4) * 60 + "ms";
    io.observe(c);
  });

  // ---------- Lightbox ----------
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbText = document.getElementById("lbText");
  var lbColl = document.getElementById("lbColl");
  var current = 0;

  function show(i) {
    current = (i + flat.length) % flat.length;
    var item = flat[current];
    lbImg.style.opacity = 0;
    var full = "assets/" + item.id + "/" + item.work.file;
    var pre = new Image();
    pre.onload = function () {
      lbImg.src = full;
      lbImg.style.opacity = 1;
    };
    pre.src = full;
    lbImg.alt = item.work.title;
    lbTitle.textContent = item.work.title;
    lbText.textContent = item.work.caption;
    lbColl.textContent = item.coll;
  }

  function openLightbox(i) {
    show(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbNext").addEventListener("click", function () { show(current + 1); });
  document.getElementById("lbPrev").addEventListener("click", function () { show(current - 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "ArrowLeft") show(current - 1);
  });
})();
