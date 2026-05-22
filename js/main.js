/* ============================================================
   VanilMsou Personal Site — Main JavaScript
   Config-driven rendering + interactions + animations
   ============================================================ */

(function () {
  'use strict';

  const S = window.VANILMSOU_SITE;
  if (!S) {
    console.error('site.config.js not loaded. Please ensure site.config.js is loaded before main.js');
    return;
  }

  /* ========== UTILITY ========== */
  function get(obj, path) {
    return path.split('.').reduce((o, k) => (o || {})[k], obj);
  }

  /* Platform icon SVGs */
  var PLATFORM_ICONS = {
    bilibili: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>',
    douyin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    xiaohongshu: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.615 14.154h-2.77v-3.077h-3.69v3.077H7.385V7.846h2.77v3.077h3.69V7.846h2.77v8.308z"/></svg>',
    youtube: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    wechat: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/></svg>',
    weibo: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.194.573zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.579-.18-.405-.649.381-1.025.421-1.905.003-2.535-.789-1.187-2.924-1.123-5.383-.032 0 0-.772.339-.575-.274.381-1.236.324-2.272-.27-2.87-1.344-1.352-4.918.045-7.99 3.124C1.534 10.467 0 12.702 0 14.623c0 3.674 4.735 5.907 9.37 5.907 6.084 0 10.133-3.534 10.133-6.34 0-1.695-1.433-2.655-2.444-2.941zm.6-5.684c-.951-.943-2.354-1.239-3.59-1.044-.389.063-.667.406-.604.788.063.383.407.666.789.604.814-.131 1.669.074 2.264.664.596.591.811 1.44.689 2.25-.05.344.188.666.532.718.344.05.666-.188.718-.532.174-1.146-.128-2.318-.798-3.448zm2.266-2.357c-1.729-1.716-4.275-2.258-6.52-1.89-.518.083-.87.568-.787 1.086.083.518.568.87 1.086.787 1.646-.265 3.403.134 4.612 1.335 1.21 1.201 1.618 2.952 1.362 4.593-.073.452.234.878.686.951.452.073.878-.234.951-.686.328-2.099-.188-4.293-1.39-6.176z"/></svg>',
    netease: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.809c-.16.799-.933 1.329-1.738 1.18l-7.337-1.468c-1.729-.346-2.662-2.295-1.967-3.867l3.021-6.99c.346-.8 1.28-1.23 2.133-1.012l6.179 1.544c.907.226 1.459 1.155 1.233 2.062l.446-.258zm-6.469-.295l-2.662 6.155 5.324 1.065 1.42-7.076-4.082-.144z"/></svg>',
    qqmusic: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.5 16.5h-9a1.5 1.5 0 0 1-1.5-1.5V9a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 9v6a1.5 1.5 0 0 1-1.5 1.5zM9 9.75v4.5l3.75-2.25L9 9.75z"/></svg>',
    instagram: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>',
    twitter: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z"/></svg>',
    spotify: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>'
  };

  function getPlatformIcon(iconKey) {
    var key = (iconKey || '').toLowerCase();
    return PLATFORM_ICONS[key] || '';
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========== SEO ========== */
  function applySEO() {
    const seo = S.seo || {};
    document.querySelectorAll('[data-seo]').forEach(function (el) {
      const key = el.getAttribute('data-seo');
      const val = seo[key];
      if (val !== undefined) {
        if (el.tagName === 'META') {
          el.setAttribute('content', val);
        } else if (el.tagName === 'TITLE') {
          el.textContent = val;
        }
      }
    });
    if (seo.title) document.title = seo.title;
  }

  /* ========== TEXT BINDING ========== */
  function bindTexts() {
    document.querySelectorAll('[data-text]').forEach(function (el) {
      const path = el.getAttribute('data-text');
      const val = get(S, path);
      if (val !== undefined) {
        if (el.classList.contains('btn-text')) {
          el.textContent = val;
        } else if (el.tagName === 'A' && el.getAttribute('data-text').endsWith('.email')) {
          el.textContent = val;
          el.setAttribute('href', 'mailto:' + val);
        } else if (el.tagName === 'A' && el.getAttribute('data-text').endsWith('.downloadUrl')) {
          if (val && val !== '#' && val !== '') {
            el.setAttribute('href', val);
            el.style.display = 'inline-flex';
          } else {
            el.style.display = 'none';
          }
        } else {
          el.textContent = val;
        }
      }
    });
  }

  /* ========== HERO BUTTONS ========== */
  function bindHeroButtons() {
    var hero = S.hero || {};
    var primaryBtn = document.querySelector('.btn-primary');
    var secondaryBtn = document.querySelector('.btn-ghost');
    if (primaryBtn) primaryBtn.setAttribute('href', hero.primaryLink || '#videos');
    if (secondaryBtn) secondaryBtn.setAttribute('href', hero.secondaryLink || '#follow');
  }

  function renderConfiguredImages() {
    var site = S.site || {};
    var hero = S.hero || {};
    var about = S.about || {};

    if (site.favicon) {
      var favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
      favicon.setAttribute('rel', 'icon');
      favicon.setAttribute('href', site.favicon);
      if (!favicon.parentNode) document.head.appendChild(favicon);
    }

    var logo = document.querySelector('.nav-logo');
    if (logo && site.logoImage) {
      logo.innerHTML = '<img src="' + escapeHtml(site.logoImage) + '" alt="' + escapeHtml(site.logoText || site.name || 'Logo') + '"><span>' + escapeHtml(site.logoText || site.name || '') + '</span>';
    }

    var navLinks = document.querySelector('.nav-links');
    if (navLinks && Array.isArray(site.nav) && site.nav.length) {
      navLinks.innerHTML = '';
      site.nav.forEach(function (item) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = item.url || '#';
        a.textContent = item.label || '';
        li.appendChild(a);
        navLinks.appendChild(li);
      });
    }

    var heroImage = hero.images && hero.images[0];
    var heroWrap = document.querySelector('.hero-image-placeholder');
    if (heroWrap && heroImage) {
      heroWrap.innerHTML = '<img src="' + escapeHtml(heroImage) + '" alt="' + escapeHtml(hero.title || 'VanilMsou') + '">';
    }

    var aboutWrap = document.querySelector('.about-photo-inner');
    if (aboutWrap && about.photo) {
      aboutWrap.innerHTML = '<img src="' + escapeHtml(about.photo) + '" alt="' + escapeHtml(about.title || '个人照片') + '">';
    }
  }

  /* ========== ABOUT PARAGRAPHS ========== */
  function renderAbout() {
    var paras = S.about.paragraphs || [];
    var container = document.getElementById('about-paras');
    if (!container) return;
    container.innerHTML = '';
    paras.forEach(function (p) {
      var el = document.createElement('p');
      el.textContent = p;
      container.appendChild(el);
    });
  }

  /* ========== STATS ========== */
  function renderStats() {
    var stats = S.about.stats || [];
    var row = document.getElementById('stats-row');
    if (!row) return;
    row.innerHTML = '';
    stats.forEach(function (stat) {
      var card = document.createElement('div');
      card.className = 'stat-card';
      card.innerHTML =
        '<div class="stat-value">' + (stat.value || '') + '</div>' +
        '<div class="stat-unit">' + (stat.unit || '') + '</div>' +
        '<div class="stat-label">' + (stat.label || '') + '</div>';
      row.appendChild(card);
    });
  }

  /* ========== GALLERY CAROUSEL ========== */
  var galleryState = {
    currentSlide: 0,
    totalSlides: 0,
    autoPlayTimer: null,
    isMobile: false
  };

  function renderGallery() {
    var gallery = S.gallery || {};
    var groups = gallery.groups || [];
    if (!groups.length) return;

    var stage = document.getElementById('gallery-stage');
    if (!stage) return;

    var walls = groups.map(function (group) {
      var images = (group.images || []).slice(0, 7);
      while (images.length < 7) {
        images.push({ src: '', caption: '' });
      }
      return images;
    });

    var hasAnyImage = walls.some(function (wall) {
      return wall.some(function (img) {
        return img && img.src;
      });
    });

    if (!hasAnyImage) {
      stage.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:40px;">暂无照片</p>';
      return;
    }

    /* Determine images per slide based on viewport */
    var isMobile = window.innerWidth <= 900;
    galleryState.isMobile = isMobile;
    var imagesPerSlide = isMobile ? 4 : 7;
    var slides;
    if (isMobile) {
      var mobileImages = [];
      walls.forEach(function (wall) {
        wall.forEach(function (img) {
          if (img && img.src) mobileImages.push(img);
        });
      });
      slides = [];
      for (var i = 0; i + imagesPerSlide <= mobileImages.length; i += imagesPerSlide) {
        slides.push(mobileImages.slice(i, i + imagesPerSlide));
      }
    } else {
      slides = walls;
    }

    if (!slides.length) {
      stage.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:40px;">暂无照片</p>';
      return;
    }
    galleryState.totalSlides = slides.length;
    galleryState.currentSlide = 0;

    /* Build HTML */
    var slideClass = isMobile ? 'gallery-slide--mobile' : 'gallery-slide--pc';
    var slidesHTML = '';

    slides.forEach(function (slideImages) {
      slidesHTML += '<div class="gallery-slide ' + slideClass + '">';
      slideImages.forEach(function (img) {
        slidesHTML += '<div class="gallery-item">';
        if (img.src) {
          slidesHTML += '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption || '') + '" loading="lazy" decoding="async">';
        } else {
          slidesHTML +=
            '<div class="gallery-placeholder">' +
              '<div class="gallery-placeholder-icon">📷</div>' +
              '<div class="gallery-placeholder-label">' + escapeHtml(img.caption || '') + '</div>' +
            '</div>';
        }
        slidesHTML += '</div>';
      });
      if (!isMobile) {
        /* Fill remaining slots with placeholders for consistent grid */
        var remaining = imagesPerSlide - slideImages.length;
        for (var r = 0; r < remaining; r++) {
          slidesHTML +=
            '<div class="gallery-item">' +
              '<div class="gallery-placeholder">' +
                '<div class="gallery-placeholder-icon" style="opacity:0.08">◆</div>' +
              '</div>' +
            '</div>';
        }
      }
      slidesHTML += '</div>';
    });

    var dotsHTML = '';
    for (var d = 0; d < slides.length; d++) {
      dotsHTML += '<button class="gallery-dot' + (d === 0 ? ' active' : '') + '" data-slide="' + d + '"></button>';
    }

    stage.innerHTML =
      '<div class="gallery-carousel">' +
        '<div class="gallery-slides" id="gallery-slides">' + slidesHTML + '</div>' +
        '<button class="gallery-nav gallery-nav--prev" id="gallery-prev" aria-label="上一组">←</button>' +
        '<button class="gallery-nav gallery-nav--next" id="gallery-next" aria-label="下一组">→</button>' +
      '</div>' +
      '<div class="gallery-dots" id="gallery-dots">' + dotsHTML + '</div>';

    /* Bind events */
    document.getElementById('gallery-prev').addEventListener('click', function () {
      goToSlide(galleryState.currentSlide - 1);
      resetAutoPlay();
    });
    document.getElementById('gallery-next').addEventListener('click', function () {
      goToSlide(galleryState.currentSlide + 1);
      resetAutoPlay();
    });

    document.querySelectorAll('.gallery-dot').forEach(function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(parseInt(this.getAttribute('data-slide')));
        resetAutoPlay();
      });
    });

    startAutoPlay();
  }

  function goToSlide(index) {
    if (index < 0) index = galleryState.totalSlides - 1;
    if (index >= galleryState.totalSlides) index = 0;
    galleryState.currentSlide = index;

    var slides = document.getElementById('gallery-slides');
    if (slides) {
      slides.style.transform = 'translateX(-' + (index * 100) + '%)';
    }

    document.querySelectorAll('.gallery-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
  }

  function startAutoPlay() {
    var gallery = S.gallery || {};
    if (!gallery.autoPlayEnabled || galleryState.totalSlides <= 1) return;
    galleryState.autoPlayTimer = setInterval(function () {
      goToSlide(galleryState.currentSlide + 1);
    }, gallery.autoPlayInterval || 5000);
  }

  function resetAutoPlay() {
    if (galleryState.autoPlayTimer) {
      clearInterval(galleryState.autoPlayTimer);
      startAutoPlay();
    }
  }

  function handleGalleryResize() {
    var isMobile = window.innerWidth <= 900;
    if (isMobile !== galleryState.isMobile) {
      renderGallery();
    }
  }

  /* ========== BANDS ========== */
  function renderBands() {
    var bands = S.bands || [];
    var container = document.getElementById('bands-list');
    if (!container) return;
    container.innerHTML = '';

    bands.forEach(function (band) {
      var card = document.createElement('div');
      card.className = 'band-card reveal';
      card.setAttribute('data-reveal', 'up');

      var linksHTML = '';
      (band.links || []).forEach(function (link) {
        var iconSvg = getPlatformIcon(link.icon);
        linksHTML += '<a href="' + (link.url || '#') + '" class="band-link" target="_blank" rel="noopener">' +
          (link.logo ? '<span class="link-icon link-icon--image"><img src="' + escapeHtml(link.logo) + '" alt=""></span>' : (iconSvg ? '<span class="link-icon">' + iconSvg + '</span>' : '')) +
          '<span>' + escapeHtml(link.label || '') + '</span></a>';
      });

      var bandImage = band.image
        ? '<img src="' + escapeHtml(band.image) + '" alt="' + escapeHtml(band.label || band.name || '') + '" loading="lazy" decoding="async">'
        : '<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="10" y="10" width="100" height="40" rx="20" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>' +
            '<circle cx="40" cy="30" r="12" fill="rgba(255,255,255,0.05)"/>' +
            '<circle cx="80" cy="30" r="12" fill="rgba(255,255,255,0.05)"/>' +
            '<rect x="55" y="26" width="10" height="8" rx="2" fill="rgba(59,130,246,0.2)"/>' +
          '</svg>';

      card.innerHTML =
        '<div class="band-image">' +
          bandImage +
        '</div>' +
        '<div class="band-info">' +
          '<h3 class="band-name">' + escapeHtml(band.label || band.name || '') + '</h3>' +
          '<p class="band-role">' + escapeHtml(band.role || '') + '</p>' +
          '<p class="band-desc">' + escapeHtml(band.desc || band.description || '').replace(/\n/g, '<br>') + '</p>' +
          '<div class="band-links">' + linksHTML + '</div>' +
        '</div>';

      container.appendChild(card);
    });

    setTimeout(observeReveals, 100);
  }

  /* ========== VIDEOS ========== */
  function renderVideos() {
    var videos = S.videos || [];
    var grid = document.getElementById('videos-grid');
    var moreWrap = document.getElementById('videos-more');
    if (!grid) return;
    grid.innerHTML = '';

    var platformColors = {
      'Bilibili': '#FB7299',
      'bilibili': '#FB7299',
      '抖音': '#010101',
      'douyin': '#010101',
      '小红书': '#FF2442',
      'xiaohongshu': '#FF2442',
      'YouTube': '#FF0000',
      'youtube': '#FF0000',
      '视频号': '#07C160',
      'weibo': '#E6162D'
    };

    var isMobile = window.innerWidth <= 900;
    var visibleVideos = isMobile ? videos.slice(0, 3) : videos;

    visibleVideos.forEach(function (video) {
      var card = document.createElement('div');
      card.className = 'video-card reveal';
      card.setAttribute('data-reveal', 'up');

      var accentColor = platformColors[video.platform] || '#3B82F6';

      var linksHTML = '';
      (video.links || []).forEach(function (link) {
        var iconSvg = getPlatformIcon(link.icon);
        linksHTML += '<a href="' + (link.url || '#') + '" class="video-link" target="_blank" rel="noopener">' +
          (link.logo ? '<span class="link-icon link-icon--image"><img src="' + escapeHtml(link.logo) + '" alt=""></span>' : (iconSvg ? '<span class="link-icon">' + iconSvg + '</span>' : '')) +
          '<span>' + escapeHtml(link.label || '观看') + '</span></a>';
      });

      var coverHTML = video.cover
        ? '<img src="' + escapeHtml(video.cover) + '" alt="' + escapeHtml(video.title || '') + '" loading="lazy" decoding="async">'
        : '<div class="video-cover-bg" style="background:linear-gradient(135deg, ' + accentColor + '22, var(--bg-surface));">' +
            '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" width="80" height="80" opacity="0.3">' +
              '<circle cx="30" cy="30" r="28" fill="none" stroke="' + accentColor + '" stroke-width="1"/>' +
              '<polygon points="25,20 42,30 25,40" fill="' + accentColor + '" opacity="0.6"/>' +
            '</svg>' +
          '</div>';

      card.innerHTML =
        '<div class="video-cover">' +
          coverHTML +
          '<div class="video-play-icon"></div>' +
          '<span class="video-platform">' + escapeHtml(video.platform || '') + '</span>' +
        '</div>' +
        '<div class="video-info">' +
          '<h3 class="video-title">' + escapeHtml(video.title || '') + '</h3>' +
          '<p class="video-desc">' + escapeHtml(video.desc || video.description || '') + '</p>' +
          '<p class="video-metrics">' + escapeHtml(video.metrics || '') + '</p>' +
          '<div class="video-links">' + linksHTML + '</div>' +
        '</div>';

      var firstUrl = video.links && video.links[0] && video.links[0].url;
      if (firstUrl && firstUrl !== '#') {
        var cover = card.querySelector('.video-cover');
        cover.setAttribute('role', 'link');
        cover.setAttribute('tabindex', '0');
        cover.addEventListener('click', function () {
          window.open(firstUrl, '_blank', 'noopener');
        });
        cover.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.open(firstUrl, '_blank', 'noopener');
          }
        });
      }

      grid.appendChild(card);
    });

    if (moreWrap) {
      moreWrap.style.display = 'none';
    }

    setTimeout(observeReveals, 100);
  }

  /* ========== SOCIAL ICONS ========== */
  function renderSocials() {
    var socials = S.socials || [];
    var container = document.getElementById('social-icons');
    if (!container) return;
    container.innerHTML = '';

    var iconMap = {
      'bilibili': '🎬',
      'douyin': '🎵',
      'xiaohongshu': '📕',
      'youtube': '▶️',
      'wechat': '💬',
      'weibo': '📢',
      'netease': '🎧',
      'qqmusic': '🎶',
      'instagram': '📷',
      'twitter': '🐦',
      'spotify': '🎸'
    };

    socials.forEach(function (social) {
      var btn = document.createElement('button');
      var hasQr = social.hasQr || false;
      btn.className = 'social-btn' + (hasQr ? ' has-qr' : '');

      var iconKey = (social.icon || social.label || '').toLowerCase();
      var emoji = iconMap[iconKey] || '🔗';
      var iconHTML = social.logo
        ? '<span class="social-icon social-icon--image"><img src="' + escapeHtml(social.logo) + '" alt=""></span>'
        : '<span class="social-icon">' + emoji + '</span>';

      btn.innerHTML = iconHTML + '<span>' + escapeHtml(social.label || '') + '</span>';

      if (hasQr) {
        btn.addEventListener('click', function () {
          openQrModal(social.label || '', social.qrcode || '');
        });
      } else {
        btn.addEventListener('click', function () {
          window.open(social.url || '#', '_blank', 'noopener');
        });
      }

      container.appendChild(btn);
    });

    /* Render follow section QR code if configured */
    var contact = S.contact || {};
    var followQr = document.getElementById('follow-qr');
    var followQrImg = document.getElementById('follow-qr-img');
    if (followQr && followQrImg && contact.wechatQr) {
      followQrImg.src = contact.wechatQr;
      followQr.style.display = 'block';
    }
  }

  /* ========== QR MODAL ========== */
  function openQrModal(label, qrSrc) {
    var modal = document.getElementById('qr-modal');
    var labelEl = document.getElementById('qr-label');
    var qrImg = document.getElementById('qr-image');
    var fallback = document.getElementById('qr-fallback');
    if (!modal) return;
    labelEl.textContent = (label || '') + ' 二维码';
    if (qrImg && qrSrc) {
      qrImg.src = qrSrc;
      qrImg.style.display = 'block';
      if (fallback) fallback.style.display = 'none';
    } else if (qrImg) {
      qrImg.style.display = 'none';
      if (fallback) fallback.style.display = 'block';
    }
    modal.classList.add('active');
  }

  function closeQrModal() {
    var modal = document.getElementById('qr-modal');
    if (modal) modal.classList.remove('active');
  }

  document.querySelector('.qr-close')?.addEventListener('click', closeQrModal);
  document.querySelector('.qr-modal-bg')?.addEventListener('click', closeQrModal);

  /* ========== NAVIGATION ========== */
  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');

    /* Scroll effect */
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });

    /* Mobile toggle */
    if (toggle && links) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggle.classList.toggle('active');
        links.classList.toggle('active');
      });

      /* Close on link click */
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          toggle.classList.remove('active');
          links.classList.remove('active');
        });
      });

      /* Close when clicking outside */
      document.addEventListener('click', function (e) {
        if (links.classList.contains('active') && !links.contains(e.target) && !toggle.contains(e.target)) {
          toggle.classList.remove('active');
          links.classList.remove('active');
        }
      });
    }
  }

  /* ========== REVEAL ANIMATIONS ========== */
  function observeReveals() {
    var reveals = document.querySelectorAll('.reveal:not(.visible)');

    if (!reveals.length) return;

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = parseInt(el.getAttribute('data-delay') || '0', 10);

            if (delay > 0) {
              setTimeout(function () {
                el.classList.add('visible');
              }, delay * 100);
            } else {
              el.classList.add('visible');
            }

            /* Stagger children */
            if (el.getAttribute('data-reveal') === 'stagger-up') {
              var children = el.children;
              for (var i = 0; i < children.length; i++) {
                children[i].style.animationDelay = (i * 0.1 + delay * 0.1) + 's';
                children[i].style.opacity = '0';
                children[i].style.animation = 'staggerItem 0.6s cubic-bezier(0.19, 1, 0.22, 1) forwards';
                children[i].style.animationDelay = (i * 0.1 + delay * 0.1) + 's';
              }
            }

            observer.unobserve(el);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });

      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      /* Fallback: show all */
      reveals.forEach(function (el) {
        el.classList.add('visible');
      });
    }
  }

  /* ========== ACTIVE NAV LINK ========== */
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a');

    if (!sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + id) {
              link.style.color = 'var(--accent-blue)';
            }
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ========== INIT ========== */
  function init() {
    applySEO();
    bindTexts();
    bindHeroButtons();
    renderConfiguredImages();
    renderAbout();
    renderStats();
    renderGallery();
    renderBands();
    renderVideos();
    renderSocials();
    initNav();
    observeReveals();
    initActiveNav();

    /* Handle resize for gallery and videos toggle */
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        handleGalleryResize();
        renderVideos();
      }, 250);
    });
  }

  /* Run when DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
