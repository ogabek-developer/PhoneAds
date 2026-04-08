// const API = 'https://myrealbotproject.onrender.com/api';
const API = 'http://localhost:5000/api';

// ═══════════ STATIC CHANNEL ═══════════
const STATIC_CHANNEL = '@testchannel_coderlab';

const TRANSLATIONS = {
  uz: {
    ads_title: "E'lonlar", ads_badge: "ta e'lon", my_ads_title: "Mening E'lonlarim",
    profile_title: "Profil", nav_ads: "E'lonlar", nav_my: "Mening", nav_profile: "Profil",
    loading: "Yuklanmoqda...", create_ad: "E'lon qo'shish", edit_ad: "E'lonni tahrirlash",
    label_name: "Nomi", label_price: "Narxi", label_currency: "Valyuta", label_model: "Model",
    label_condition: "Holati", label_desc: "Tavsif", label_image: "Rasm (1–3 ta)",
    upload_image: "Rasmlar tanlang (maks 3 ta)",
    label_ram: "RAM", label_rom: "ROM", label_region: "Viloyat",
    btn_create: "Yaratish", btn_save: "Saqlash", btn_send: "Yuborish",
    delete_title: "O'chirishni tasdiqlang",
    delete_desc: "Haqiqatan ham bu e'lonni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.",
    btn_yes: "Ha, o'chirish", btn_no: "Yo'q",
    share_title: "Kanalga yuborish",
    share_desc: "E'lon quyidagi kanalga yuboriladi:",
    edit_profile: "Profilni tahrirlash", label_fullname: "To'liq ism",
    success_created: "E'lon muvaffaqiyatli yaratildi!", success_updated: "E'lon yangilandi!",
    success_deleted: "E'lon o'chirildi!", 
    success_shared: "E'lon navbatga qo'shildi!",
    success_shared_direct: "E'lon kanalga yuborildi!",
    success_profile: "Profil yangilandi!",
    err_image: "Kamida 1 ta rasm yuklang", err_image_max: "Maksimal 3 ta rasm yuklash mumkin",
    err_fill: "Barcha maydonlarni to'ldiring",
    no_ads: "E'lonlar topilmadi", no_my_ads: "Sizda hali e'lon yo'q",
    days_ago: "kun oldin", today: "Bugun",
    ad_limit: "E'lon limiti:", registered: "Ro'yxatdan o'tgan:", last_seen: "Oxirgi faollik:",
    search_placeholder: "Nomi yoki model bo'yicha qidiring...", advanced_search: "Kengaytirilgan",
    all_regions: "Barcha viloyatlar", reset_btn: "Tozalash",
    all_conditions: "Barcha holatlar",
    all_items: "Barchasi",
    select_ram: "RAM tanlang",
    select_rom: "ROM tanlang",
    photos_selected: "ta rasm tanlandi",
    existing_photos: "ta mavjud rasm",
    cond_yangi: "Yangi", cond_ishlatilgan: "Ishlatilgan", cond_tiklangan: "Qisman tiklangan",
    back: "Orqaga",
    detail_condition: "Holati", detail_ram: "RAM", detail_rom: "ROM",
    detail_region: "Viloyat", detail_model: "Model", detail_desc: "Tavsif",
    detail_seller: "Sotuvchi ma'lumotlari",
    detail_posted: "E'lon sanasi", 
    other_ads: "O'xshash e'lonlar",
    similar_ads_title: "O'xshash modellar",
    detail_tg: "Telegram", detail_phone: "Telefon",
    share_channel_label: "Kanal:", share_send_btn: "Kanalga yuborish",
    detail_edit_btn: "Tahrirlash", detail_del_btn: "O'chirish",
    select_placeholder: "Tanlang",
    select_currency_usd: "USD ($)",
    select_currency_uzs: "UZS (so'm)",
    detail_views: "Ko'rishlar",
    share_queued: "E'lon navbatga qo'shildi",
    share_processing: "Yuborilmoqda, iltimos kuting...",
  },
  ru: {
    ads_title: "Объявления", ads_badge: "объявлений", my_ads_title: "Мои объявления",
    profile_title: "Профиль", nav_ads: "Объявления", nav_my: "Мои", nav_profile: "Профиль",
    loading: "Загрузка...", create_ad: "Добавить объявление", edit_ad: "Редактировать объявление",
    label_name: "Название", label_price: "Цена", label_currency: "Валюта", label_model: "Модель",
    label_condition: "Состояние", label_desc: "Описание", label_image: "Фото (1–3 шт)",
    upload_image: "Выберите фото (макс 3)",
    label_ram: "RAM", label_rom: "ROM", label_region: "Регион",
    btn_create: "Создать", btn_save: "Сохранить", btn_send: "Отправить",
    delete_title: "Подтвердите удаление",
    delete_desc: "Вы уверены, что хотите удалить это объявление? Это действие необратимо.",
    btn_yes: "Да, удалить", btn_no: "Нет",
    share_title: "Отправить в канал",
    share_desc: "Объявление будет отправлено в канал:",
    edit_profile: "Редактировать профиль", label_fullname: "Полное имя",
    success_created: "Объявление успешно создано!", success_updated: "Объявление обновлено!",
    success_deleted: "Объявление удалено!", 
    success_shared: "Объявление добавлено в очередь!",
    success_shared_direct: "Объявление отправлено в канал!",
    success_profile: "Профиль обновлён!",
    err_image: "Загрузите хотя бы 1 фото", err_image_max: "Максимум 3 фото",
    err_fill: "Заполните все поля",
    no_ads: "Объявления не найдены", no_my_ads: "У вас нет объявлений",
    days_ago: "дн. назад", today: "Сегодня",
    ad_limit: "Лимит объявлений:", registered: "Зарегистрирован:", last_seen: "Последняя активность:",
    search_placeholder: "Поиск по названию или модели...", advanced_search: "Расширенный",
    all_regions: "Все регионы", reset_btn: "Сбросить",
    all_conditions: "Все состояния",
    all_items: "Все",
    select_ram: "Выберите RAM",
    select_rom: "Выберите ROM",
    photos_selected: "фото выбрано",
    existing_photos: "существующих фото",
    cond_yangi: "Новый", cond_ishlatilgan: "Б/у", cond_tiklangan: "Восстановлен",
    back: "Назад",
    detail_condition: "Состояние", detail_ram: "RAM", detail_rom: "ROM",
    detail_region: "Регион", detail_model: "Модель", detail_desc: "Описание",
    detail_seller: "Информация о продавце",
    detail_posted: "Дата публикации", 
    other_ads: "Похожие объявления",
    similar_ads_title: "Похожие модели",
    detail_tg: "Telegram", detail_phone: "Телефон",
    share_channel_label: "Канал:", share_send_btn: "Отправить в канал",
    detail_edit_btn: "Редактировать", detail_del_btn: "Удалить",
    select_placeholder: "Выберите",
    select_currency_usd: "USD ($)",
    select_currency_uzs: "UZS (сум)",
    detail_views: "Просмотры",
    share_queued: "Объявление добавлено в очередь",
    share_processing: "Отправляется, пожалуйста подождите...",
  }
};

const CONDITIONS_UZ = [
  { value: 'yangi',            label: 'Yangi' },
  { value: 'ishlatilgan',      label: 'Ishlatilgan' },
  { value: 'qisman tiklangan', label: 'Qisman tiklangan' }
];
const CONDITIONS_RU = [
  { value: 'новый',             label: 'Новый' },
  { value: 'использованный',    label: 'Б/у' },
  { value: 'отремонтированный', label: 'Восстановлен' }
];

const RAM_OPTIONS = ['2GB','3GB','4GB','6GB','8GB','12GB','16GB'];
const ROM_OPTIONS = ['16GB','32GB','64GB','128GB','256GB','512GB','1TB'];

const REGIONS = [
  { value: 'Toshkent',           uz: "Toshkent",          ru: "Ташкент"         },
  { value: 'Andijon',            uz: "Andijon",            ru: "Андижан"         },
  { value: 'Fargona',            uz: "Farg'ona",           ru: "Фергана"         },
  { value: 'Namangan',           uz: "Namangan",           ru: "Наманган"        },
  { value: 'Samarqand',          uz: "Samarqand",          ru: "Самарканд"       },
  { value: 'Buxoro',             uz: "Buxoro",             ru: "Бухара"          },
  { value: 'Xorazm',             uz: "Xorazm",             ru: "Хорезм"          },
  { value: 'Qashqadaryo',        uz: "Qashqadaryo",        ru: "Кашкадарья"      },
  { value: 'Surxondaryo',        uz: "Surxondaryo",        ru: "Сурхандарья"     },
  { value: 'Jizzax',             uz: "Jizzax",             ru: "Джизак"          },
  { value: 'Sirdaryo',           uz: "Sirdaryo",           ru: "Сырдарья"        },
  { value: 'Navoiy',             uz: "Navoiy",             ru: "Навои"           },
  { value: "Qoraqalpog'iston",   uz: "Qoraqalpog'iston",   ru: "Каракалпакстан"  },
];

function getRegionLabel(value) {
  if (!value) return '';
  const r = REGIONS.find(r => r.value === value);
  if (!r) return value;
  return currentLang === 'ru' ? r.ru : r.uz;
}
function buildRegionOptions(selectedValue) {
  return REGIONS.map(r => {
    const label    = currentLang === 'ru' ? r.ru : r.uz;
    const selected = r.value === selectedValue ? 'selected' : '';
    return `<option value="${r.value}" ${selected}>${label}</option>`;
  }).join('');
}

function buildRamOptions(selectedValue) {
  const placeholder = `<option value="">${t('select_ram')}</option>`;
  const opts = RAM_OPTIONS.map(v =>
    `<option value="${v}" ${v === selectedValue ? 'selected' : ''}>${v}</option>`
  ).join('');
  return placeholder + opts;
}
function buildRomOptions(selectedValue) {
  const placeholder = `<option value="">${t('select_rom')}</option>`;
  const opts = ROM_OPTIONS.map(v =>
    `<option value="${v}" ${v === selectedValue ? 'selected' : ''}>${v}</option>`
  ).join('');
  return placeholder + opts;
}
function refreshRamSelect(selectedValue) {
  const sel = document.getElementById('f_ram');
  if (!sel) return;
  const current = selectedValue !== undefined ? selectedValue : sel.value;
  sel.innerHTML = buildRamOptions(current || '');
}
function refreshRomSelect(selectedValue) {
  const sel = document.getElementById('f_rom');
  if (!sel) return;
  const current = selectedValue !== undefined ? selectedValue : sel.value;
  sel.innerHTML = buildRomOptions(current || '');
}

const CONDITION_NORMALIZE_MAP = {
  'yangi': 'yangi', 'ishlatilgan': 'ishlatilgan',
  'qisman tiklangan': 'tiklangan', 'tiklangan': 'tiklangan',
  'новый': 'yangi', 'использованный': 'ishlatilgan',
  'б/у': 'ishlatilgan', 'отремонтированный': 'tiklangan', 'восстановлен': 'tiklangan'
};
const CONDITION_DATA = {
  yangi:       { uz: 'Yangi',            ru: 'Новый',        class: 'green'  },
  ishlatilgan: { uz: 'Ishlatilgan',      ru: 'Б/у',          class: 'yellow' },
  tiklangan:   { uz: 'Qisman tiklangan', ru: 'Восстановлен', class: 'blue'   }
};
function normalizeCondition(value) {
  if (!value) return '';
  return CONDITION_NORMALIZE_MAP[value.toLowerCase().trim()] || value;
}
function getConditionLabel(value) {
  const key = normalizeCondition(value);
  const data = CONDITION_DATA[key];
  if (!data) return value || '';
  return data[currentLang] || data.uz;
}
function getConditionClass(value) {
  const key = normalizeCondition(value);
  return CONDITION_DATA[key]?.class || 'yellow';
}

let currentLang    = 'uz';
let currentClient  = null;
let editingAdId    = null;
let deletingAdId   = null;
let sharingAdId    = null;
let allAdsCache    = [];
let advancedOpen   = false;
let selectedFiles  = [];
let existingUrls   = [];
let detailFromPage = 'elonlar';

const carouselTimers = {};
const touchState     = {};

// ═══════════ UTILS ═══════════
function t(key) { return (TRANSLATIONS[currentLang] || TRANSLATIONS.uz)[key] || key; }
function getConditions() { return currentLang === 'ru' ? CONDITIONS_RU : CONDITIONS_UZ; }

function applyTranslations() {
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t(key);
    else el.textContent = t(key);
  });
  const backLabel = document.getElementById('detailBackLabel');
  if (backLabel) backLabel.textContent = t('back');
  refreshRegionSelect();
  refreshRamSelect();
  refreshRomSelect();
  refreshConditionSelect();
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="ri-${type === 'success' ? 'checkbox-circle-line' : 'error-warning-line'}"></i>
    <span class="toast-msg">${msg}</span>
    <button class="toast-close" onclick="removeToast(this.parentElement)">
      <i class="ri-close-line"></i>
    </button>`;
  container.appendChild(toast);
  toast._timer = setTimeout(() => removeToast(toast), 4000);
}
function removeToast(toast) {
  clearTimeout(toast._timer);
  toast.classList.add('out');
  setTimeout(() => toast.remove(), 300);
}

function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

function timeAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  return diff === 0 ? t('today') : `${diff} ${t('days_ago')}`;
}
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'uz-UZ', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}
function formatPrice(price, currency) {
  return currency === 'usd'
    ? `$${Number(price).toLocaleString()}`
    : `${Number(price).toLocaleString()} so'm`;
}
function getPictures(ad) {
  const p = ad.goods_picture;
  if (Array.isArray(p) && p.length) return p;
  if (typeof p === 'string' && p.trim()) {
    try { const arr = JSON.parse(p); if (Array.isArray(arr) && arr.length) return arr; } catch {}
    return [p];
  }
  return ['https://via.placeholder.com/600x400?text=No+Image'];
}

// ⭐ VIEW TRACKING FUNKSIYASI
async function trackAdView(adId) {
  if (!currentClient || !currentClient.tg_id) return;
  
  try {
    const response = await fetch(`${API}/ads/view/${adId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: currentClient.tg_id })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('View tracked:', data.message);
    }
  } catch (err) {
    console.warn('View tracking error:', err);
  }
}

// ⭐ FORMAT VIEWS COUNT
function formatViews(count) {
  if (!count || count === 0) return '0';
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
}

// ⭐ LOAD SIMILAR ADS BY MODEL
async function loadSimilarAds(adId, model) {
  if (!model) return [];
  
  try {
    const res = await fetch(`${API}/ads/similar/${adId}/${encodeURIComponent(model)}`);
    if (!res.ok) return [];
    const ads = await res.json();
    return ads;
  } catch (err) {
    console.warn('Similar ads error:', err);
    return [];
  }
}

// ═══════════ REGION SELECT ═══════════
function refreshRegionSelect(selectedValue) {
  const sel = document.getElementById('f_region');
  if (!sel) return;
  const current = selectedValue !== undefined ? selectedValue : sel.value;
  sel.innerHTML = buildRegionOptions(current || REGIONS[0].value);
}

// ═══════════ CAROUSEL ═══════════
function buildCarousel(pictures, cardId) {
  if (pictures.length === 1) {
    return `
      <div class="carousel" id="carousel-${cardId}" data-index="0" data-count="1">
        <div class="carousel-track">
          <div class="carousel-slide">
            <img src="${pictures[0]}" alt="photo" loading="lazy" />
          </div>
        </div>
      </div>`;
  }
  const dots  = pictures.map((_, i) =>
    `<button class="c-dot ${i===0?'active':''}" onclick="goToSlide('${cardId}',${i},event)"></button>`
  ).join('');
  const slides = pictures.map(src =>
    `<div class="carousel-slide"><img src="${src}" alt="photo" loading="lazy" /></div>`
  ).join('');
  return `
    <div class="carousel" id="carousel-${cardId}" data-index="0" data-count="${pictures.length}"
         ontouchstart="cTouchStart(event,'${cardId}')" ontouchend="cTouchEnd(event,'${cardId}')">
      <div class="carousel-track">${slides}</div>
      <button class="c-arrow c-prev" onclick="carouselMove('${cardId}',-1,event)">
        <i class="ri-arrow-left-s-line"></i></button>
      <button class="c-arrow c-next" onclick="carouselMove('${cardId}',1,event)">
        <i class="ri-arrow-right-s-line"></i></button>
      <div class="c-dots">${dots}</div>
      <div class="c-counter">1/${pictures.length}</div>
    </div>`;
}
function getCarouselEls(cardId) {
  const wrap = document.getElementById(`carousel-${cardId}`);
  if (!wrap) return null;
  return {
    wrap, track: wrap.querySelector('.carousel-track'),
    dots: wrap.querySelectorAll('.c-dot'),
    counter: wrap.querySelector('.c-counter'),
    count: parseInt(wrap.dataset.count),
    index: parseInt(wrap.dataset.index)
  };
}
function setSlide(cardId, index) {
  const els = getCarouselEls(cardId); if (!els) return;
  index = ((index % els.count) + els.count) % els.count;
  els.wrap.dataset.index = index;
  els.track.style.transform = `translateX(-${index * 100}%)`;
  els.dots.forEach((d, i) => d.classList.toggle('active', i === index));
  if (els.counter) els.counter.textContent = `${index + 1}/${els.count}`;
}
function goToSlide(cardId, index, e) { e && e.stopPropagation(); resetCarouselTimer(cardId); setSlide(cardId, index); }
function carouselMove(cardId, dir, e) {
  e && e.stopPropagation();
  const els = getCarouselEls(cardId); if (!els) return;
  resetCarouselTimer(cardId); setSlide(cardId, els.index + dir);
}
function cTouchStart(e, cardId) { touchState[cardId] = { x: e.changedTouches[0].clientX }; }
function cTouchEnd(e, cardId) {
  const s = touchState[cardId]; if (!s) return;
  const dx = e.changedTouches[0].clientX - s.x;
  if (Math.abs(dx) > 40) {
    resetCarouselTimer(cardId);
    const els = getCarouselEls(cardId);
    if (els) setSlide(cardId, els.index + (dx < 0 ? 1 : -1));
  }
  delete touchState[cardId];
}
function startCarouselTimer(cardId) {
  const els = getCarouselEls(cardId); if (!els || els.count <= 1) return;
  carouselTimers[cardId] = setInterval(() => {
    const c = getCarouselEls(cardId); if (c) setSlide(cardId, c.index + 1);
  }, 5000);
}
function resetCarouselTimer(cardId) { clearInterval(carouselTimers[cardId]); startCarouselTimer(cardId); }
function initAllCarousels() {
  Object.keys(carouselTimers).forEach(id => clearInterval(carouselTimers[id]));
  document.querySelectorAll('.carousel[data-count]').forEach(el => {
    const id = el.id.replace('carousel-', '');
    if (parseInt(el.dataset.count) > 1) startCarouselTimer(id);
  });
}

// ═══════════ PAGES ═══════════
function showPage(page) {
  document.getElementById('adDetail').classList.remove('active');
  document.getElementById('adDetail').style.display = 'none';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(page + 'Btn').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('fabBtn').style.display = page === 'meningElonlarim' ? 'flex' : 'none';
  if (page === 'elonlar')              loadAllAds();
  else if (page === 'meningElonlarim') loadMyAds();
  else if (page === 'profil')          reloadProfile();
}

// ═══════════ REAL-TIME PROFILE RELOAD ═══════════
async function reloadProfile() {
  if (!currentClient) return;
  try {
    const all = await (await fetch(`${API}/clients/get/all`)).json();
    const client = all.find(c => c.id === currentClient.id);
    if (client) {
      currentClient = client;
      currentLang = client.platform_language === 'ru' ? 'ru' : 'uz';
      applyTranslations();
      renderProfile(client);
    }
  } catch (err) { console.warn('Profile reload error:', err); }
}

// ⭐ AD DETAIL PAGE - SIMILAR ADS BILAN
async function openAdDetail(adId, fromPage) {
  detailFromPage = fromPage || 'elonlar';
  const isMyAd = fromPage === 'meningElonlarim';

  // ⭐ VIEW TRACKING - Faqat boshqa odamlar e'lonlarini ko'rganda
  if (!isMyAd) {
    trackAdView(adId);
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('fabBtn').style.display = 'none';

  const detailEl      = document.getElementById('adDetail');
  const detailContent = document.getElementById('detailContent');
  const backLabel     = document.getElementById('detailBackLabel');

  backLabel.textContent = t('back');
  detailEl.style.display = 'block';
  detailEl.classList.add('active');

  detailContent.innerHTML = `
    <div class="empty-state">
      <i class="ri-loader-4-line" style="animation:spin 1s linear infinite"></i>
      <p>${t('loading')}</p>
    </div>`;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    const res = await fetch(`${API}/ads/get/${adId}`);
    if (!res.ok) throw new Error();
    const ad = await res.json();

    const client      = ad.client || {};
    const pictures    = getPictures(ad);
    const cardId      = `detail-main-${ad.id}`;
    const condClass   = getConditionClass(ad.goods_condition);
    const condLabel   = getConditionLabel(ad.goods_condition);
    const tgUsername  = client.tg_username ? `@${client.tg_username}` : '-';
    const phoneVal    = client.phone || '-';
    const tgLink      = client.tg_username ? `https://t.me/${client.tg_username.replace('@','')}` : '#';
    const phoneLink   = client.phone ? `tel:${client.phone}` : '#';
    const regionLabel = getRegionLabel(ad.region);

    // ⭐ Similar ads ni model bo'yicha yuklash
    const similarAds = !isMyAd && ad.model ? await loadSimilarAds(ad.id, ad.model) : [];

    // ⭐ Views count
    const viewsCount = ad.views || 0;
    const viewsFormatted = formatViews(viewsCount);

    detailContent.innerHTML = `
      <div class="detail-carousel-wrap">
        ${buildCarousel(pictures, cardId)}
      </div>
      <div class="detail-card">
        <div class="detail-title">${ad.advertisement_name}</div>
        <div class="detail-price">${formatPrice(ad.price, ad.price_currency)}</div>
        
        <!-- ⭐ VIEWS COUNTER -->
        <div style="display:flex;align-items:center;gap:8px;margin:10px 0;color:var(--muted);font-size:14px">
          <i class="ri-eye-line"></i>
          <span>${t('detail_views')}: <strong style="color:var(--text)">${viewsFormatted}</strong></span>
        </div>

        <div class="detail-meta-grid">
          ${ad.model ? `
          <div class="detail-meta-item">
            <div class="detail-meta-label"><i class="ri-smartphone-line"></i> ${t('detail_model')}</div>
            <div class="detail-meta-value">${ad.model.toUpperCase()}</div>
          </div>` : ''}
          <div class="detail-meta-item">
            <div class="detail-meta-label"><i class="ri-checkbox-circle-line"></i> ${t('detail_condition')}</div>
            <div class="detail-meta-value">
              <span class="meta-chip ${condClass}" style="font-size:13px;padding:4px 10px">${condLabel}</span>
            </div>
          </div>
          ${ad.ram ? `
          <div class="detail-meta-item">
            <div class="detail-meta-label"><i class="ri-cpu-line"></i> ${t('detail_ram')}</div>
            <div class="detail-meta-value">${ad.ram}</div>
          </div>` : ''}
          ${ad.rom ? `
          <div class="detail-meta-item">
            <div class="detail-meta-label"><i class="ri-hard-drive-2-line"></i> ${t('detail_rom')}</div>
            <div class="detail-meta-value">${ad.rom}</div>
          </div>` : ''}
          ${ad.region ? `
          <div class="detail-meta-item">
            <div class="detail-meta-label"><i class="ri-map-pin-line"></i> ${t('detail_region')}</div>
            <div class="detail-meta-value">${regionLabel}</div>
          </div>` : ''}
          <div class="detail-meta-item" style="grid-column:1/-1">
            <div class="detail-meta-label"><i class="ri-calendar-line"></i> ${t('detail_posted')}</div>
            <div class="detail-meta-value">${formatDate(ad.createdAt)}</div>
          </div>
        </div>
        ${ad.short_description ? `
        <div class="detail-desc-section">
          <div class="detail-desc-title"><i class="ri-file-text-line"></i> ${t('detail_desc')}</div>
          <div class="detail-desc-text">${ad.short_description}</div>
        </div>` : ''}
      </div>

      ${isMyAd ? `
      <div class="detail-actions-card">
        <button class="detail-action-btn detail-share" onclick="openShareModal(${ad.id})">
          <i class="ri-send-plane-line"></i>
          <span>${t('share_send_btn')}</span>
        </button>
        <button class="detail-action-btn detail-edit" onclick="openEditModal(${ad.id})">
          <i class="ri-edit-line"></i>
          <span>${t('detail_edit_btn')}</span>
        </button>
        <button class="detail-action-btn detail-del" onclick="openDeleteModal(${ad.id})">
          <i class="ri-delete-bin-line"></i>
          <span>${t('detail_del_btn')}</span>
        </button>
      </div>
      ` : `
      <div class="seller-card">
        <div class="seller-card-title"><i class="ri-user-line"></i> ${t('detail_seller')}</div>
        <div class="seller-info-row">
          <div class="seller-big-avatar">${(client.name || 'U')[0].toUpperCase()}</div>
          <div>
            <div class="seller-big-name">${client.name || '-'}</div>
            <div class="seller-big-handle">${tgUsername}</div>
          </div>
        </div>
        <div class="seller-contact-row">
          ${client.tg_username ? `
          <a class="seller-contact-item tg" href="${tgLink}" target="_blank">
            <i class="ri-telegram-fill"></i>
            <span>${t('detail_tg')}: ${tgUsername}</span>
          </a>` : ''}
          ${client.phone ? `
          <a class="seller-contact-item phone" href="${phoneLink}">
            <i class="ri-phone-fill"></i>
            <span>${t('detail_phone')}: ${phoneVal}</span>
          </a>` : ''}
        </div>
      </div>
      ${similarAds.length ? `
      <div style="margin-top:20px">
        <div class="detail-section-title">
          <i class="ri-layout-grid-line"></i> ${t('similar_ads_title')}
        </div>
        <div class="cards-grid" id="detailOtherAds">
          ${similarAds.map(renderAdCard).join('')}
        </div>
      </div>` : ''}
      `}
    `;

    setTimeout(initAllCarousels, 50);

  } catch(err) {
    detailContent.innerHTML = `
      <div class="empty-state">
        <i class="ri-error-warning-line"></i>
        <p>${t('no_ads')}</p>
      </div>`;
  }
}

function closeDetailPage() {
  const detailEl = document.getElementById('adDetail');
  detailEl.classList.remove('active');
  detailEl.style.display = 'none';
  const page = detailFromPage || 'elonlar';
  document.getElementById(page).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(page + 'Btn').classList.add('active');
  document.getElementById('fabBtn').style.display = page === 'meningElonlarim' ? 'flex' : 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ═══════════ SEARCH & FILTER ═══════════
function buildSearchUI() {
  const container = document.getElementById('searchFilterContainer');
  if (!container) return;
  const conditions = getConditions();
  const allLabel   = t('all_items');
  container.innerHTML = `
    <div class="search-bar-wrap">
      <div class="search-input-group">
        <i class="ri-search-line search-icon"></i>
        <input type="text" id="searchInput" class="search-input"
               placeholder="${t('search_placeholder')}" oninput="applyFilters()" />
        <button class="advanced-toggle-btn" onclick="toggleAdvanced()" id="advancedToggleBtn">
          <i class="ri-equalizer-3-line"></i> ${t('advanced_search')}
        </button>
      </div>
      <select id="regionSelect" class="region-select" onchange="applyFilters()">
        <option value="">${t('all_regions')}</option>
        ${REGIONS.map(r => {
          const label = currentLang === 'ru' ? r.ru : r.uz;
          return `<option value="${r.value}">${label}</option>`;
        }).join('')}
      </select>
    </div>
    <div class="advanced-panel" id="advancedPanel" style="display:none">
      <div class="advanced-inner">
        <div class="filter-group">
          <div class="filter-group-title"><i class="ri-checkbox-circle-line"></i> ${t('label_condition')}</div>
          <div class="filter-radios">
            <label class="filter-radio-item">
              <input type="radio" name="condition" value="" checked onchange="applyFilters()"/>
              <span>${t('all_conditions')}</span>
            </label>
            ${conditions.map(c => `
              <label class="filter-radio-item">
                <input type="radio" name="condition" value="${c.value}" onchange="applyFilters()"/>
                <span>${c.label}</span>
              </label>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <div class="filter-group-title"><i class="ri-cpu-line"></i> RAM</div>
          <div class="filter-radios">
            <label class="filter-radio-item">
              <input type="radio" name="ram" value="" checked onchange="applyFilters()"/>
              <span>${allLabel}</span>
            </label>
            ${RAM_OPTIONS.map(v => `
              <label class="filter-radio-item">
                <input type="radio" name="ram" value="${v}" onchange="applyFilters()"/>
                <span>${v}</span>
              </label>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <div class="filter-group-title"><i class="ri-hard-drive-2-line"></i> ROM</div>
          <div class="filter-radios">
            <label class="filter-radio-item">
              <input type="radio" name="rom" value="" checked onchange="applyFilters()"/>
              <span>${allLabel}</span>
            </label>
            ${ROM_OPTIONS.map(v => `
              <label class="filter-radio-item">
                <input type="radio" name="rom" value="${v}" onchange="applyFilters()"/>
                <span>${v}</span>
              </label>`).join('')}
          </div>
        </div>
      </div>
      <div class="filter-actions">
        <button class="filter-reset-btn" onclick="resetFilters()">
          <i class="ri-refresh-line"></i> ${t('reset_btn')}
        </button>
      </div>
    </div>`;
}

function toggleAdvanced() {
  advancedOpen = !advancedOpen;
  document.getElementById('advancedPanel').style.display = advancedOpen ? 'block' : 'none';
  document.getElementById('advancedToggleBtn').classList.toggle('active', advancedOpen);
}
function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('regionSelect').value = '';
  document.querySelectorAll('input[name="condition"]')[0].checked = true;
  document.querySelectorAll('input[name="ram"]')[0].checked = true;
  document.querySelectorAll('input[name="rom"]')[0].checked = true;
  applyFilters();
}
function applyFilters() {
  const search    = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const region    = document.getElementById('regionSelect')?.value || '';
  const condition = document.querySelector('input[name="condition"]:checked')?.value || '';
  const ram       = document.querySelector('input[name="ram"]:checked')?.value || '';
  const rom       = document.querySelector('input[name="rom"]:checked')?.value || '';
  let filtered = [...allAdsCache];
  if (search)    filtered = filtered.filter(a => (a.advertisement_name||'').toLowerCase().includes(search) || (a.model||'').toLowerCase().includes(search));
  if (region)    filtered = filtered.filter(a => a.region === region);
  if (condition) filtered = filtered.filter(a => normalizeCondition(a.goods_condition) === normalizeCondition(condition));
  if (ram)       filtered = filtered.filter(a => a.ram === ram);
  if (rom)       filtered = filtered.filter(a => a.rom === rom);
  renderAllAdsGrid(filtered);
}

// ═══════════ CONDITION SELECT ═══════════
function buildConditionOptions(selectedValue) {
  const conditions = getConditions();
  return conditions.map(c =>
    `<option value="${c.value}" ${c.value === selectedValue ? 'selected' : ''}>${c.label}</option>`
  ).join('');
}
function refreshConditionSelect(selectedValue) {
  const sel = document.getElementById('f_condition');
  if (!sel) return;
  const current = selectedValue !== undefined ? selectedValue : sel.value;
  sel.innerHTML = buildConditionOptions(current || getConditions()[0].value);
}

// ═══════════ TELEGRAM ═══════════
async function getTelegramUser() {
  try {
    const tg = window.Telegram?.WebApp;
    if (tg && tg.initDataUnsafe?.user) return tg.initDataUnsafe.user;
  } catch {}
  return null;
}

// ═══════════ LOAD CLIENT ═══════════
async function loadClient() {
  try {
    const tgUser = await getTelegramUser();
    if (!tgUser) {
      const demo = {
        id: 1, tg_id: 123456789, name: 'Demo User', tg_username: 'demo', phone: '+998901234567',
        advertisement_limit: 5, platform_language: 'uz',
        registered_time: new Date().toISOString(), last_seen_time: new Date().toISOString()
      };
      currentClient = demo; currentLang = 'uz';
      applyTranslations(); renderProfile(demo); return demo;
    }
    const res = await fetch(`${API}/clients/get/${tgUser.id}`);
    if (!res.ok) throw new Error();
    const { id } = await res.json();
    const all    = await (await fetch(`${API}/clients/get/all`)).json();
    const client = all.find(c => c.id === id);
    if (!client) throw new Error();
    currentClient = client;
    currentLang   = client.platform_language === 'ru' ? 'ru' : 'uz';
    applyTranslations(); renderProfile(client); return client;
  } catch (err) { console.warn('Client load error:', err); return null; }
}

// ═══════════ RENDER PROFILE ═══════════
function renderProfile(client) {
  const card = document.getElementById('profileCard');
  const initial = (client.name || 'U')[0].toUpperCase();
  const langLabel = client.platform_language === 'ru' ? 'Русский' : "O'zbekcha";
  card.innerHTML = `
    <div class="profile-top">
      <div class="profile-avatar">${initial}</div>
      <div>
        <div class="profile-name">${client.name || '-'}</div>
        <div class="profile-handle">@${client.tg_username || '-'}</div>
      </div>
      <button class="profile-edit-btn" onclick="openProfileEdit()"><i class="ri-edit-line"></i></button>
    </div>
    <div class="profile-row"><i class="ri-phone-line"></i><span>${client.phone || '-'}</span></div>
    <div class="profile-row"><i class="ri-file-list-3-line"></i><span>${t('ad_limit')} <strong>${client.advertisement_limit ?? 5}</strong></span></div>
    <div class="profile-row"><i class="ri-global-line"></i><span>${langLabel}</span></div>
    <div class="profile-row"><i class="ri-calendar-line"></i><span>${t('registered')} ${new Date(client.registered_time).toLocaleDateString()}</span></div>
    <div class="profile-row"><i class="ri-time-line"></i><span>${t('last_seen')} ${new Date(client.last_seen_time).toLocaleDateString()}</span></div>`;
}
function openProfileEdit() {
  document.getElementById('p_name').value = currentClient?.name || '';
  openModal('profileModal');
}
async function submitProfileEdit() {
  const name = document.getElementById('p_name').value.trim();
  if (!name) { showToast(t('err_fill'), 'error'); return; }
  try {
    const res = await fetch(`${API}/clients/update/${currentClient.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    if (!res.ok) throw new Error();
    currentClient.name = name; renderProfile(currentClient);
    closeModal('profileModal'); showToast(t('success_profile'));
  } catch { showToast(t('err_fill'), 'error'); }
}

// ═══════════ RENDER CARDS ═══════════
function renderAdCard(ad) {
  const client      = ad.client || {};
  const initial     = (client.name || 'U')[0].toUpperCase();
  const condClass   = getConditionClass(ad.goods_condition);
  const condLabel   = getConditionLabel(ad.goods_condition);
  const pictures    = getPictures(ad);
  const cardId      = `all-${ad.id}`;
  const regionLabel = getRegionLabel(ad.region);
  
  // ⭐ Views count
  const viewsCount = ad.views || 0;
  const viewsFormatted = formatViews(viewsCount);

  return `
    <div class="card" onclick="openAdDetail(${ad.id}, 'elonlar')">
      <div class="card-img-wrap">
        ${buildCarousel(pictures, cardId)}
        ${ad.region ? `<div class="card-region"><i class="ri-map-pin-line"></i> ${regionLabel}</div>` : ''}
        <div class="card-price">${formatPrice(ad.price, ad.price_currency)}</div>
        ${viewsCount > 0 ? `
        <div class="card-views">
          <i class="ri-eye-line"></i> ${viewsFormatted}
        </div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-title">${ad.advertisement_name}</div>
        <div class="card-model"><i class="ri-smartphone-line"></i> ${(ad.model || '').toUpperCase()}</div>
        <div class="card-desc">${ad.short_description || ''}</div>
        <div class="card-meta">
          ${ad.ram ? `<span class="meta-chip"><i class="ri-cpu-line"></i> ${ad.ram}</span>` : ''}
          ${ad.rom ? `<span class="meta-chip"><i class="ri-hard-drive-2-line"></i> ${ad.rom}</span>` : ''}
          <span class="meta-chip ${condClass}"><i class="ri-checkbox-circle-line"></i> ${condLabel}</span>
        </div>
        <div class="card-footer">
          <div class="card-seller">
            <div class="seller-avatar">${initial}</div>
            <div class="seller-name">${client.name || '-'} · ${timeAgo(ad.createdAt)}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderMyAdCard(ad) {
  const condClass   = getConditionClass(ad.goods_condition);
  const condLabel   = getConditionLabel(ad.goods_condition);
  const pictures    = getPictures(ad);
  const cardId      = `my-${ad.id}`;
  const regionLabel = getRegionLabel(ad.region);
  
  // ⭐ Views count
  const viewsCount = ad.views || 0;
  const viewsFormatted = formatViews(viewsCount);

  return `
    <div class="card" onclick="openAdDetail(${ad.id}, 'meningElonlarim')">
      <div class="card-img-wrap">
        ${buildCarousel(pictures, cardId)}
        ${ad.region ? `<div class="card-region"><i class="ri-map-pin-line"></i> ${regionLabel}</div>` : ''}
        <div class="card-price">${formatPrice(ad.price, ad.price_currency)}</div>
        ${viewsCount > 0 ? `
        <div class="card-views">
          <i class="ri-eye-line"></i> ${viewsFormatted}
        </div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-title">${ad.advertisement_name}</div>
        <div class="card-model"><i class="ri-smartphone-line"></i> ${(ad.model || '').toUpperCase()}</div>
        <div class="card-desc">${ad.short_description || ''}</div>
        <div class="card-meta">
          ${ad.ram ? `<span class="meta-chip"><i class="ri-cpu-line"></i> ${ad.ram}</span>` : ''}
          ${ad.rom ? `<span class="meta-chip"><i class="ri-hard-drive-2-line"></i> ${ad.rom}</span>` : ''}
          <span class="meta-chip ${condClass}"><i class="ri-checkbox-circle-line"></i> ${condLabel}</span>
        </div>
        <div class="card-footer">
          <div style="font-size:11px;color:var(--muted)">${timeAgo(ad.createdAt)}</div>
          <div class="card-actions" onclick="event.stopPropagation()">
            <button class="action-btn share" onclick="openShareModal(${ad.id})"><i class="ri-send-plane-line"></i></button>
            <button class="action-btn edit"  onclick="openEditModal(${ad.id})"><i class="ri-edit-line"></i></button>
            <button class="action-btn del"   onclick="openDeleteModal(${ad.id})"><i class="ri-delete-bin-line"></i></button>
          </div>
        </div>
      </div>
    </div>`;
}

// ═══════════ RENDER GRIDS ═══════════
function renderAllAdsGrid(ads) {
  const grid = document.getElementById('allAdsGrid');
  document.getElementById('allAdsCount').textContent = ads.length;
  if (!ads.length) {
    grid.innerHTML = `<div class="empty-state"><i class="ri-store-2-line"></i><p>${t('no_ads')}</p></div>`;
    return;
  }
  grid.innerHTML = ads.map(renderAdCard).join('');
  setTimeout(initAllCarousels, 50);
}
async function loadAllAds() {
  const grid = document.getElementById('allAdsGrid');
  try {
    const ads = await (await fetch(`${API}/ads/get/all`)).json();
    allAdsCache = ads; buildSearchUI(); renderAllAdsGrid(ads);
  } catch {
    grid.innerHTML = `<div class="empty-state"><i class="ri-wifi-off-line"></i><p>${t('no_ads')}</p></div>`;
  }
}
async function loadMyAds() {
  if (!currentClient) return;
  const grid = document.getElementById('myAdsGrid');
  try {
    const ads = await (await fetch(`${API}/ads/get/client/by?clientId=${currentClient.id}`)).json();
    document.getElementById('myAdsBadge').innerHTML = `${ads.length ? ads.length : 0} <span>${t('ads_badge')}</span>`;
    if (!ads.length) {
      grid.innerHTML = `<div class="empty-state"><i class="ri-file-list-3-line"></i><p>${t('no_my_ads')}</p></div>`;
      return;
    }
    grid.innerHTML = ads.map(renderMyAdCard).join('');
    setTimeout(initAllCarousels, 50);
  } catch {
    grid.innerHTML = `<div class="empty-state"><i class="ri-wifi-off-line"></i><p>${t('no_my_ads')}</p></div>`;
  }
}

// ═══════════ IMAGE PREVIEW ═══════════
function handleImageSelect(input) {
  const newFiles = Array.from(input.files);
  input.value = '';
  if (!newFiles.length) return;
  const totalAfter = existingUrls.length + selectedFiles.length + newFiles.length;
  if (totalAfter > 3) { showToast(t('err_image_max'), 'error'); return; }
  selectedFiles = [...selectedFiles, ...newFiles];
  renderPreviewWrap();
}
function removeExistingUrl(index) { existingUrls.splice(index, 1); renderPreviewWrap(); }
function removeNewFile(index)     { selectedFiles.splice(index, 1); renderPreviewWrap(); }
function renderPreviewWrap() {
  const wrap    = document.getElementById('previewWrap');
  const countEl = document.getElementById('imgCountLabel');
  const total   = existingUrls.length + selectedFiles.length;
  wrap.innerHTML = '';
  existingUrls.forEach((url, i) => {
    const div = document.createElement('div');
    div.className = 'preview-thumb existing';
    div.innerHTML = `
      <img src="${url}" alt="existing" />
      <div class="preview-badge">Mavjud</div>
      <button type="button" class="preview-remove" onclick="removeExistingUrl(${i})">
        <i class="ri-close-line"></i>
      </button>`;
    wrap.appendChild(div);
  });
  selectedFiles.forEach((file, i) => {
    const reader = new FileReader();
    reader.onload = e => {
      const div = document.createElement('div');
      div.className = 'preview-thumb';
      div.innerHTML = `
        <img src="${e.target.result}" alt="new ${i + 1}" />
        <button type="button" class="preview-remove" onclick="removeNewFile(${i})">
          <i class="ri-close-line"></i>
        </button>`;
      wrap.appendChild(div);
    };
    reader.readAsDataURL(file);
  });
  countEl.textContent = total > 0 ? `${total} ${t('photos_selected')}` : '';
}

// ═══════════ CREATE AD ═══════════
document.getElementById('fabBtn').addEventListener('click', () => {
  editingAdId   = null;
  selectedFiles = [];
  existingUrls  = [];
  document.getElementById('adForm').reset();
  document.getElementById('previewWrap').innerHTML = '';
  document.getElementById('imgCountLabel').textContent = '';
  document.getElementById('adModalTitle').textContent = t('create_ad');
  document.getElementById('adSubmitText').textContent = t('btn_create');
  refreshConditionSelect('');
  refreshRegionSelect(REGIONS[0].value);
  refreshRamSelect('');
  refreshRomSelect('');
  openModal('adModal');
});

// ═══════════ EDIT AD ═══════════
async function openEditModal(adId) {
  try {
    const res = await fetch(`${API}/ads/get/${adId}`);
    if (!res.ok) throw new Error();
    const ad = await res.json();
    editingAdId   = adId;
    selectedFiles = [];
    existingUrls  = getPictures(ad).filter(u => !u.includes('placeholder'));
    document.getElementById('f_name').value     = ad.advertisement_name || '';
    document.getElementById('f_price').value    = ad.price || '';
    document.getElementById('f_currency').value = ad.price_currency || 'uzs';
    document.getElementById('f_model').value    = ad.model || '';
    document.getElementById('f_desc').value     = ad.short_description || '';
    refreshConditionSelect(ad.goods_condition);
    refreshRegionSelect(ad.region || REGIONS[0].value);
    refreshRamSelect(ad.ram || '');
    refreshRomSelect(ad.rom || '');
    renderPreviewWrap();
    document.getElementById('adModalTitle').textContent = t('edit_ad');
    document.getElementById('adSubmitText').textContent = t('btn_save');
    openModal('adModal');
  } catch { showToast(t('err_fill'), 'error'); }
}

// ═══════════ SUBMIT AD FORM ═══════════
async function submitAdForm(e) {
  e.preventDefault();
  const btn    = document.getElementById('adSubmitBtn');
  const textEl = document.getElementById('adSubmitText');
  const filesSnapshot    = [...selectedFiles];
  const existingSnapshot = [...existingUrls];
  const total = existingSnapshot.length + filesSnapshot.length;
  if (total === 0) { showToast(t('err_image'), 'error'); return; }
  if (total > 3)   { showToast(t('err_image_max'), 'error'); return; }
  btn.disabled = true;
  textEl.innerHTML = '<span class="spinner"></span>';
  const currentEditId = editingAdId;
  try {
    let uploadedUrls = [];
    if (filesSnapshot.length > 0) {
      const uploadFd = new FormData();
      filesSnapshot.forEach(file => uploadFd.append('goods_picture', file));
      const uploadRes = await fetch(`${API}/ads/upload`, { method: 'POST', body: uploadFd });
      if (!uploadRes.ok) {
        const errData = await uploadRes.json().catch(() => ({}));
        throw new Error(errData.message || 'Rasm yuklashda xatolik');
      }
      const uploadData = await uploadRes.json();
      uploadedUrls = Array.isArray(uploadData)
        ? uploadData
        : (uploadData.urls || uploadData.files || []);
    }
    const allPictureUrls = [...existingSnapshot, ...uploadedUrls];
    const body = {
      advertisement_name: document.getElementById('f_name').value.trim(),
      price:              Number(document.getElementById('f_price').value),
      price_currency:     document.getElementById('f_currency').value,
      ram:                document.getElementById('f_ram').value,
      rom:                document.getElementById('f_rom').value,
      model:              document.getElementById('f_model').value.trim(),
      goods_condition:    document.getElementById('f_condition').value,
      region:             document.getElementById('f_region').value,
      short_description:  document.getElementById('f_desc').value.trim(),
      goods_picture:      allPictureUrls,
    };
    if (!currentEditId) body.clientId = currentClient.id;
    const url    = currentEditId ? `${API}/ads/update/${currentEditId}` : `${API}/ads/create`;
    const method = currentEditId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || errData.error || t('err_fill'));
    }
    closeModal('adModal');
    showToast(currentEditId ? t('success_updated') : t('success_created'));
    selectedFiles = []; existingUrls = [];
    loadAllAds(); loadMyAds();
    if (!currentEditId && currentClient) {
      currentClient.advertisement_limit = Math.max(0, (currentClient.advertisement_limit || 0) - 1);
      renderProfile(currentClient);
    }
    if (currentEditId && document.getElementById('adDetail').style.display !== 'none') {
      openAdDetail(currentEditId, detailFromPage);
    }
  } catch (err) {
    showToast(err.message || t('err_fill'), 'error');
  } finally {
    btn.disabled = false;
    textEl.textContent = currentEditId ? t('btn_save') : t('btn_create');
  }
}

// ═══════════ DELETE ═══════════
function openDeleteModal(adId) { deletingAdId = adId; openModal('deleteModal'); }
document.getElementById('deleteConfirmBtn').addEventListener('click', async () => {
  if (!deletingAdId) return;
  try {
    const res = await fetch(`${API}/ads/delete/${deletingAdId}`, { method: 'DELETE' });
    if (!res.ok) throw new Error();
    closeModal('deleteModal');
    showToast(t('success_deleted'));
    loadAllAds(); loadMyAds();
    if (document.getElementById('adDetail').style.display !== 'none') {
      detailFromPage = 'meningElonlarim';
      closeDetailPage();
    }
  } catch { showToast(t('err_fill'), 'error'); }
  finally { deletingAdId = null; }
});

// ⭐ SHARE - QUEUE BILAN
function openShareModal(adId) {
  sharingAdId = adId;
  const titleEl   = document.getElementById('shareModalTitle');
  const descEl    = document.getElementById('shareModalDesc');
  const channelEl = document.getElementById('shareChannelName');
  const sendBtn   = document.getElementById('shareStaticBtn');
  if (titleEl)   titleEl.textContent   = t('share_title');
  if (descEl)    descEl.textContent    = t('share_desc');
  if (channelEl) channelEl.textContent = STATIC_CHANNEL;
  if (sendBtn)   sendBtn.textContent   = t('share_send_btn');
  openModal('shareModal');
}

async function submitShare() {
  const btn = document.getElementById('shareStaticBtn');
  if (!btn || !sharingAdId) return;
  
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>';
  
  try {
    const res = await fetch(`${API}/ads/share`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: currentClient.id,
        adId:     sharingAdId,
      })
    });
    
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      throw new Error(d.message || t('err_fill'));
    }
    
    const data = await res.json();
    
    closeModal('shareModal');
    
    // ⭐ Queue yoki Direct message ko'rsatish
    if (data.mode === 'queue') {
      showToast(currentLang === 'ru' ? data.message_ru : data.message);
    } else {
      showToast(t('success_shared_direct'));
    }
    
    loadMyAds();
    
  } catch (err) {
    showToast(err.message || t('err_fill'), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = t('share_send_btn');
    sharingAdId = null;
  }
}

// ═══════════ INIT ═══════════
window.addEventListener('load', async () => {
  await new Promise(r => setTimeout(r, 2000));
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('fabBtn').style.display = 'none';
  await loadClient();
  refreshConditionSelect('');
  refreshRegionSelect(REGIONS[0].value);
  refreshRamSelect('');
  refreshRomSelect('');
  loadAllAds();
  loadMyAds();
});