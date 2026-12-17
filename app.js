/* ============================================================
   SPROUTS AND LANDS — Interactive Website Logic
   ============================================================ */

(() => {
  'use strict';

  // ------------------------------------------------------------
  // 1. Ambient Floating Spores
  // ------------------------------------------------------------
  const sporesLayer = document.getElementById('spores-layer');
  if (sporesLayer) {
    const count = 16;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'spore';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.animationDuration = `${11 + Math.random() * 12}s`;
      dot.style.animationDelay = `${-Math.random() * 15}s`;
      dot.style.width = dot.style.height = `${4 + Math.random() * 5}px`;
      sporesLayer.appendChild(dot);
    }
  }

  // ------------------------------------------------------------
  // 2. Mobile Navigation Toggle
  // ------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------
  // 3. Hero Artwork Carousel
  // ------------------------------------------------------------
  const heroSlides = document.querySelectorAll('.hero-bg-img');
  const slideDots = document.querySelectorAll('.slide-dot');
  let currentHeroSlide = 0;
  let heroTimer = null;

  function setHeroSlide(index) {
    currentHeroSlide = index % heroSlides.length;
    heroSlides.forEach((img, i) => img.classList.toggle('active', i === currentHeroSlide));
    slideDots.forEach((dot, i) => dot.classList.toggle('active', i === currentHeroSlide));
  }

  function startHeroAutoplay() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      setHeroSlide(currentHeroSlide + 1);
    }, 6000);
  }

  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      setHeroSlide(idx);
      startHeroAutoplay();
    });
  });

  if (heroSlides.length > 0) startHeroAutoplay();

  // ------------------------------------------------------------
  // 4. Interactive Character Showcase
  // ------------------------------------------------------------
  const CHARACTERS = {
    pink: {
      name: 'Pink (Lily)',
      colorName: 'Pink',
      dotColor: '#e57998',
      role: 'Gentle Sprout Keeper',
      task: 'Watering & Nurturing',
      desc: 'Cheerful, warm-hearted, and always carrying her favorite wooden watering can. Pink has a knack for coaxing shy buds to bloom with a single drop of morning dew.',
      quotes: [
        '"Let\'s water the seedlings together!"',
        '"Every tiny sprout deserves a little kindness."',
        '"Look! A fresh leaf just unfurled!"'
      ]
    },
    lightblue: {
      name: 'Light Blue (Bob)',
      colorName: 'Light Blue',
      dotColor: '#6eb3d6',
      role: 'Meadow Builder & Gatherer',
      task: 'Crafting & Building',
      desc: 'Calm, dependable, and handy with a woven basket or hammer. Light Blue loves designing cozy Sprout Nurseries and placing stone paths beside clear streams.',
      quotes: [
        '"I brought fresh seeds for the new garden!"',
        '"A cozy nursery makes every sprout feel at home."',
        '"Let\'s build a wooden bench by the river!"'
      ]
    },
    black: {
      name: 'Black (Bat)',
      colorName: 'Black',
      dotColor: '#2b2d3c',
      role: 'Twilight Star Scout',
      task: 'Spore & Mushroom Foraging',
      desc: 'Curious and quietly brave with bright glowing eyes. Black thrives during starry twilights, discovering luminous mushrooms and rare Moon Blooms hidden in deep groves.',
      quotes: [
        '"See how the star spores shimmer at dusk!"',
        '"Quiet trails hide the brightest mushrooms."',
        '"Follow my bell if the grove gets misty!"'
      ]
    },
    yellow: {
      name: 'Yellow (Honey)',
      colorName: 'Yellow',
      dotColor: '#f2c14e',
      role: 'Sunlit Harvester',
      task: 'Planting Sun Sprouts',
      desc: 'Full of sunny energy and endless optimism! Yellow is always first out in the golden fields with a trowel in paw, ready to plant rare Sun Sprouts.',
      quotes: [
        '"Sun Sprouts are glowing — ready to harvest!"',
        '"Nothing beats warm soil and a bright morning!"',
        '"Let\'s fill the whole valley with golden blooms!"'
      ]
    },
    rainbow: {
      name: 'Rainbow (Twinkle)',
      colorName: 'Rainbow',
      dotColor: 'linear-gradient(135deg, #ff5e7e, #ffd166, #6ecbff, #b388ff)',
      role: 'Lantern & Magic Guide',
      task: 'Lantern Walks & Events',
      desc: 'Playful, whimsical, and shimmering with every color of the meadow. Rainbow leads twilight lantern gatherings and brings extra magic to community sprout quests.',
      quotes: [
        '"Follow the lantern glow — adventure awaits!"',
        '"Together we can make the whole meadow sparkle!"',
        '"Twilight is my favorite time to explore!"'
      ]
    }
  };

  let activeChar = 'pink';
  let activePose = 'front';
  let isWalking = false;
  let isFlipped = false;
  let walkFrameInterval = null;
  let walkFrameToggle = false;
  let quoteIndex = 0;

  const stageSprite = document.getElementById('stage-sprite');
  const stageSpriteWrap = document.getElementById('stage-sprite-wrap');
  const stageSpeech = document.getElementById('stage-speech');
  const sparklesBurst = document.getElementById('sparkles-burst');
  const bioDot = document.getElementById('bio-dot');
  const bioName = document.getElementById('bio-name');
  const bioRole = document.getElementById('bio-role');
  const bioDesc = document.getElementById('bio-desc');
  const bioColorName = document.getElementById('bio-color-name');
  const bioTask = document.getElementById('bio-task');
  const poseButtons = document.querySelectorAll('.pose-btn');
  const charCards = document.querySelectorAll('.char-card');
  const toggleWalkBtn = document.getElementById('toggle-walk-btn');
  const flipDirBtn = document.getElementById('flip-dir-btn');
  const cheerBtn = document.getElementById('cheer-btn');

  function updateStageSprite() {
    if (!stageSprite) return;
    const poseToShow = isWalking ? (walkFrameToggle ? 'walk' : 'side') : activePose;
    stageSprite.src = `assets/characters/${activeChar}-${poseToShow}.png`;
    stageSprite.alt = `${CHARACTERS[activeChar].name} (${poseToShow} view)`;
    stageSprite.classList.toggle('flipped', isFlipped);
  }

  function selectCharacter(slug) {
    if (!CHARACTERS[slug]) return;
    activeChar = slug;
    quoteIndex = 0;
    const data = CHARACTERS[slug];

    charCards.forEach((c) => c.classList.toggle('active', c.dataset.char === slug));
    bioDot.style.background = data.dotColor;
    bioName.textContent = data.name;
    bioRole.textContent = data.role;
    bioDesc.textContent = data.desc;
    bioColorName.textContent = data.colorName;
    bioTask.textContent = data.task;
    stageSpeech.textContent = data.quotes[0];

    updateStageSprite();
  }

  function triggerCheer() {
    if (!stageSprite || !sparklesBurst) return;
    const quotes = CHARACTERS[activeChar].quotes;
    quoteIndex = (quoteIndex + 1) % quotes.length;
    stageSpeech.textContent = quotes[quoteIndex];

    stageSprite.classList.remove('cheering');
    void stageSprite.offsetWidth;
    stageSprite.classList.add('cheering');

    const symbols = ['♥', '✦', '✿', '★'];
    for (let i = 0; i < 6; i++) {
      const span = document.createElement('span');
      span.className = 'burst-heart';
      span.textContent = symbols[i % symbols.length];
      span.style.color = i % 2 === 0 ? '#ff6b8b' : '#ffd166';
      span.style.setProperty('--tx', `${(Math.random() - 0.5) * 90}px`);
      sparklesBurst.appendChild(span);
      setTimeout(() => span.remove(), 850);
    }
  }

  function setWalking(enabled) {
    isWalking = enabled;
    toggleWalkBtn.classList.toggle('active', enabled);
    toggleWalkBtn.setAttribute('aria-pressed', String(enabled));
    toggleWalkBtn.innerHTML = enabled
      ? '<span class="btn-icon">❚❚</span> Stop Walking'
      : '<span class="btn-icon">▶</span> Walk Animation';

    stageSpriteWrap.classList.toggle('walking', enabled);

    if (walkFrameInterval) {
      clearInterval(walkFrameInterval);
      walkFrameInterval = null;
    }

    if (enabled) {
      walkFrameInterval = setInterval(() => {
        walkFrameToggle = !walkFrameToggle;
        updateStageSprite();
      }, 260);
    } else {
      updateStageSprite();
    }
  }

  charCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectCharacter(card.dataset.char);
      triggerCheer();
    });
  });

  poseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isWalking) setWalking(false);
      activePose = btn.dataset.pose;
      poseButtons.forEach((b) => b.classList.toggle('active', b === btn));
      updateStageSprite();
    });
  });

  if (toggleWalkBtn) {
    toggleWalkBtn.addEventListener('click', () => setWalking(!isWalking));
  }

  if (flipDirBtn) {
    flipDirBtn.addEventListener('click', () => {
      isFlipped = !isFlipped;
      updateStageSprite();
    });
  }

  if (cheerBtn) {
    cheerBtn.addEventListener('click', triggerCheer);
  }

  if (stageSpriteWrap) {
    stageSpriteWrap.addEventListener('click', triggerCheer);
    stageSpriteWrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerCheer();
      }
    });
  }

  // ------------------------------------------------------------
  // 5. Environments Showcase
  // ------------------------------------------------------------
  const ENVIRONMENTS = [
    {
      img: 'assets/environments/env-1.webp',
      badge: 'Morning Breeze',
      title: 'Sunlit Meadow & Lantern Oak',
      desc: 'Rolling green hills, a gentle stone-lined creek, and the ancient Lantern Oak where every adventure begins.'
    },
    {
      img: 'assets/environments/env-2.webp',
      badge: 'Crescent Twilight',
      title: 'Starlight Grove',
      desc: 'Canopy rope bridges, glowing blue mushrooms, and firefly-lit sprout beds under a peaceful crescent moon.'
    },
    {
      img: 'assets/environments/env-3.webp',
      badge: 'Golden Afternoon',
      title: 'Windmill Terraces',
      desc: 'Sun-drenched hillside farms, turning waterwheels, and wooden bridges spanning crystal-clear irrigation streams.'
    },
    {
      img: 'assets/environments/env-4.webp',
      badge: 'Evening Glow',
      title: 'Moonlit Willow Lake',
      desc: 'A tranquil lakeside dock, distant waterfalls, and a lantern-draped weeping willow reflecting the twilight sky.'
    }
  ];

  const envMainImg = document.getElementById('env-main-img');
  const envBadge = document.getElementById('env-badge');
  const envTitle = document.getElementById('env-title');
  const envDesc = document.getElementById('env-desc');
  const envTabs = document.querySelectorAll('.env-tab');

  envTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.env);
      const env = ENVIRONMENTS[idx];
      if (!env) return;

      envTabs.forEach((t, i) => {
        t.classList.toggle('active', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });

      envMainImg.style.opacity = '0.35';
      setTimeout(() => {
        envMainImg.src = env.img;
        envMainImg.alt = env.title;
        envBadge.textContent = env.badge;
        envTitle.textContent = env.title;
        envDesc.textContent = env.desc;
        envMainImg.style.opacity = '1';
      }, 140);
    });
  });

  // ------------------------------------------------------------
  // 6. Gameplay Gallery Lightbox
  // ------------------------------------------------------------
  const GAMEPLAY_ITEMS = [
    {
      img: 'assets/gameplay/gameplay-1.webp',
      title: 'Water & Nurture',
      desc: 'Tap to water sprouting seedlings alongside Pink and Light Blue as your garden comes to life.'
    },
    {
      img: 'assets/gameplay/gameplay-2.webp',
      title: 'Seed Selection',
      desc: 'Choose from Green Sprouts, rare Sun Sprouts, and epic Moon Blooms to cultivate across your plots.'
    },
    {
      img: 'assets/gameplay/gameplay-3.webp',
      title: 'Twilight Gathering',
      desc: 'Join Rainbow and Black under lantern-lit trees to collect star spores and complete community goals.'
    },
    {
      img: 'assets/gameplay/gameplay-4.webp',
      title: 'Build & Decorate',
      desc: 'Unlock new land and construct cozy Sprout Nurseries, garden wells, stone paths, and wooden benches.'
    }
  ];

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbCounter = document.getElementById('lb-counter');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const gameplayCards = document.querySelectorAll('.gameplay-card');

  let currentGpIndex = 0;

  function renderLightbox() {
    const item = GAMEPLAY_ITEMS[currentGpIndex];
    if (!item) return;
    lbImg.src = item.img;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbCounter.textContent = `${currentGpIndex + 1} / ${GAMEPLAY_ITEMS.length}`;
  }

  function openLightbox(index) {
    currentGpIndex = index;
    renderLightbox();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  gameplayCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.gp)));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      currentGpIndex = (currentGpIndex - 1 + GAMEPLAY_ITEMS.length) % GAMEPLAY_ITEMS.length;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', () => {
      currentGpIndex = (currentGpIndex + 1) % GAMEPLAY_ITEMS.length;
      renderLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      currentGpIndex = (currentGpIndex - 1 + GAMEPLAY_ITEMS.length) % GAMEPLAY_ITEMS.length;
      renderLightbox();
    }
    if (e.key === 'ArrowRight') {
      currentGpIndex = (currentGpIndex + 1) % GAMEPLAY_ITEMS.length;
      renderLightbox();
    }
  });

  // ------------------------------------------------------------
  // 7. Pre-booking System (localStorage)
  // ------------------------------------------------------------
  const STORAGE_KEY = 'sprouts_and_lands_bookings_v1';

  const tabNewBtn = document.getElementById('tab-new-booking');
  const tabLookupBtn = document.getElementById('tab-lookup-booking');
  const panelNew = document.getElementById('panel-new-booking');
  const panelLookup = document.getElementById('panel-lookup-booking');

  const prebookForm = document.getElementById('prebook-form');
  const pbName = document.getElementById('pb-name');
  const pbEmail = document.getElementById('pb-email');
  const errName = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const errPlatform = document.getElementById('err-platform');

  const confCard = document.getElementById('confirmation-card');
  const confBookingId = document.getElementById('conf-booking-id');
  const confDetails = document.getElementById('conf-details');
  const copyBidBtn = document.getElementById('copy-bid-btn');
  const bookAnotherBtn = document.getElementById('book-another-btn');
  const gotoLookupBtn = document.getElementById('goto-lookup-btn');

  const lookupForm = document.getElementById('lookup-form');
  const lookupInput = document.getElementById('lookup-id-input');
  const errLookup = document.getElementById('err-lookup');
  const lookupResult = document.getElementById('lookup-result');
  const recentList = document.getElementById('recent-list');

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function generateBookingId(existing) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = '';
    do {
      let suffix = '';
      for (let i = 0; i < 4; i++) {
        suffix += chars[Math.floor(Math.random() * chars.length)];
      }
      id = `SAL-2027-${suffix}`;
    } while (existing.some((b) => b.id === id));
    return id;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
    } catch {
      return iso;
    }
  }

  function switchPrebookTab(mode) {
    const isNew = mode === 'new';
    tabNewBtn.classList.toggle('active', isNew);
    tabLookupBtn.classList.toggle('active', !isNew);
    tabNewBtn.setAttribute('aria-selected', String(isNew));
    tabLookupBtn.setAttribute('aria-selected', String(!isNew));
    panelNew.classList.toggle('hidden', !isNew);
    panelLookup.classList.toggle('hidden', isNew);
    if (!isNew) renderRecentBookings();
  }

  tabNewBtn.addEventListener('click', () => switchPrebookTab('new'));
  tabLookupBtn.addEventListener('click', () => switchPrebookTab('lookup'));

  function renderBookingDetailsList(record) {
    return `
      <div><dt>Full Name</dt><dd>${escapeHtml(record.fullName)}</dd></div>
      <div><dt>Email Address</dt><dd>${escapeHtml(record.email)}</dd></div>
      <div><dt>Preferred Platform</dt><dd>${escapeHtml(record.platform)}</dd></div>
      <div><dt>Edition / Price</dt><dd>Standard Edition (Free)</dd></div>
      <div><dt>Release Date</dt><dd>24 Feb 2027, 3:30 PM IST</dd></div>
      <div><dt>Booked On</dt><dd>${escapeHtml(formatDate(record.createdAt))}</dd></div>
    `;
  }

  if (prebookForm) {
    prebookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      errName.textContent = '';
      errEmail.textContent = '';
      errPlatform.textContent = '';

      const fullName = pbName.value.trim();
      const email = pbEmail.value.trim();
      const selectedPlatform = prebookForm.querySelector('input[name="platform"]:checked');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let valid = true;
      if (fullName.length < 2) {
        errName.textContent = 'Please enter your full name (at least 2 characters).';
        valid = false;
      }
      if (!emailRegex.test(email)) {
        errEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (!selectedPlatform) {
        errPlatform.textContent = 'Please choose Steam or Epic Games Store.';
        valid = false;
      }

      if (!valid) return;

      const bookings = loadBookings();
      const bookingId = generateBookingId(bookings);
      const record = {
        id: bookingId,
        fullName,
        email,
        platform: selectedPlatform.value,
        price: 'Free',
        createdAt: new Date().toISOString()
      };

      bookings.unshift(record);
      saveBookings(bookings);

      confBookingId.textContent = bookingId;
      confDetails.innerHTML = renderBookingDetailsList(record);
      prebookForm.classList.add('hidden');
      confCard.classList.remove('hidden');
      renderRecentBookings();
    });
  }

  if (copyBidBtn) {
    copyBidBtn.addEventListener('click', async () => {
      const idText = confBookingId.textContent;
      try {
        await navigator.clipboard.writeText(idText);
        copyBidBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBidBtn.textContent = 'Copy ID';
        }, 1800);
      } catch {
        copyBidBtn.textContent = idText;
      }
    });
  }

  if (bookAnotherBtn) {
    bookAnotherBtn.addEventListener('click', () => {
      prebookForm.reset();
      confCard.classList.add('hidden');
      prebookForm.classList.remove('hidden');
    });
  }

  if (gotoLookupBtn) {
    gotoLookupBtn.addEventListener('click', () => {
      switchPrebookTab('lookup');
      lookupInput.value = confBookingId.textContent;
      findAndDisplayBooking(confBookingId.textContent);
    });
  }

  function findAndDisplayBooking(rawId) {
    errLookup.textContent = '';
    const query = rawId.trim().toUpperCase();
    if (!query) {
      errLookup.textContent = 'Please enter a Booking Reference ID (e.g. SAL-2027-XXXX).';
      lookupResult.classList.add('hidden');
      return;
    }

    const bookings = loadBookings();
    const match = bookings.find((b) => b.id.toUpperCase() === query);

    if (!match) {
      errLookup.textContent = `No booking found with ID "${query}" in this browser's local storage.`;
      lookupResult.classList.add('hidden');
      return;
    }

    lookupResult.innerHTML = `
      <div class="conf-badge">Booking Found • ${escapeHtml(match.id)}</div>
      <dl class="conf-details" style="margin-top:0.85rem; margin-bottom:0;">
        ${renderBookingDetailsList(match)}
      </dl>
    `;
    lookupResult.classList.remove('hidden');
  }

  if (lookupForm) {
    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      findAndDisplayBooking(lookupInput.value);
    });
  }

  function renderRecentBookings() {
    if (!recentList) return;
    const bookings = loadBookings();
    if (bookings.length === 0) {
      recentList.innerHTML = '<p class="empty-recent">No pre-bookings saved in this browser yet.</p>';
      return;
    }

    recentList.innerHTML = bookings
      .slice(0, 6)
      .map(
        (b) => `
        <div class="recent-item">
          <div>
            <strong>${escapeHtml(b.id)}</strong> — ${escapeHtml(b.fullName)} (${escapeHtml(b.platform)})
          </div>
          <button type="button" data-view-id="${escapeHtml(b.id)}">View</button>
        </div>
      `
      )
      .join('');

    recentList.querySelectorAll('button[data-view-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.viewId;
        lookupInput.value = id;
        findAndDisplayBooking(id);
      });
    });
  }

  renderRecentBookings();

  // ------------------------------------------------------------
  // 8. Live Release Countdown (24 Feb 2027, 3:30 PM IST)
  // ------------------------------------------------------------
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const releaseTarget = new Date('2027-02-24T15:30:00+05:30').getTime();

  function updateCountdown() {
    const diff = releaseTarget - Date.now();
    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }

  if (cdDays) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
})();
