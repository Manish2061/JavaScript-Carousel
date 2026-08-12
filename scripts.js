const prev = document.querySelector('.js-prev');
const next = document.querySelector('.js-next');
const wrap = document.querySelector('.js-img-container');
const imgs = document.querySelectorAll('.js-img-container img');
let idx = 0;

function showImg() {
  if (idx >= 3) idx = 0;
  if (idx < 0) idx = imgs.length - 1;

  wrap.style.transform = `translateX(-${idx * 100}%)`;
}

prev.addEventListener('click', () => {
  idx--;
  showImg();
});

next.addEventListener('click', () => {
  idx++;
  showImg();
});