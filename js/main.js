/* ==========================================================================
   Main Application Script — jQuery 3.7.1 + Vanilla JavaScript
   Handles navigation, live GitHub stats, Resume/Bio-data tools,
   Projects filtering/modal/repository table, and Contact form validation.
   ========================================================================== */

(function ($) {
  "use strict";

  var DATA = window.MK_DATA || {};
  var GH_USER = DATA.githubUsername || "Mahalakshmi-Kommaranahalli";

  var LANG_COLORS = {
    JavaScript: "#13293d",
    HTML: "#8a6a3b",
    TypeScript: "#2e5a88",
    CSS: "#5a6875",
    Python: "#1f5f46",
    EJS: "#7d4f50",
    Shell: "#6d767e",
    Other: "#b8b3a8"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateShort(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso).slice(0, 10);
    return d.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit"
    });
  }

  function showToast(msg) {
    var $toast = $("#toast");
    if (!$toast.length) {
      $toast = $('<div id="toast" class="toast" role="status" aria-live="polite"></div>').appendTo("body");
    }
    $toast.stop(true, true).text(msg).fadeIn(180).delay(2200).fadeOut(280);
  }

  function initGlobal() {
    /* Mobile navigation toggle */
    var $toggle = $("#navToggle");
    var $nav = $("#siteNav");

    $toggle.on("click", function () {
      var expanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!expanded));
      $nav.toggleClass("is-open");
      $(this).text(!expanded ? "Close" : "Menu");
    });

    /* Close mobile menu when clicking a link */
    $nav.on("click", "a", function () {
      if ($nav.hasClass("is-open")) {
        $nav.removeClass("is-open");
        $toggle.attr("aria-expanded", "false").text("Menu");
      }
    });

    /* Stamp current date & year */
    var today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    $(".js-current-date").text(today);
    $(".js-current-year").text(new Date().getFullYear());

    /* Print buttons */
    $(".js-print-doc").on("click", function () {
      window.print();
    });

    /* Copy-to-clipboard buttons */
    $(document).on("click", ".js-copy", function () {
      var text = $(this).attr("data-copy") || "";
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            showToast("Copied: " + text);
          },
          function () {
            fallbackCopy(text);
          }
        );
      } else {
        fallbackCopy(text);
      }
    });

    /* Optional live GitHub public repo count on Home */
    var $repoStat = $(".js-gh-repo-count");
    if ($repoStat.length) {
      $.getJSON("https://api.github.com/users/" + GH_USER)
        .done(function (user) {
          if (user && typeof user.public_repos === "number") {
            $repoStat.text(user.public_repos + " Public Repositories");
          }
        });
    }
  }

  function fallbackCopy(text) {
    var $tmp = $("<textarea>").val(text).css({ position: "fixed", left: "-9999px" }).appendTo("body");
    $tmp[0].select();
    try {
      document.execCommand("copy");
      showToast("Copied: " + text);
    } catch (e) {
      showToast("Select and copy manually: " + text);
    }
    $tmp.remove();
  }

  /* ========================================================================
     Resume Page Interactions
     ======================================================================== */
  function initResumePage() {
    if (!$("#resumeSheet").length) return;

    var compactMode = false;
    $("#toggleCompactBtn").on("click", function () {
      compactMode = !compactMode;
      if (compactMode) {
        $(".cv-extra").slideUp(200);
        $(this).text("Show Full Details");
      } else {
        $(".cv-extra").slideDown(200);
        $(this).text("Compact View");
      }
    });

    /* Smooth scroll for toolbar anchor links */
    $(".doc-toolbar__nav a").on("click", function (e) {
      var href = $(this).attr("href");
      if (href && href.charAt(0) === "#") {
        var $target = $(href);
        if ($target.length) {
          e.preventDefault();
          $("html, body").animate({ scrollTop: $target.offset().top - 96 }, 300);
        }
      }
    });
  }

  /* ========================================================================
     Bio-data Page Interactions — Optional Client-Side Private Fields Editor
     ======================================================================== */
  var STORAGE_KEY = "mk_biodata_private_fields_v1";

  function initBiodataPage() {
    if (!$("#biodataSheet").length) return;

    var $editor = $("#biodataEditor");
    var $toggleBtn = $("#toggleEditorBtn");

    function loadSaved() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    function applyFields(values) {
      $("[data-bio-field]").each(function () {
        var key = $(this).attr("data-bio-field");
        var defaultText = $(this).attr("data-default") || "Not publicly listed (update before submission)";
        var val = values[key] ? String(values[key]).trim() : "";

        if (val) {
          $(this).text(val).removeClass("field-missing");
        } else {
          $(this).text(defaultText);
          var isPlaceholder = defaultText.indexOf("Not publicly listed") === 0;
          $(this).toggleClass("field-missing", isPlaceholder);
        }
      });

      /* Sync inputs */
      $editor.find("[data-input-field]").each(function () {
        var key = $(this).attr("data-input-field");
        $(this).val(values[key] || "");
      });
    }

    applyFields(loadSaved());

    $toggleBtn.on("click", function () {
      $editor.slideToggle(220, function () {
        var visible = $editor.is(":visible");
        $toggleBtn.text(visible ? "Close Private Fields Editor" : "Fill Private Fields");
      });
    });

    $("#saveBiodataFields").on("click", function () {
      var values = {};
      $editor.find("[data-input-field]").each(function () {
        var key = $(this).attr("data-input-field");
        values[key] = $(this).val().trim();
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
      } catch (e) {
        /* ignore storage quota issues */
      }

      applyFields(values);
      showToast("Bio-data fields updated locally for printing.");
      $editor.slideUp(200);
      $toggleBtn.text("Fill Private Fields");
    });

    $("#resetBiodataFields").on("click", function () {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        /* ignore */
      }
      applyFields({});
      showToast("Reset to verified GitHub data.");
    });
  }

  /* ========================================================================
     Projects Page — Filtering, Search, View Toggle, Modal & Live Repo Table
     ======================================================================== */
  function initProjectsPage() {
    var $grid = $("#projectsGrid");
    if (!$grid.length) return;

    var projects = DATA.projects || [];
    var activeCategory = "All";
    var searchQuery = "";
    var isListView = false;

    function renderProjects() {
      var q = searchQuery.toLowerCase();
      var filtered = projects.filter(function (p) {
        var matchCat = activeCategory === "All" || p.category === activeCategory;
        if (!matchCat) return false;
        if (!q) return true;
        var hay = [p.title, p.description, p.category, (p.stack || []).join(" ")].join(" ").toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      $("#projectsCount").text(
        "Showing " + filtered.length + " of " + projects.length + " documented projects"
      );

      if (!filtered.length) {
        $grid.html(
          '<div class="empty-state" style="grid-column: 1 / -1;">No projects match your current filter. Try clearing the search or choosing "All".</div>'
        );
        return;
      }

      var html = filtered
        .map(function (p) {
          var tags = (p.stack || [])
            .slice(0, 5)
            .map(function (t) {
              return '<li class="tag">' + escapeHtml(t) + "</li>";
            })
            .join("");

          var liveLink = p.live
            ? '<a href="' + escapeHtml(p.live) + '" target="_blank" rel="noopener noreferrer">Live Demo</a>'
            : "";

          return (
            '<article class="work-card">' +
            '  <div>' +
            '    <div class="work-card__meta">' +
            '      <span class="work-card__cat">' + escapeHtml(p.category) + "</span>" +
            '      <span>' + escapeHtml(p.date) + "</span>" +
            "    </div>" +
            '    <h3 class="work-card__title">' + escapeHtml(p.title) + "</h3>" +
            '    <p class="work-card__desc">' + escapeHtml(p.description) + "</p>" +
            '    <ul class="tag-list">' + tags + "</ul>" +
            "  </div>" +
            '  <div class="work-card__links">' +
            '    <button type="button" class="js-open-modal" data-project-id="' + escapeHtml(p.id) + '">Details</button>' +
            '    <a href="' + escapeHtml(p.repo) + '" target="_blank" rel="noopener noreferrer">Repository</a>' +
            liveLink +
            "  </div>" +
            "</article>"
          );
        })
        .join("");

      $grid.toggleClass("is-list", isListView).html(html);
    }

    /* Filter buttons */
    $(".filter-btn").on("click", function () {
      $(".filter-btn").removeClass("is-active").attr("aria-pressed", "false");
      $(this).addClass("is-active").attr("aria-pressed", "true");
      activeCategory = $(this).attr("data-category") || "All";
      renderProjects();
    });

    /* Search input */
    $("#projectSearch").on("input", function () {
      searchQuery = $(this).val().trim();
      renderProjects();
    });

    /* View toggle */
    $(".js-view-mode").on("click", function () {
      $(".js-view-mode").removeClass("is-active").attr("aria-pressed", "false");
      $(this).addClass("is-active").attr("aria-pressed", "true");
      isListView = $(this).attr("data-view") === "list";
      $grid.toggleClass("is-list", isListView);
    });

    /* Project Detail Modal */
    var $modal = $("#projectModal");
    var lastFocused = null;

    function closeModal() {
      $modal.removeClass("is-open").attr("aria-hidden", "true");
      if (lastFocused) lastFocused.focus();
    }

    $grid.on("click", ".js-open-modal", function () {
      var id = $(this).attr("data-project-id");
      var project = projects.find(function (item) {
        return item.id === id;
      });
      if (!project) return;

      lastFocused = this;
      $("#modalCategory").text(project.category + " · " + project.date);
      $("#modalTitle").text(project.title);
      $("#modalDesc").text(project.description);

      var highlights = (project.highlights || [])
        .map(function (h) {
          return "<li>" + escapeHtml(h) + "</li>";
        })
        .join("");
      $("#modalHighlights").html(highlights);

      var stack = (project.stack || [])
        .map(function (s) {
          return '<li class="tag">' + escapeHtml(s) + "</li>";
        })
        .join("");
      $("#modalStack").html(stack);

      $("#modalRepo").attr("href", project.repo);
      if (project.live) {
        $("#modalLive").attr("href", project.live).show();
      } else {
        $("#modalLive").hide();
      }

      $modal.addClass("is-open").attr("aria-hidden", "false");
      $("#modalClose").trigger("focus");
    });

    $("#modalClose").on("click", closeModal);
    $modal.on("click", function (e) {
      if (e.target === this) closeModal();
    });
    $(document).on("keydown", function (e) {
      if (e.key === "Escape" && $modal.hasClass("is-open")) {
        closeModal();
      }
    });

    renderProjects();

    /* Live GitHub Repository Index */
    var repos = [];
    var sortCol = "pushed_at";
    var sortDir = "desc";

    function renderLanguageSummary(list) {
      var counts = {};
      var total = 0;
      list.forEach(function (r) {
        if (!r.language) return;
        counts[r.language] = (counts[r.language] || 0) + 1;
        total += 1;
      });
      if (!total) return;

      var sorted = Object.keys(counts)
        .map(function (lang) {
          return { lang: lang, count: counts[lang], pct: (counts[lang] / total) * 100 };
        })
        .sort(function (a, b) {
          return b.count - a.count;
        });

      var barHtml = sorted
        .map(function (item) {
          var color = LANG_COLORS[item.lang] || LANG_COLORS.Other;
          return (
            '<span style="width:' + item.pct.toFixed(1) + "%;background:" + color +
            '" title="' + escapeHtml(item.lang) + ": " + item.count + '"></span>'
          );
        })
        .join("");

      var legendHtml = sorted
        .map(function (item) {
          var color = LANG_COLORS[item.lang] || LANG_COLORS.Other;
          return (
            '<li><span class="lang-dot" style="background:' + color + '"></span>' +
            "<strong>" + escapeHtml(item.lang) + "</strong> " +
            item.count + " (" + item.pct.toFixed(0) + "%)</li>"
          );
        })
        .join("");

      $("#langBar").html(barHtml);
      $("#langLegend").html(legendHtml);
      $("#langSummary").show();
    }

    function renderRepoTable() {
      var sorted = repos.slice().sort(function (a, b) {
        var av = a[sortCol] || "";
        var bv = b[sortCol] || "";
        if (sortCol === "pushed_at") {
          av = new Date(av).getTime() || 0;
          bv = new Date(bv).getTime() || 0;
        } else {
          av = String(av).toLowerCase();
          bv = String(bv).toLowerCase();
        }
        if (av < bv) return sortDir === "asc" ? -1 : 1;
        if (av > bv) return sortDir === "asc" ? 1 : -1;
        return 0;
      });

      var rowsHtml = sorted
        .map(function (r) {
          var desc = r.description ? escapeHtml(r.description) : '<span class="field-missing">—</span>';
          var lang = r.language ? escapeHtml(r.language) : "—";
          var links =
            '<a href="' + escapeHtml(r.html_url) + '" target="_blank" rel="noopener noreferrer">Code</a>' +
            (r.homepage && r.homepage.trim()
              ? ' · <a href="' + escapeHtml(r.homepage.trim()) + '" target="_blank" rel="noopener noreferrer">Live</a>'
              : "");

          return (
            "<tr>" +
            '  <td><strong>' + escapeHtml(r.name) + "</strong></td>" +
            "  <td>" + desc + "</td>" +
            '  <td class="mono">' + lang + "</td>" +
            '  <td class="mono" style="white-space:nowrap;">' + escapeHtml(formatDateShort(r.pushed_at)) + "</td>" +
            '  <td style="white-space:nowrap;">' + links + "</td>" +
            "</tr>"
          );
        })
        .join("");

      $("#reposTableBody").html(rowsHtml);
      $(".sortable-th .sort-ind").text("");
      $('.sortable-th[data-sort="' + sortCol + '"] .sort-ind').text(sortDir === "asc" ? "▲" : "▼");
    }

    $(".sortable-th").on("click", function () {
      var col = $(this).attr("data-sort");
      if (!col) return;
      if (sortCol === col) {
        sortDir = sortDir === "asc" ? "desc" : "asc";
      } else {
        sortCol = col;
        sortDir = col === "pushed_at" ? "desc" : "asc";
      }
      renderRepoTable();
    });

    /* Attempt live fetch from GitHub API, fall back cleanly if offline/rate-limited */
    $.getJSON("https://api.github.com/users/" + GH_USER + "/repos?per_page=100&sort=updated")
      .done(function (apiRepos) {
        if ($.isArray(apiRepos) && apiRepos.length) {
          repos = apiRepos.map(function (r) {
            return {
              name: r.name,
              description: r.description || "",
              language: r.language || "",
              pushed_at: r.pushed_at || r.updated_at || "",
              html_url: r.html_url,
              homepage: r.homepage || ""
            };
          });
          $("#repoStatus").text("Loaded live from GitHub API · " + repos.length + " public repositories.");
        } else {
          repos = DATA.fallbackRepos || [];
          $("#repoStatus").text("Showing verified snapshot · " + repos.length + " repositories.");
        }
        renderLanguageSummary(repos);
        renderRepoTable();
      })
      .fail(function () {
        repos = DATA.fallbackRepos || [];
        $("#repoStatus").text(
          "Showing verified offline snapshot (GitHub API unavailable) · " + repos.length + " key repositories."
        );
        renderLanguageSummary(repos);
        renderRepoTable();
      });
  }

  /* ========================================================================
     Contact Page — Client-Side Validation & Draft Mail Composer
     ======================================================================== */
  function initContactPage() {
    var $form = $("#contactForm");
    if (!$form.length) return;

    function setFieldError($input, message) {
      var $err = $input.closest(".form-group").find(".form-error");
      if (message) {
        $input.addClass("is-invalid").attr("aria-invalid", "true");
        $err.text(message).show();
      } else {
        $input.removeClass("is-invalid").attr("aria-invalid", "false");
        $err.hide();
      }
    }

    $form.on("input", ".form-control", function () {
      if ($(this).hasClass("is-invalid")) {
        setFieldError($(this), "");
      }
    });

    $form.on("submit", function (e) {
      e.preventDefault();

      var $name = $("#senderName");
      var $email = $("#senderEmail");
      var $subject = $("#senderSubject");
      var $message = $("#senderMessage");

      var name = $name.val().trim();
      var email = $email.val().trim();
      var subject = $subject.val().trim();
      var message = $message.val().trim();

      var valid = true;

      if (name.length < 2) {
        setFieldError($name, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError($name, "");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError($email, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError($email, "");
      }

      if (subject.length < 3) {
        setFieldError($subject, "Please enter a brief subject.");
        valid = false;
      } else {
        setFieldError($subject, "");
      }

      if (message.length < 10) {
        setFieldError($message, "Please include at least 10 characters in your message.");
        valid = false;
      } else {
        setFieldError($message, "");
      }

      if (!valid) {
        $("#contactFeedback").hide();
        $form.find(".is-invalid").first().trigger("focus");
        return;
      }

      var targetEmail = (DATA.profile && DATA.profile.email) || "mahalakshmikommaranahalli9@gmail.com";
      var bodyText =
        "Hello Mahalakshmi,\n\n" +
        message +
        "\n\n---\nFrom: " + name + "\nEmail: " + email;

      var mailtoHref =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyText);

      $("#mailtoDraftLink").attr("href", mailtoHref);
      $("#copyDraftBtn").attr("data-copy", "To: " + targetEmail + "\nSubject: " + subject + "\n\n" + bodyText);
      $("#contactFeedback").slideDown(200);
      showToast("Draft prepared. Use the link below to open your mail client.");
    });
  }

  /* ========================================================================
     Certificates & Achievements Page — Filtering & Lightbox Viewer
     ======================================================================== */
  function initCertificatesPage() {
    var $grid = $("#certGrid");
    if (!$grid.length) return;

    var certs = DATA.certificates || [];
    var activeCategory = "All";
    var currentList = certs.slice();
    var currentIndex = 0;

    function renderCertificates() {
      currentList = certs.filter(function (c) {
        return activeCategory === "All" || c.category === activeCategory;
      });

      $("#certCount").text(
        "Showing " + currentList.length + " of " + certs.length + " certificates & achievements"
      );

      if (!currentList.length) {
        $grid.html(
          '<div class="empty-state" style="grid-column: 1 / -1;">No items in this category.</div>'
        );
        return;
      }

      var html = currentList
        .map(function (c, idx) {
          var isPortraitPass = c.id === "bengaluru-tech-summit";
          var mediaClass = isPortraitPass ? "cert-card__media cert-card__media--contain" : "cert-card__media";
          var verifyLink = c.verifyUrl
            ? '<a href="' + escapeHtml(c.verifyUrl) + '" target="_blank" rel="noopener noreferrer">Verify &nearr;</a>'
            : "";

          return (
            '<article class="cert-card">' +
            '  <button type="button" class="' + mediaClass + ' js-open-lightbox" data-cert-index="' + idx + '" aria-label="View full image: ' + escapeHtml(c.title) + '">' +
            '    <img src="' + escapeHtml(c.image) + '" alt="' + escapeHtml(c.alt) + '" loading="lazy">' +
            '    <span class="cert-card__zoom">View Full</span>' +
            "  </button>" +
            '  <div class="cert-card__body">' +
            '    <div class="work-card__meta">' +
            '      <span class="work-card__cat">' + escapeHtml(c.category) + "</span>" +
            '      <span>' + escapeHtml(c.date) + "</span>" +
            "    </div>" +
            '    <h3 class="cert-card__title">' + escapeHtml(c.title) + "</h3>" +
            '    <p class="cert-card__issuer">' + escapeHtml(c.issuer) + "</p>" +
            '    <p class="cert-card__desc">' + escapeHtml(c.description) + "</p>" +
            '    <div class="cert-card__footer">' +
            '      <span class="cert-card__ref">' + escapeHtml(c.type) + (c.reference ? " &middot; " + escapeHtml(c.reference) : "") + "</span>" +
            '      <div class="cert-card__links">' +
            '        <button type="button" class="js-open-lightbox" data-cert-index="' + idx + '">Enlarge</button>' +
            verifyLink +
            "      </div>" +
            "    </div>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("");

      $grid.html(html);
    }

    $(".js-cert-filter").on("click", function () {
      $(".js-cert-filter").removeClass("is-active").attr("aria-pressed", "false");
      $(this).addClass("is-active").attr("aria-pressed", "true");
      activeCategory = $(this).attr("data-category") || "All";
      renderCertificates();
    });

    /* Accessible Lightbox */
    var $lightbox = $("#certLightbox");
    var lastFocused = null;

    function showSlide(index) {
      if (!currentList.length) return;
      currentIndex = (index + currentList.length) % currentList.length;
      var item = currentList[currentIndex];
      $("#lbMeta").text(item.category + " · " + item.date + " (" + (currentIndex + 1) + " of " + currentList.length + ")");
      $("#lbTitle").text(item.title);
      $("#lbIssuer").text(item.issuer);
      $("#lbImage").attr("src", item.image).attr("alt", item.alt);
      if (item.verifyUrl) {
        $("#lbVerify").attr("href", item.verifyUrl).show();
      } else {
        $("#lbVerify").hide();
      }
    }

    function closeLightbox() {
      $lightbox.removeClass("is-open").attr("aria-hidden", "true");
      if (lastFocused) lastFocused.focus();
    }

    $grid.on("click", ".js-open-lightbox", function () {
      lastFocused = this;
      var idx = parseInt($(this).attr("data-cert-index"), 10) || 0;
      showSlide(idx);
      $lightbox.addClass("is-open").attr("aria-hidden", "false");
      $("#lbClose").trigger("focus");
    });

    $("#lbPrev").on("click", function () {
      showSlide(currentIndex - 1);
    });

    $("#lbNext").on("click", function () {
      showSlide(currentIndex + 1);
    });

    $("#lbClose").on("click", closeLightbox);
    $lightbox.on("click", function (e) {
      if (e.target === this) closeLightbox();
    });

    $(document).on("keydown", function (e) {
      if (!$lightbox.hasClass("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (e.key === "ArrowRight") showSlide(currentIndex + 1);
    });

    renderCertificates();
  }

  /* Initialize */
  $(function () {
    initGlobal();
    initResumePage();
    initBiodataPage();
    initProjectsPage();
    initCertificatesPage();
    initContactPage();
  });
})(jQuery);
