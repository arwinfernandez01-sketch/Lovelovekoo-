const typingTarget = document.getElementById("typing");
const messages = [
  "Happy Birthday, my love",
  "To the sweetest girl",
  "This is a little piece of my heart"
];

let messageIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = messages[messageIndex];
  typingTarget.textContent = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  if (!isDeleting && charIndex === current.length + 1) {
    isDeleting = true;
    setTimeout(typeLoop, 1200);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    messageIndex = (messageIndex + 1) % messages.length;
  }

  setTimeout(typeLoop, isDeleting ? 55 : 90);
}

typeLoop();

const startBtn = document.getElementById("startBtn");
const musicBtn = document.getElementById("musicBtn");
const giftMessage = document.getElementById("giftMessage");
const audio = document.getElementById("music");
const songButtons = document.querySelectorAll(".song-btn");
const revealLinks = document.querySelectorAll('.reveal-link');
const memoryCards = document.querySelectorAll('.memory-card');
const playlist = document.querySelector('.playlist');

let selectedSong = songButtons[0].dataset.song;
audio.src = selectedSong;
audio.load();

function playSong() {
  audio.src = selectedSong;
  audio.load();
  audio.play().catch(() => {
    musicBtn.textContent = "Tap to play 🎵";
  });
}

startBtn.addEventListener("click", () => {
  giftMessage.classList.remove("hidden");
  startBtn.textContent = "Opened 💖";
  startBtn.classList.add("success");
  playSong();
});

musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    audio.pause();
    musicBtn.textContent = "Play song 🎵";
  }
});

audio.addEventListener("play", () => {
  musicBtn.textContent = "Pause song ⏸️";
});

audio.addEventListener("pause", () => {
  musicBtn.textContent = "Play song 🎵";
});

audio.addEventListener("ended", () => {
  musicBtn.textContent = "Play song 🎵";
});

songButtons.forEach((button) => {
  button.addEventListener("click", () => {
    songButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    selectedSong = button.dataset.song;

    if (!audio.paused) {
      playSong();
    } else {
      audio.src = selectedSong;
      audio.load();
    }
  });
});

// Open a modal/lightbox when reveal links are clicked (hyperlink-style behavior)
const lightbox = document.getElementById('lightbox');
const lbClose = document.getElementById('lbClose');
const lbGallery = document.getElementById('lbGallery');
const lbTitle = document.getElementById('lbTitle');
const lbSongTitle = document.getElementById('lbSongTitle');
const lbPlay = document.getElementById('lbPlay');

function setAudioWithFallback(path) {
  audio.src = path;
  audio.load();
  audio.play().catch(() => {
    // try fallback to 'music/' path if available
    const parts = path.split('/');
    const filename = parts[parts.length-1];
    const fallback = 'music/' + filename;
    if (fallback !== path) {
      audio.src = fallback;
      audio.load();
      audio.play().catch(() => {
        // if still fails, try .vscode (final attempt)
        const fallback2 = '.vscode/' + filename;
        if (fallback2 !== path && fallback2 !== fallback) {
          audio.src = fallback2;
          audio.load();
          audio.play().catch(() => {
            console.warn('Audio could not be played from', path, fallback, fallback2);
          });
        }
      });
    }
  });
}

function openLightbox(category, song, titleText) {
  // populate gallery with images matching category
  lbGallery.innerHTML = '';
  const matching = Array.from(memoryCards).filter(card => {
    const cat = card.dataset.category || 'yanapics';
    return cat === category;
  });

  // if none matched and category is 'yanapics' show all with yanapics or no category
  if (matching.length === 0) {
    Array.from(memoryCards).forEach(card => {
      const img = card.querySelector('img');
      if (img) lbGallery.appendChild(img.cloneNode(true));
    });
  } else {
    matching.forEach(card => {
      const img = card.querySelector('img');
      if (img) lbGallery.appendChild(img.cloneNode(true));
    });
  }

  lbTitle.textContent = titleText || 'Memories';
  lbSongTitle.textContent = song ? ('Song: ' + (songButtons && songButtons.length ? (songButtons[0].dataset.title || '') : '')) : '';
  lightbox.classList.remove('hidden');
  lightbox.setAttribute('aria-hidden', 'false');

  if (song) setAudioWithFallback(song);
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightbox.setAttribute('aria-hidden', 'true');
  audio.pause();
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

lbPlay.addEventListener('click', () => {
  if (audio.paused) audio.play(); else audio.pause();
});

revealLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // allow default anchor behavior so URL updates (hyperlink-like)
    const target = link.dataset.target;
    const song = link.dataset.song;
    const titleText = link.textContent || 'Memories';
    openLightbox(target, song, titleText);
  });
});