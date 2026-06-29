const portfolioItems = [
  {
    title: 'OC´s',
    desc: 'Character design com paleta dramática e pose impactante.',
    cat: 'Character Design',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Fanarts',
    desc: 'Retrato com iluminação azul e contraste forte.',
    cat: 'Portraits',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Reference Sheet',
    desc: 'Personagem completo com composição elegante.',
    cat: 'Full Body',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'All Body Character',
    desc: 'Ficha visual com detalhes e variações de expressão.',
    cat: 'Reference Sheets',
    img: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Icons',
    desc: 'Fanart com energia e acabamento cinematográfico.',
    cat: 'Fanarts',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
  },
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxCat = document.getElementById('lightboxCat');
const loader = document.getElementById('loader');
const toTop = document.getElementById('toTop');
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('navMenu');

function renderGallery(filter = 'all') {
  const items = portfolioItems.filter(item => filter === 'all' || item.cat === filter);

  gallery.innerHTML = items.map((item, index) => `
    <article class="gallery__item card" tabindex="0" data-index="${index}">
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="gallery__info">
        <strong>${item.title}</strong>
        <p>${item.cat}</p>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.gallery__item').forEach((el, idx) => {
    const item = items[idx];

    const open = () => {
      lightboxImg.src = item.img;
      lightboxImg.alt = item.title;
      lightboxTitle.textContent = item.title;
      lightboxDesc.textContent = item.desc;
      lightboxCat.textContent = item.cat;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    };

    el.addEventListener('click', open);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

renderGallery();

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

document.querySelector('.lightbox__close').addEventListener('click', () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

navMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navMenu.classList.remove('open'));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const slides = document.querySelector('.carousel__track');
const images = [...slides.children];
const dotsWrap = document.querySelector('.carousel__dots');
let current = 0;

function showSlide(n) {
  current = (n + images.length) % images.length;
  slides.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

images.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.ariaLabel = `Ir para slide ${i + 1}`;
  d.addEventListener('click', () => showSlide(i));
  dotsWrap.appendChild(d);
});

document.querySelector('.carousel__btn--prev').addEventListener('click', () => showSlide(current - 1));
document.querySelector('.carousel__btn--next').addEventListener('click', () => showSlide(current + 1));
setInterval(() => showSlide(current + 1), 5000);

window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 500);
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hide'), 300);
});