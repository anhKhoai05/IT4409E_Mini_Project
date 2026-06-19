// main.js — điều khiển chuyển mục top và menu trên điện thoại.
// File nạp bằng defer nên DOM đã sẵn sàng khi đoạn này chạy.

'use strict';

// Đổi nội dung theo mục top: ẩn hết section rồi mở section được chọn.
function showSection(key) {
  const sections = document.querySelectorAll('.app-section');
  sections.forEach(function (sec) {
    sec.classList.add('w3-hide');
  });

  const target = document.getElementById('section-' + key);
  if (target) {
    target.classList.remove('w3-hide');
  }

  // tô đậm mục top đang chọn trên thanh menu
  const topLinks = document.querySelectorAll('.app-topbar [data-section]');
  topLinks.forEach(function (link) {
    link.classList.toggle('app-active', link.dataset.section === key);
  });

  // về đầu trang cho gọn rồi đóng menu top trên mobile
  window.scrollTo({ top: 0 });
  closeMobileTopNav();
}

// Mở/đóng menu top dạng xổ trên điện thoại.
function closeMobileTopNav() {
  const menu = document.getElementById('topNavMobile');
  const btn = document.getElementById('btnTopNav');
  if (menu) {
    menu.classList.add('w3-hide');
  }
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
  }
}

function toggleMobileTopNav() {
  const menu = document.getElementById('topNavMobile');
  const btn = document.getElementById('btnTopNav');
  const isOpen = !menu.classList.contains('w3-hide');
  menu.classList.toggle('w3-hide', isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));
}

// Gắn sự kiện cho mọi nút có data-section (cả menu top và menu mobile).
document.querySelectorAll('[data-section]').forEach(function (el) {
  el.addEventListener('click', function (event) {
    event.preventDefault();
    showSection(el.dataset.section);
  });
});

// Nút mở menu top trên điện thoại.
const btnTopNav = document.getElementById('btnTopNav');
if (btnTopNav) {
  btnTopNav.addEventListener('click', function (event) {
    event.preventDefault();
    toggleMobileTopNav();
  });
}

// Nút mở/đóng menu trái của từng section trên điện thoại.
document.querySelectorAll('[data-toggle-sidebar]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const subnav = btn.closest('.app-subnav');
    const opened = subnav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(opened));
  });
});

// Bấm một mục trong menu trái thì cuộn tới bài viết rồi đóng menu (mobile).
document.querySelectorAll('.app-subnav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const subnav = link.closest('.app-subnav');
    subnav.classList.remove('is-open');
  });
});

// Mặc định mở mục Trang chủ (logo) khi tải xong.
showSection('home');
