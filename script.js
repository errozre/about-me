    /* ════ DATA — EDIT THESE ════ */
    const LIKES = [
      { label: "Turtles",           emoji: "🐢" },
      { label: "ldshadowlady",      emoji: "▶️" },
      { label: "comics",            emoji: "🗯" },
      { label: "rain",              emoji: "🌧️" },
      { label: "sad movies",        emoji: "😔" },
      { label: "Fireworks",         emoji: "🎆" },
      { label: "manga/manhwa",      emoji: "📖" },
      { label: "games",             emoji: "🎮" },
      { label: "typology",          emoji: "✧₊⁺" },
      { label: "solitaire",         emoji: "🃏" },
      { label: "sumikko gurashi",   emoji: "🍀" },
      { label: "redpandas",         emoji: "🦊" },
      { label: "marine life",       emoji: "🪼" },
      { label: "clairo",            emoji: "🎶" },
      { label: "ghibli",            emoji: "🧸ྀི" },
      { label: "Music",             emoji: "🎧" },
      { label: "Musicals",          emoji: "🎭" },
    ];
    const DISLIKES = [
      { label: "humid weather",       emoji: "🌡️" },
      { label: "controlling people",  emoji: "🙅‍♀️" },
      { label: "coffee;p",            emoji: "☕️" },
      { label: "flies",               emoji: "🪰" },
      { label: "sports/running",      emoji: "🏃‍♀️" },
      { label: "closed mindedness",   emoji: "🔒" },
      { label: "chemistry!",          emoji: "🧪" },
      { label: "Veggie",              emoji: "🥦" },
    ];
    const CHARACTERS = [
      { name: "Reze (csm)",                   img: "./images/ch-1.png",  fallback: "🌸" },
      { name: "Hanako-kun (tbhk)",            img: "./images/ch-2.png",  fallback: "💜" },
      { name: "Han Sooyoung (orv)",           img: "./images/ch-3.png",  fallback: "🌟" },
      { name: "Mizi (alnstg)",                img: "./images/ch-4.png",  fallback: "🍬" },
      { name: "Ryuji (blue period)",          img: "./images/ch-5.png",  fallback: "🌷" },
      { name: "Teruhashi (saiki k)",          img: "./images/ch-6.png",  fallback: "✨" },
      { name: "Entrapta (she-ra)",            img: "./images/ch-7.png",  fallback: "🎀" },
      { name: "Shima Sousuke (skip loafer)", img: "./images/ch-8.png",  fallback: "💫" },
      { name: "Toga Himiko (mha)",            img: "./images/ch-9.png",  fallback: "🌙" },
      { name: "Himmel (frieren)",             img: "./images/ch-10.png", fallback: "🌙" },
    ];
    const INTERESTS = [
      { name: "Chainsaw Man", img: "./images/int-1.png", fallback: "🎨" },
      { name: "Omniscient Reader's Viewpoint", img: "./images/int-2.png", fallback: "🎮" },
      { name: "UNORDINARY", img: "./images/int-3.png", fallback: "🎵" },
      { name: "Toilet-bound Hanako-kun", img: "./images/int-4.png", fallback: "📖" },
      { name: "Bungo Stray Dogs", img: "./images/int-5.png", fallback: "🌿" },
      { name: "Saiki k", img: "./images/int-6.png", fallback: "🌿" },
      { name: "you and i are polar opposites!", img: "./images/int-7.png", fallback: "🌿" },
      { name: "Horimiya", img: "./images/int-8.png", fallback: "🌿" },
      { name: "Hilda", img: "./images/int-9.png", fallback: "🌿" },
      { name: "She:ra", img: "./images/int-10.png", fallback: "🌿" },
      { name: "Kipo", img: "./images/int-11.png", fallback: "🌿" },
      { name: "Sk8", img: "./images/int-12.png", fallback: "🌿" },
      { name: "Neon Genesis Evangelion", img: "./images/int-13.png", fallback: "🌿" },
      { name: "Wonder Egg Priority", img: "./images/int-14.png", fallback: "🌿" },
      { name: "Ena", img: "./images/int-15.png", fallback: "🌿" },
      { name: "vocaloid", img: "./images/int-16.png", fallback: "🌿" },
      { name: "Genshin", img: "./images/int-17.png", fallback: "🌿" },
      { name: "Angel Of Death", img: "./images/int-18.png", fallback: "🌿" },
      { name: "loud house", img: "./images/int-19.png", fallback: "🌿" },
      { name: "adventure time ", img: "./images/int-20.png", fallback: "🌿" },
      { name: "teen titans", img: "./images/int-21.png", fallback: "🌿" },
      { name: "alien stage", img: "./images/int-22.png", fallback: "🌿" },
      { name: "hamilton", img: "./images/int-23.png", fallback: "🌿" },
      { name: "skip & loafer", img: "./images/int-24.png", fallback: "🌿" },
      { name: "blue box", img: "./images/int-25.png", fallback: "🌿" },
      { name: "wotakoi", img: "./images/int-26.png", fallback: "🌿" },
      { name: "frieren", img: "./images/int-27.png", fallback: "🌿" },
      { name: "hermitcraft", img: "./images/int-28.png", fallback: "🌿" },
      { name: "tower of god", img: "./images/int-29.png", fallback: "🌿" },
    ];

    /* ════ TAGS ════ */
    function renderTags(id, items, type) {
      document.getElementById(id).innerHTML = items.map(t =>
        `<span class="tag tag-${type}">${t.emoji} ${t.label}</span>`
      ).join('');
    }
    renderTags('likes-tags',    LIKES,    'like');
    renderTags('dislikes-tags', DISLIKES, 'dislike');

    /* ════ SLIDER ════ */
    const sliderState = {};
    const VISIBLE = window.innerWidth <= 380 ? 1 : window.innerWidth <= 600 ? 2 : 3;

    function buildSlider(key, items) {
      const track = document.getElementById(`${key}-track`);
      track.innerHTML = items.map(item => `
        <div class="slide-card">
          <img src="${item.img}" alt="${item.name}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
          <div class="img-fallback" style="display:none;">${item.fallback}</div>
          <div class="slide-name">${item.name}</div>
        </div>`).join('');
      sliderState[key] = { index: 0, max: Math.max(0, items.length - VISIBLE), items };
      updateSlider(key);
    }

    function slide(key, dir) {
      const s = sliderState[key];
      s.index = Math.max(0, Math.min(s.max, s.index + dir));
      updateSlider(key);
    }

    function updateSlider(key) {
      const s     = sliderState[key];
      const track = document.getElementById(`${key}-track`);
      const card  = track.querySelector('.slide-card');
      if (!card) return;
      const cardW = card.offsetWidth + 16;
      track.style.transform = `translateX(-${s.index * cardW}px)`;
      document.getElementById(`${key}-prev`).classList.toggle('hidden', s.index === 0);
      document.getElementById(`${key}-next`).classList.toggle('hidden', s.index >= s.max);
    }

    buildSlider('chars',     CHARACTERS);
    buildSlider('interests', INTERESTS);

    /* ════ OC BUBBLE ════
       Add/remove greetings from this list freely! */
    const OC_GREETINGS = [
      "HELLAURRRR",
      "HAII !! 🌸",
      "OMGGG HAAIIII !!",
      "OMG HAIII !!",
      "Grrrrrr !! ",
      "HOW U DOINGG!!!!",
      "HAHDJDB!!!",
      "im awesomes:D",
      "YANFEIIIII!!",
      "AWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW!!",
    ];

    let bubbleTimer = null;
    function showOcBubble() {
      const bubble = document.getElementById('oc-bubble');
      const msg = OC_GREETINGS[Math.floor(Math.random() * OC_GREETINGS.length)];
      bubble.textContent = msg;
      bubble.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 2200);
    }

    /* ════ CURSOR + LONG TRAIL ════ */
    const cursor = document.getElementById('cursor');
    let lastTrail = 0;
    const trailColors = ['#f4a0bf','#d9b8f5','#e8709a','#c196e8','#f9c6d8','#b57ee8','#f7b0cc','#a78bdd'];
    const trailGlyphs = ['♥','♡','❤','💜','💗','💕','🌸','✦'];

    document.addEventListener('mousemove', e => {
      const mx = e.clientX, my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';

      const now = Date.now();
      if (now - lastTrail > 20) {
        lastTrail = now;
        spawnHeart(mx, my, 0);
        setTimeout(() => spawnHeart(mx + (Math.random()-0.5)*10, my + (Math.random()-0.5)*10, 1), 18);
        if (Math.random() > 0.4)
          setTimeout(() => spawnHeart(mx + (Math.random()-0.5)*16, my + (Math.random()-0.5)*16, 2), 36);
      }
    });

    function spawnHeart(x, y, wave) {
      const h = document.createElement('div');
      h.className = 'trail-heart';
      h.style.color    = trailColors[Math.floor(Math.random() * trailColors.length)];
      h.style.left     = x + 'px';
      h.style.top      = y + 'px';
      h.style.fontSize = (11 + Math.random() * 16 - wave * 3) + 'px';
      h.textContent    = trailGlyphs[Math.floor(Math.random() * trailGlyphs.length)];
      h.style.animationDuration = (1.4 + Math.random() * 0.6) + 's';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 2100);
    }