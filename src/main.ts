import './style.css';
import monkeyMusicImg from './assets/monkey-music.jpg';
import { bandcamps } from './bandcamps';
import { albums } from './albums';

const space = new Array(80).fill(' ').join('');
const marqueeText = `
  Thank you for visiting my Web-Site!${space}
  I hope you enjoyed it.${space}
  I am working on more music all the time. Even as we speak now${space}
  If you enjoy my music or would like to work together, I would like to hear from you :º)${space}
  Also reach out if you would like to suggest music for me to listen to. That kind of thing makes me happy${space}
  ╰( ͡ ° ͜ʖ ͡° )つ──☆*:・ﾟ
`;

const animateBumpyText = (text: string) => {
  const chars = Array.from(text).map((char, index) => {
    const className = index % 2 === 0 ? 'bumpy' : 'bumpy-2';
    return `<span class="${className}">${char === ' ' ? '&nbsp;' : char}</span>`;
  });

  return chars.join('');
};

// The section heading lives in index.html; this only fills in the players.
const bandcampSection = () => {
  return bandcamps
    .map((item) => {
      return `<div class="bandcamp-wrapper">
        <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-popups" style="border: 0; margin: 0 auto; margin-top: 2rem; width: 100%; max-width: 600px; height: 120px;" src="${item.embedUrl}" seamless><a href="${item.albumUrl}">${item.embedTitle}</a></iframe>
      </div>`;
    })
    .join('');
};

const listeningSection = () => {
  const threeAlbums = albums
    .sort((a, b) => (Math.random() > 0.5 ? 1 : -1))
    .slice(0, 3);

  return threeAlbums
    .map((album) => {
      return `<li class="album-rec">
      <img src="${album.imgUrl}" width="160" height="160" onerror="this.onerror=null; this.src='${monkeyMusicImg}';" />
      <div class="album-info">
      <div class="title">${album.title}</div>
        <div class="artist">${album.artist}</div>
      </div>
    </li>`;
    })
    .join('');
};

document.querySelector<HTMLElement>('#bandcamp-list')!.innerHTML = bandcampSection();
document.querySelector<HTMLElement>('#album-list')!.innerHTML = listeningSection();
document.querySelector<HTMLElement>('#marquee')!.innerHTML = animateBumpyText(marqueeText);

const emailLink = document.getElementById('email-me')!;
emailLink.addEventListener('click', () => {
  alert(
    'My email is my full name @ gmail.com. Sorry for being annoying about this, just trying to reduce spam lol',
  );
});

const heroArea = document.querySelector<HTMLElement>('.hero-area')!;

let offsetPossible = 0;
const makeDePixel = (e: MouseEvent) => {
  if (window.innerWidth < 1000) {
    // Don't
    return;
  }

  const x = e.clientX;
  const y = e.clientY;

  const big = Math.random() > 0.8;
  const offsetXPos = Math.random() > 0.5;
  const offsetYPos = Math.random() > 0.5;
  const offsetX = Math.random() * offsetPossible * (offsetXPos ? 1 : -1);
  const offsetY = Math.random() * offsetPossible * (offsetYPos ? 1 : -1);

  const pixel = document.createElement('div');
  pixel.className = 'pixel';
  pixel.style.display = 'block';
  pixel.style.position = 'absolute';
  pixel.style.width = big ? '3px' : '2px';
  pixel.style.height = big ? '3px' : '2px';
  pixel.style.background = `rgb(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255})`;
  pixel.style.left = `${e.clientX + offsetX}px`;
  pixel.style.top = `${e.clientY + window.scrollY + offsetY}px`;

  document.body.appendChild(pixel);

  const movePixelInterval = setInterval(() => {
    const should2 = Math.random() > 0.7;
    const amt = Math.random() * 10;

    if (should2) {
      pixel.style.top = `${pixel.getBoundingClientRect().top + window.scrollY + amt}px`;
    }
  }, 500);

  setTimeout(() => {
    pixel.remove();
    clearInterval(movePixelInterval);
  }, 50000);
};

heroArea.addEventListener('mousemove', (e) => {
  const should = Math.random() > 0.9;
  offsetPossible = 0;

  if (!should) {
    return;
  }

  makeDePixel(e);
});

let pixelBloomInterval: ReturnType<typeof setInterval> | undefined;

heroArea.addEventListener('mousedown', (e) => {
  pixelBloomInterval = setInterval(() => {
    makeDePixel(e);
    offsetPossible += 1;
  }, 40);
});

document.addEventListener('mouseup', (e) => {
  offsetPossible = 0;
  clearInterval(pixelBloomInterval);
});

window.addEventListener('resize', (e) => {
  if (window.innerWidth < 1000) {
    Array.from(document.getElementsByClassName('pixel')).map((element) =>
      element.remove(),
    );
  }
});

const marqueeTrigger = document.querySelector('#marquee-trigger')!;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelector<HTMLMarqueeElement>('#marquee')!.start();
      observer.unobserve(entry.target);
    }
  });
});

observer.observe(marqueeTrigger);
