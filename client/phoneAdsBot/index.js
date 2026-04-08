// === API CONFIGURATION ===
const API_BASE = 'http://localhost:5000/api';
// const API_BASE = 'https://myrealbotproject.onrender.com/api';
const API_CLIENTS = `${API_BASE}/clients`;
const API_ADS     = `${API_BASE}/ads`;
const API_ADMIN   = `${API_BASE}/admin`;

// === TELEGRAM & ADMIN DATA ===
const tg = window.Telegram.WebApp;
tg.expand();

let userTelegramId   = "";
let userLanguage     = "uz";
let currentAdminUser = {};

if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
    const user = tg.initDataUnsafe.user;
    userTelegramId   = user.username || user.id;
    userLanguage     = user.language_code || "uz";
    currentAdminUser = {
        id: user.id, first_name: user.first_name,
        username: user.username, language_code: user.language_code
    };
}
if (currentAdminUser.username) fetchAdminLanguage(currentAdminUser.username);

// === CONDITION SYSTEM ===
// DB da saqlanadigan haqiqiy qiymatlar: 'yangi', 'ishlatilgan', 'qisman tiklangan'
// Frontend select value ham shu qiymatlarni yuborishi kerak
const CONDITION_NORMALIZE_MAP = {
    'yangi':            'yangi',
    'new':              'yangi',
    'новый':            'yangi',
    'ishlatilgan':      'ishlatilgan',
    'used':             'ishlatilgan',
    'использованный':   'ishlatilgan',
    'б/у':              'ishlatilgan',
    // 'tiklangan' (eski ichki kalit) ham qabul qilinadi — lekin DB ga 'qisman tiklangan' yuboriladi
    'tiklangan':        'qisman tiklangan',
    'qisman tiklangan': 'qisman tiklangan',
    'отремонтированный':'qisman tiklangan',
    'восстановлен':     'qisman tiklangan',
    'refurbished':      'qisman tiklangan',
};
const CONDITION_DATA = {
    'yangi':            { uz:'Yangi',            ru:'Новый',        en:'New',         class:'cond-green'  },
    'ishlatilgan':      { uz:'Ishlatilgan',      ru:'Б/у',          en:'Used',        class:'cond-yellow' },
    'qisman tiklangan': { uz:'Qisman tiklangan', ru:'Восстановлен', en:'Refurbished', class:'cond-blue'   }
};
function normalizeCondition(v) {
    if (!v) return '';
    return CONDITION_NORMALIZE_MAP[v.toLowerCase().trim()] || v;
}
function getConditionLabel(v) {
    const d = CONDITION_DATA[normalizeCondition(v)];
    return d ? (d[userLanguage] || d.uz) : (v || '');
}
function getConditionClass(v) {
    return CONDITION_DATA[normalizeCondition(v)]?.class || 'cond-yellow';
}

// === CONSTANTS ===
// MUHIM: Region qiymatlari DB model ENUM bilan to'liq mos bo'lishi kerak
const REGIONS = ['Toshkent','Andijon','Fargona','Namangan','Samarqand','Buxoro','Xorazm','Qashqadaryo','Surxondaryo','Jizzax','Sirdaryo','Navoiy'];
const RAM_OPTIONS = ['2GB','3GB','4GB','6GB','8GB','12GB','16GB'];
const ROM_OPTIONS = ['16GB','32GB','64GB','128GB','256GB','512GB','1TB'];

// === TRANSLATIONS ===
const translations = {
    uz:{
        home:'Asosiy',ads:"E'lonlar",clients:'Mijozlar',settings:'Sozlamalar',
        dashboard:'Dashboard',total_ads:"Jami E'lonlar",revenue:'Daromad',views:"Ko'rishlar",
        popular_ads:"So'nggi E'lonlar",view_all:"Ko'rish",
        search_ads:"E'lon qidir...",search_clients:'Mijoz qidir...',
        ad_name:'Nomi *',ad_name_ph:'iPhone 12',price:'Narxi',price_ph:'1200',
        condition:'Holati',description:'Tavsifi',model:'Model',ram:'RAM',rom:'ROM',
        region:'Viloyat',all_regions:'Barcha viloyatlar',
        update:'Yangilash',cancel:'Bekor',currency:'Valyuta',
        goods_picture:'Rasmlar (3 tagacha)',
        cond_yangi:'Yangi',cond_ishlatilgan:'Ishlatilgan',cond_tiklangan:'Tiklangan',
        no_ads:"E'lon yo'q",no_clients:"Mijoz yo'q",edit_ad:'Tahrirlash',
        post_to_telegram:'Telegramga',delete:"O'chirish",close:'Yop',
        ad_updated:'E\'lon yangilandi!',error:'Xato',phone:'Telefon',
        edit_client:'Tahrirlash',update_ok:'Yangilandi ✓',
        all_fields:'Barcha maydonlar shart!',back:'Orqaga',
        advanced:'Filter',reset_all:"Hammasini tozalash",clients_count:'Mijozlar soni',
        photo_limit:'Maksimal 3 ta rasm',photo_min:'Kamida 1 ta rasm saqlansin',
        photo_add:"Rasm qo'shish",existing_photo:'Mavjud',new_photo:'Yangi',
        views_label:"Ko'rishlar"
    },
    ru:{
        home:'Главная',ads:'Объявления',clients:'Клиенты',settings:'Настройки',
        dashboard:'Панель управления',total_ads:'Всего объявлений',revenue:'Доход',views:'Просмотры',
        popular_ads:'Последние объявления',view_all:'Просмотреть',
        search_ads:'Поиск объявлений...',search_clients:'Поиск клиентов...',
        ad_name:'Название *',ad_name_ph:'iPhone 12',price:'Цена',price_ph:'1200',
        condition:'Состояние',description:'Описание',model:'Модель',ram:'ОЗУ',rom:'Хранилище',
        region:'Регион',all_regions:'Все регионы',
        update:'Обновить',cancel:'Отмена',currency:'Валюта',
        goods_picture:'Фото (до 3 шт.)',
        cond_yangi:'Новый',cond_ishlatilgan:'Б/у',cond_tiklangan:'Восстановлен',
        no_ads:'Нет объявлений',no_clients:'Нет клиентов',edit_ad:'Редактировать',
        post_to_telegram:'Telegram',delete:'Удалить',close:'Закрыть',
        ad_updated:'Объявление обновлено!',error:'Ошибка',phone:'Телефон',
        edit_client:'Редактировать',update_ok:'Обновлено ✓',
        all_fields:'Все поля обязательны!',back:'Назад',
        advanced:'Фильтры',reset_all:'Сбросить всё',clients_count:'Кол-во клиентов',
        photo_limit:'Максимум 3 фото',photo_min:'Оставьте хотя бы 1 фото',
        photo_add:'Добавить фото',existing_photo:'Текущее',new_photo:'Новое',
        views_label:'Просмотры'
    },
    en:{
        home:'Home',ads:'Ads',clients:'Clients',settings:'Settings',
        dashboard:'Dashboard',total_ads:'Total Ads',revenue:'Revenue',views:'Views',
        popular_ads:'Recent Ads',view_all:'View All',
        search_ads:'Search ads...',search_clients:'Search clients...',
        ad_name:'Name *',ad_name_ph:'iPhone 12',price:'Price',price_ph:'1200',
        condition:'Condition',description:'Description',model:'Model',ram:'RAM',rom:'ROM',
        region:'Region',all_regions:'All regions',
        update:'Update',cancel:'Cancel',currency:'Currency',
        goods_picture:'Photos (up to 3)',
        cond_yangi:'New',cond_ishlatilgan:'Used',cond_tiklangan:'Refurbished',
        no_ads:'No ads',no_clients:'No clients',edit_ad:'Edit',
        post_to_telegram:'Telegram',delete:'Delete',close:'Close',
        ad_updated:'Ad updated!',error:'Error',phone:'Phone',
        edit_client:'Edit',update_ok:'Updated ✓',
        all_fields:'All fields required!',back:'Back',
        advanced:'Filters',reset_all:'Reset all',clients_count:'Clients count',
        photo_limit:'Maximum 3 photos',photo_min:'Keep at least 1 photo',
        photo_add:'Add photo',existing_photo:'Current',new_photo:'New',
        views_label:'Views'
    }
};
function t(k) { return translations[userLanguage]?.[k] || k; }

// =====================================================
// STYLES
// =====================================================
const _style = document.createElement('style');
_style.textContent = `
@keyframes slideInRight  { from{opacity:0;transform:translateX(280px)} to{opacity:1;transform:translateX(0)} }
@keyframes slideOutRight { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(280px)} }
@keyframes fadeUp        { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
@keyframes thumbPop      { 0%{opacity:0;transform:scale(.75)} 65%{transform:scale(1.06)} 100%{opacity:1;transform:scale(1)} }
@keyframes slideDown     { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }

/* conditions */
.cond-badge  { display:inline-flex;align-items:center;padding:2px 9px;border-radius:20px;font-size:10px;font-weight:700;letter-spacing:.03em; }
.cond-green  { background:rgba(16,185,129,.15);color:#10b981;border:1px solid rgba(16,185,129,.3); }
.cond-yellow { background:rgba(245,158,11,.15);color:#f59e0b;border:1px solid rgba(245,158,11,.3); }
.cond-blue   { background:rgba(96,165,250,.15);color:#60a5fa;border:1px solid rgba(96,165,250,.3); }

/* cards */
.stat-card { background:rgba(30,41,59,.88);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:12px;transition:all .22s; }
.stat-card:hover { transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.22); }
.ad-card { background:rgba(30,41,59,.88);border:1px solid rgba(255,255,255,.07);border-radius:14px;overflow:hidden;cursor:pointer;transition:all .22s;box-shadow:0 2px 12px rgba(0,0,0,.2); }
.ad-card:hover { transform:translateY(-2px);box-shadow:0 8px 28px rgba(245,158,11,.12);border-color:rgba(245,158,11,.2); }
.ad-card-body { padding:10px 12px; }
.ad-card-title { font-size:13px;font-weight:700;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis; }
.ad-card-meta { display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 5px; }
.meta-chip { display:inline-flex;align-items:center;gap:3px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:2px 7px;font-size:9px;color:#94a3b8; }
.region-badge { color:#7dd3fc; }
.ad-card-footer { display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.06);padding-top:7px;margin-top:5px; }
.ad-price { font-size:14px;font-weight:800;color:#fbbf24; }
.ad-views { font-size:10px;color:#64748b;display:flex;align-items:center;gap:3px; }
.ad-menu-btn { background:none;border:none;color:#64748b;cursor:pointer;padding:4px 6px;font-size:14px;transition:all .2s;border-radius:6px; }
.ad-menu-btn:hover { color:#f59e0b;background:rgba(245,158,11,.08); }
.client-card { background:rgba(30,41,59,.88);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;transition:all .2s; }
.client-card:hover { border-color:rgba(245,158,11,.2);box-shadow:0 4px 16px rgba(0,0,0,.15); }

/* carousel */
.carousel-wrap { position:relative;width:100%;overflow:hidden;border-radius:12px 12px 0 0;background:#0f172a; }
.carousel-track { display:flex;transition:transform .38s cubic-bezier(.4,0,.2,1); }
.carousel-slide { min-width:100%;position:relative; }
.carousel-slide img { width:100%;height:170px;object-fit:cover;display:block; }
.carousel-slide .no-img { width:100%;height:170px;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.9);color:#f59e0b;font-size:2.4rem; }
.carousel-detail { border-radius:16px;overflow:hidden; }
.carousel-detail .carousel-slide img { height:260px; }
.carousel-detail .carousel-slide .no-img { height:260px; }
.c-arrow { position:absolute;top:50%;transform:translateY(-50%);background:rgba(15,23,42,.75);border:1px solid rgba(255,255,255,.14);color:#fff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:11px;transition:all .2s;z-index:3; }
.c-arrow:hover { background:rgba(245,158,11,.85);border-color:transparent; }
.c-prev{left:8px;} .c-next{right:8px;}
.c-dots { position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:3; }
.c-dot { width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.38);border:none;cursor:pointer;transition:all .22s;padding:0; }
.c-dot.active { background:#f59e0b;width:16px;border-radius:3px; }
.c-counter { position:absolute;top:8px;right:8px;background:rgba(15,23,42,.75);color:#fff;font-size:10px;padding:2px 8px;border-radius:20px;z-index:3;backdrop-filter:blur(4px); }

/* photo slots */
.photo-section-label { font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px;display:flex;align-items:center;gap:6px; }
.photo-section-label i { color:#f59e0b; }
.photo-slots-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:8px; }
.photo-slot { position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:rgba(15,23,42,.7);border:2px dashed rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;transition:all .22s;user-select:none; }
.photo-slot:hover { border-color:rgba(245,158,11,.5);background:rgba(245,158,11,.06); }
.photo-slot.slot-filled { border:2px solid rgba(255,255,255,.08);cursor:default; }
.photo-slot.slot-filled:hover { border-color:rgba(255,255,255,.14);background:transparent; }
.slot-empty-icon { font-size:22px;color:rgba(245,158,11,.4);margin-bottom:4px;transition:color .2s,transform .2s;pointer-events:none; }
.photo-slot:not(.slot-filled):hover .slot-empty-icon { color:rgba(245,158,11,.9);transform:scale(1.12); }
.slot-empty-label { font-size:9px;color:#475569;font-weight:600;text-align:center;line-height:1.3;pointer-events:none; }
.slot-number { position:absolute;top:4px;left:4px;width:16px;height:16px;border-radius:50%;background:rgba(245,158,11,.18);color:#f59e0b;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;pointer-events:none; }
.slot-img { width:100%;height:100%;object-fit:cover;display:block;animation:thumbPop .28s ease; }
.slot-badge { position:absolute;top:4px;left:4px;padding:1px 6px;border-radius:8px;font-size:8px;font-weight:800;backdrop-filter:blur(4px);letter-spacing:.02em;pointer-events:none; }
.slot-badge-existing { background:rgba(96,165,250,.9);color:#fff; }
.slot-badge-new { background:rgba(245,158,11,.9);color:#0f172a; }
.slot-remove { position:absolute;top:4px;right:4px;width:20px;height:20px;border-radius:50%;background:rgba(15,23,42,.85);border:1px solid rgba(248,113,113,.4);color:#f87171;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:9px;transition:all .18s;z-index:5; }
.slot-remove:hover { background:#f87171;color:#fff;border-color:#f87171;transform:scale(1.15); }
.photo-counter { display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding:7px 10px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:9px; }
.photo-counter-left { display:flex;align-items:center;gap:6px;font-size:11px;color:#64748b; }
.photo-counter-left i { color:#f59e0b;font-size:12px; }
.photo-counter-dots { display:flex;gap:4px; }
.photo-dot { width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.08);transition:all .2s; }
.photo-dot.filled { background:#f59e0b;border-color:#f59e0b;box-shadow:0 0 6px rgba(245,158,11,.4); }

/* advanced filter */
.adv-panel { background:rgba(15,23,42,.65);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:12px 12px 8px;margin-top:8px;animation:slideDown .2s ease; }
.filter-group-title { font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px; }
.filter-pills { display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px; }
.filter-pill { display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:3px 10px;font-size:10px;color:#94a3b8;cursor:pointer;transition:all .18s; }
.filter-pill:hover { border-color:rgba(245,158,11,.4);color:#fbbf24; }
.filter-pill.active { background:rgba(245,158,11,.15);border-color:rgba(245,158,11,.5);color:#fbbf24; }
.pill-x { display:none;align-items:center;justify-content:center;width:13px;height:13px;border-radius:50%;background:rgba(245,158,11,.35);font-size:7px;font-weight:900; }
.filter-pill.active .pill-x { display:inline-flex; }
.filter-reset-row { display:flex;justify-content:flex-end;padding-top:8px;border-top:1px solid rgba(255,255,255,.06);margin-top:2px; }
.btn-reset-all { display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);border-radius:8px;padding:5px 12px;cursor:pointer;transition:all .18s; }
.btn-reset-all:hover { background:rgba(248,113,113,.16);border-color:rgba(248,113,113,.4); }
.adv-toggle-btn { display:flex;align-items:center;gap:6px;padding:5px 12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:9px;color:#94a3b8;font-size:11px;font-weight:600;cursor:pointer;transition:all .2s;white-space:nowrap; }
.adv-toggle-btn:hover,.adv-toggle-btn.open { border-color:rgba(245,158,11,.4);color:#fbbf24;background:rgba(245,158,11,.08); }
.adv-badge { display:inline-flex;align-items:center;justify-content:center;background:#f59e0b;color:#0f172a;border-radius:50%;width:15px;height:15px;font-size:8px;font-weight:900; }

/* search */
.search-wrap { position:relative; }
.search-wrap > i { position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#64748b;font-size:13px;pointer-events:none; }
.search-wrap input { padding-left:32px !important; }

/* modal */
.modal-box { background:rgba(11,17,32,.98);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:18px;width:93%;max-width:390px;max-height:90vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.55);animation:fadeUp .22s ease-out; }
.modal-title { font-size:15px;font-weight:800;color:#fbbf24;margin-bottom:14px;display:block; }
.modal-label { font-size:11px;color:#94a3b8;font-weight:700;margin-bottom:3px;display:block;margin-top:10px; }

/* form */
.form-card { background:rgba(22,33,55,.92);border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:16px; }
.form-sep  { border:none;border-top:1px solid rgba(255,255,255,.06);margin:14px 0; }

/* grid */
.ads-grid { display:grid;gap:12px; }
@media(min-width:540px)  { .ads-grid { grid-template-columns:repeat(2,1fr); } }
@media(min-width:1024px) { .ads-grid { grid-template-columns:repeat(3,1fr); } }
`;
document.head.appendChild(_style);

// =====================================================
// IMAGE STATE
// =====================================================
let adSelectedFiles = [];   // File[]
let adExistingUrls  = [];   // string[] — cloudinary urls from server

function adPhotoCount() { return adExistingUrls.length + adSelectedFiles.length; }

// =====================================================
// FIX 1: renderPhotoSlots — onclick attr o'rniga addEventListener ishlatiladi
//         Bu rasm o'chirish tugmasi ham to'g'ri ishlashi uchun zarur
// =====================================================
function renderPhotoSlots() {
    const grid    = document.getElementById('photo-slots-grid');
    const dotsEl  = document.getElementById('photo-counter-dots');
    const countEl = document.getElementById('photo-count-text');
    if (!grid) return;

    grid.innerHTML = '';
    const total = adPhotoCount();

    /* ── existing URLs ── */
    adExistingUrls.forEach((url, i) => {
        const s = document.createElement('div');
        s.className = 'photo-slot slot-filled';

        const img = document.createElement('img');
        img.className = 'slot-img';
        img.src = url;
        img.alt = 'img';

        const badge = document.createElement('div');
        badge.className = 'slot-badge slot-badge-existing';
        badge.textContent = t('existing_photo');

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'slot-remove';
        removeBtn.innerHTML = '<i class="fa-solid fa-times"></i>';
        // FIX: closure orqali to'g'ri index saqlanadi
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeAdPhoto('existing', i);
        });

        s.appendChild(img);
        s.appendChild(badge);
        s.appendChild(removeBtn);
        grid.appendChild(s);
    });

    /* ── new files (preview via FileReader) ── */
    adSelectedFiles.forEach((file, i) => {
        const s = document.createElement('div');
        s.className = 'photo-slot slot-filled';

        const img = document.createElement('img');
        img.className = 'slot-img';
        img.alt = 'img';

        const badge = document.createElement('div');
        badge.className = 'slot-badge slot-badge-new';
        badge.textContent = t('new_photo');

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'slot-remove';
        removeBtn.innerHTML = '<i class="fa-solid fa-times"></i>';
        // FIX: closure orqali to'g'ri index saqlanadi
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeAdPhoto('new', i);
        });

        s.appendChild(img);
        s.appendChild(badge);
        s.appendChild(removeBtn);
        grid.appendChild(s);

        const reader = new FileReader();
        reader.onload = ev => { img.src = ev.target.result; };
        reader.readAsDataURL(file);
    });

    /* ── empty slots ── */
    for (let i = total; i < 3; i++) {
        const s = document.createElement('div');
        s.className = 'photo-slot';

        const num = document.createElement('div');
        num.className = 'slot-number';
        num.textContent = i + 1;

        const icon = document.createElement('div');
        icon.className = 'slot-empty-icon';
        icon.innerHTML = '<i class="fa-solid fa-plus"></i>';

        const label = document.createElement('div');
        label.className = 'slot-empty-label';
        label.textContent = t('photo_add');

        s.appendChild(num);
        s.appendChild(icon);
        s.appendChild(label);
        s.addEventListener('click', openPhotoInput);
        grid.appendChild(s);
    }

    /* dots */
    if (dotsEl) {
        dotsEl.innerHTML = [0,1,2].map(i =>
            `<div class="photo-dot ${i < total ? 'filled' : ''}"></div>`
        ).join('');
    }
    if (countEl) countEl.textContent = `${total}/3`;
}

function openPhotoInput() {
    const inp = document.getElementById('photo-file-input');
    if (inp) { inp.value = ''; inp.click(); }
}

window.photoInputChanged = function(input) {
    const files = Array.from(input.files);
    input.value = '';
    if (!files.length) return;
    const room = 3 - adPhotoCount();
    if (room <= 0) { showToast(t('photo_limit'), 'error'); return; }
    adSelectedFiles = [...adSelectedFiles, ...files.slice(0, room)];
    renderPhotoSlots();
};

// FIX 2: removeAdPhoto — global scope da qoladi lekin endi addEventListener ishlatiladi yuqorida
function removeAdPhoto(type, idx) {
    if (type === 'existing') {
        adExistingUrls.splice(idx, 1);
    } else {
        adSelectedFiles.splice(idx, 1);
    }
    renderPhotoSlots();
}
window.removeAdPhoto = removeAdPhoto;

function buildPhotoSection() {
    return `
        <div>
            <div class="photo-section-label">
                <i class="fa-solid fa-images"></i>
                <span>${t('goods_picture')}</span>
            </div>
            <input type="file" id="photo-file-input" accept="image/*" multiple
                   onchange="photoInputChanged(this)"
                   style="position:fixed;left:-9999px;top:-9999px;opacity:0;width:1px;height:1px;">
            <div class="photo-slots-grid" id="photo-slots-grid"></div>
            <div class="photo-counter">
                <div class="photo-counter-left">
                    <i class="fa-solid fa-camera-retro"></i>
                    <span id="photo-count-text">0/3</span>
                    <span style="color:#334155;">rasm</span>
                </div>
                <div class="photo-counter-dots" id="photo-counter-dots">
                    <div class="photo-dot"></div>
                    <div class="photo-dot"></div>
                    <div class="photo-dot"></div>
                </div>
            </div>
        </div>`;
}

// =====================================================
// TOAST
// =====================================================
let _tt = null;
function showToast(msg, type = 'success') {
    if (_tt) clearTimeout(_tt);
    const ex = document.getElementById('toast-notification');
    if (ex) { ex.style.animation = 'slideOutRight .28s forwards'; setTimeout(() => ex.remove(), 280); }
    const el = document.createElement('div');
    el.id = 'toast-notification';
    el.style.cssText = 'position:fixed;top:1rem;right:1rem;z-index:10000;max-width:310px;';
    const bg   = type === 'success' ? '#059669' : '#dc2626';
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    el.innerHTML = `
        <div style="background:${bg};padding:10px 14px;border-radius:12px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.15);">
            <i class="fa-solid ${icon}" style="color:#fff;font-size:16px;flex-shrink:0;"></i>
            <p style="color:#fff;font-size:13px;font-weight:600;flex:1;margin:0;">${msg}</p>
            <button onclick="closeToast()" style="color:#fff;background:none;border:none;cursor:pointer;padding:2px 4px;font-size:14px;"><i class="fa-solid fa-times"></i></button>
        </div>`;
    document.body.appendChild(el);
    setTimeout(() => el.style.animation = 'slideInRight .28s forwards', 10);
    _tt = setTimeout(() => {
        el.style.animation = 'slideOutRight .28s forwards';
        setTimeout(() => el.remove(), 280);
    }, 3500);
}
function closeToast() {
    if (_tt) clearTimeout(_tt);
    const el = document.getElementById('toast-notification');
    if (el) { el.style.animation = 'slideOutRight .28s forwards'; setTimeout(() => el.remove(), 280); }
}

// =====================================================
// ADMIN LANGUAGE
// =====================================================
async function fetchAdminLanguage(tgId) {
    try {
        const data = await (await fetch(`${API_ADMIN}/get/${tgId}`)).json();
        userLanguage     = data.platform_language || 'uz';
        currentAdminUser = data;
        updateAllTexts();
    } catch { updateAllTexts(); }
}
function updateAllTexts() {
    const el = document.getElementById('page-title');
    if (el) el.textContent = t('dashboard');
    document.querySelectorAll('.nav-btn').forEach((b, i) => {
        const k = ['home','ads','clients','settings'][i];
        const sp = b.querySelector('span');
        if (sp && k) sp.textContent = t(k);
    });
}

// =====================================================
// STATE
// =====================================================
const state = {
    stats: { ads:0, clients:0, revenue:'0', views:'0' },
    ads: [], clients: [],
    editingAdId: null, editingClientId: null, viewingAdId: null,
    adsFilter: { search:'', condition:'', ram:'', rom:'', region:'', advOpen:false }
};

// =====================================================
// API
// =====================================================
async function fetchAllAds() {
    try {
        const data = await (await fetch(`${API_ADS}/get/all`)).json();
        state.ads = data || [];
        state.stats.ads   = state.ads.length;
        state.stats.views = state.ads.reduce((s,a) => s + (Number(a.views)||0), 0);
        const R = 12500;
        state.stats.revenue = state.ads.reduce((s,a) => {
            const v = Number(a.price)||0;
            return s + (a.price_currency==='uzs' ? v/R : v);
        }, 0).toFixed(2);
    } catch { showToast(t('error'), 'error'); }
}

async function fetchAllClients() {
    try {
        const data = await (await fetch(`${API_CLIENTS}/get/all`)).json();
        state.clients       = data || [];
        state.stats.clients = state.clients.length;
    } catch { showToast(t('error'), 'error'); }
}

// =====================================================
// apiUpdateAd — endi submitUpdateAd dan chaqirilmaydi
// (submitUpdateAd to'g'ridan fetch qiladi)
// Lekin boshqa joylarda ishlatilishi mumkin, saqlab qo'yamiz
// =====================================================
async function apiUpdateAd(id, bodyOrFd) {
    try {
        const isJson = !(bodyOrFd instanceof FormData);
        const res = await fetch(`${API_ADS}/update/${id}`, {
            method:  'PUT',
            headers: isJson ? { 'Content-Type': 'application/json' } : {},
            body:    isJson ? JSON.stringify(bodyOrFd) : bodyOrFd,
        });
        const data = await res.json();
        return { ok: res.ok, status: res.status, data };
    } catch(err) {
        console.error('apiUpdateAd error:', err);
        return { ok: false, status: 0, data: null };
    }
}

async function apiDeleteAd(id) {
    try {
        await fetch(`${API_ADS}/delete/${id}`, { method:'DELETE' });
        state.ads = state.ads.filter(a => a.id !== id);
        state.stats.ads = state.ads.length;
        return true;
    } catch { return false; }
}

async function apiUpdateClient(id, body) {
    try {
        return await (await fetch(`${API_CLIENTS}/update/${id}`, {
            method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
        })).json();
    } catch { return null; }
}

async function apiDeleteClient(id) {
    try {
        const r = await fetch(`${API_CLIENTS}/delete/${id}`, { method:'DELETE' });
        if (!r.ok) throw new Error();
        state.clients       = state.clients.filter(c => c.id !== id);
        state.stats.clients = state.clients.length;
        return true;
    } catch { return false; }
}

// =====================================================
// CAROUSEL
// =====================================================
function getPictures(ad) {
    const p = ad.goods_picture;
    if (Array.isArray(p) && p.length) return p;
    if (typeof p === 'string' && p.trim()) {
        try { const a = JSON.parse(p); if (Array.isArray(a) && a.length) return a; } catch {}
        return [p];
    }
    return [];
}

function buildCarousel(pics, id, extraClass = '') {
    const cls = 'carousel-wrap' + (extraClass ? ' '+extraClass : '');
    if (!pics || !pics.length) {
        return `<div class="${cls}"><div class="carousel-track"><div class="carousel-slide"><div class="no-img"><i class="fa-solid fa-image"></i></div></div></div></div>`;
    }
    if (pics.length === 1) {
        return `<div class="${cls}"><div class="carousel-track"><div class="carousel-slide"><img src="${pics[0]}" loading="lazy"></div></div></div>`;
    }
    const dots   = pics.map((_,i) => `<button class="c-dot ${i===0?'active':''}" onclick="cGoTo('${id}',${i},event)"></button>`).join('');
    const slides = pics.map(s   => `<div class="carousel-slide"><img src="${s}" loading="lazy"></div>`).join('');
    return `
        <div class="${cls}" id="cw-${id}" data-index="0" data-count="${pics.length}"
             ontouchstart="cTouch('${id}','start',event)" ontouchend="cTouch('${id}','end',event)">
            <div class="carousel-track" id="ct-${id}">${slides}</div>
            <button class="c-arrow c-prev" onclick="cMove('${id}',-1,event)"><i class="fa-solid fa-chevron-left"></i></button>
            <button class="c-arrow c-next" onclick="cMove('${id}',1,event)"><i class="fa-solid fa-chevron-right"></i></button>
            <div class="c-dots">${dots}</div>
            <div class="c-counter" id="cc-${id}">1/${pics.length}</div>
        </div>`;
}

function cSetSlide(id, index) {
    const wrap  = document.getElementById(`cw-${id}`);
    const track = document.getElementById(`ct-${id}`);
    if (!wrap || !track) return;
    const count = parseInt(wrap.dataset.count);
    index = ((index % count) + count) % count;
    wrap.dataset.index = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    wrap.querySelectorAll('.c-dot').forEach((d,i) => d.classList.toggle('active', i===index));
    const cc = document.getElementById(`cc-${id}`);
    if (cc) cc.textContent = `${index+1}/${count}`;
    document.querySelectorAll(`[id^="dthumb-${id}-"]`).forEach((th, i) => {
        th.style.borderColor = i===index ? 'rgba(245,158,11,.8)' : 'rgba(255,255,255,.08)';
    });
}

window.cMove  = (id,dir,e) => { e&&e.stopPropagation(); const w=document.getElementById(`cw-${id}`); if(w) cSetSlide(id,parseInt(w.dataset.index)+dir); };
window.cGoTo  = (id,i,e)   => { e&&e.stopPropagation(); cSetSlide(id,i); };

const _ctd = {};
window.cTouch = (id,type,e) => {
    if (type==='start') { _ctd[id]=e.changedTouches[0].clientX; return; }
    if (!_ctd[id]) return;
    const dx = e.changedTouches[0].clientX - _ctd[id];
    if (Math.abs(dx)>40) { const w=document.getElementById(`cw-${id}`); if(w) cSetSlide(id,parseInt(w.dataset.index)+(dx<0?1:-1)); }
    delete _ctd[id];
};

// =====================================================
// NAVIGATION
// =====================================================
function navigate(page) {
    const content = document.getElementById('app-content');
    const title   = document.getElementById('page-title');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('nav-active'));
    const ab = document.querySelector(`.nav-btn[data-page="${page}"]`);
    if (ab) ab.classList.add('nav-active');
    content.style.opacity = '0';
    setTimeout(() => { renderPage(page); content.style.opacity = '1'; }, 80);
    if (title) title.textContent = t(page) || page;
}

// =====================================================
// PAGES
// =====================================================
function renderPage(page) {
    const content = document.getElementById('app-content');

    /* ─── DASHBOARD ─────────────────────────────────── */
    if (page === 'dashboard') {
        content.innerHTML = `
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:18px;">
                ${rStat(t('total_ads'), state.stats.ads,         'fa-rectangle-ad','#3b82f6','rgba(59,130,246,.12)')}
                ${rStat(t('clients'),   state.stats.clients,     'fa-users',       '#10b981','rgba(16,185,129,.12)')}
                ${rStat(t('revenue'),   '$'+state.stats.revenue, 'fa-dollar-sign', '#f59e0b','rgba(245,158,11,.12)')}
                ${rStat(t('views'),     state.stats.views,       'fa-eye',         '#a78bfa','rgba(167,139,250,.12)')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <span style="font-size:14px;font-weight:700;">${t('popular_ads')}</span>
                <button onclick="navigate('ads')" style="font-size:11px;color:#f59e0b;background:none;border:none;cursor:pointer;font-weight:600;">${t('view_all')} →</button>
            </div>
            <div class="ads-grid">
                ${state.ads.slice(0,3).map(renderAdCard).join('') || `<p style="color:#64748b;font-size:12px;">${t('no_ads')}</p>`}
            </div>`;
    }

    /* ─── ADS ───────────────────────────────────────── */
    else if (page === 'ads') {
        if (state.viewingAdId) {
            const ad = state.ads.find(a => a.id === state.viewingAdId);
            if (ad) { content.innerHTML = renderAdDetail(ad); return; }
            state.viewingAdId = null;
        }
        const f = state.adsFilter;
        const activeCount = countActiveFilters();
        content.innerHTML = `
            <div style="margin-bottom:12px;">
                <div style="display:flex;gap:8px;margin-bottom:8px;">
                    <div class="search-wrap" style="flex:1;">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="text" id="ad-search" placeholder="${t('search_ads')}"
                               value="${f.search}" oninput="handleAdSearch(this.value)" style="width:100%;">
                    </div>
                    <button class="adv-toggle-btn ${f.advOpen?'open':''}" onclick="toggleAdvFilter()" id="adv-toggle-btn">
                        <i class="fa-solid fa-sliders"></i> ${t('advanced')}
                        ${activeCount ? `<span class="adv-badge">${activeCount}</span>` : ''}
                    </button>
                </div>
                <div id="adv-filter-panel" style="display:${f.advOpen?'block':'none'};">
                    ${f.advOpen ? renderAdvancedFilter() : ''}
                </div>
                <div style="margin-top:8px;margin-bottom:6px;">
                    <span style="font-size:11px;color:#64748b;" id="ads-count-label">${getFilteredAds().length} ${t('ads')}</span>
                </div>
            </div>
            <div class="ads-grid" id="ads-list">
                ${renderAdsGrid(getFilteredAds())}
            </div>`;
    }

    /* ─── CLIENTS ───────────────────────────────────── */
    else if (page === 'clients') {
        content.innerHTML = `
            <div style="margin-bottom:12px;">
                <div class="search-wrap" style="margin-bottom:8px;">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="client-search" placeholder="${t('search_clients')}"
                           oninput="filterClients(this.value)" style="width:100%;">
                </div>
                <span style="font-size:11px;color:#64748b;">${state.clients.length} ${t('clients_count')}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;" id="clients-list">
                ${state.clients.length
                    ? state.clients.map(renderClientCard).join('')
                    : `<p style="color:#64748b;font-size:12px;">${t('no_clients')}</p>`}
            </div>`;
    }

    /* ─── EDIT AD ───────────────────────────────────── */
    else if (page === 'edit-ad') {
        const ad = state.ads.find(a => a.id === state.editingAdId);
        if (!ad) { navigate('ads'); return; }

        const conds = [
            {value:'yangi',            label:t('cond_yangi')},
            {value:'ishlatilgan',      label:t('cond_ishlatilgan')},
            {value:'qisman tiklangan', label:t('cond_tiklangan')}  // DB ga 'qisman tiklangan' yuboriladi
        ];

        content.innerHTML = `
            <div class="form-card">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
                    <button onclick="navigate('ads')"
                            style="width:32px;height:32px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:9px;color:#94a3b8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;flex-shrink:0;">
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>
                    <span style="font-size:15px;font-weight:800;color:#fbbf24;">${t('edit_ad')}</span>
                </div>

                <form onsubmit="event.preventDefault(); submitUpdateAd();" style="display:flex;flex-direction:column;gap:0;">

                    <label class="modal-label">${t('ad_name')}</label>
                    <input type="text" id="ad-name" required placeholder="${t('ad_name_ph')}"
                           style="width:100%;" value="${escHtml(ad.advertisement_name||'')}">

                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                            <label class="modal-label">${t('price')}</label>
                            <input type="number" id="ad-price" required placeholder="${t('price_ph')}"
                                   style="width:100%;" value="${ad.price||''}">
                        </div>
                        <div>
                            <label class="modal-label">${t('currency')}</label>
                            <select id="ad-price-currency" style="width:100%;">
                                <option value="uzs" ${ad.price_currency!=='usd'?'selected':''}>UZS</option>
                                <option value="usd" ${ad.price_currency==='usd'?'selected':''}>USD</option>
                            </select>
                        </div>
                    </div>

                    <label class="modal-label">${t('model')}</label>
                    <input type="text" id="ad-model" placeholder="iPhone 15 Pro"
                           style="width:100%;" value="${escHtml(ad.model||'')}">

                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                        <div>
                            <label class="modal-label">RAM</label>
                            <select id="ad-ram" style="width:100%;">
                                <option value="">—</option>
                                ${RAM_OPTIONS.map(v=>`<option value="${v}" ${ad.ram===v?'selected':''}>${v}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="modal-label">ROM</label>
                            <select id="ad-rom" style="width:100%;">
                                <option value="">—</option>
                                ${ROM_OPTIONS.map(v=>`<option value="${v}" ${ad.rom===v?'selected':''}>${v}</option>`).join('')}
                            </select>
                        </div>
                    </div>

                    <label class="modal-label">${t('region')}</label>
                    <select id="ad-region" style="width:100%;">
                        <option value="">${t('all_regions')}</option>
                        ${REGIONS.map(r=>`<option value="${r}" ${ad.region===r?'selected':''}>${r}</option>`).join('')}
                    </select>

                    <label class="modal-label">${t('condition')}</label>
                    <select id="ad-condition" required style="width:100%;">
                        ${conds.map(c=>`<option value="${c.value}" ${normalizeCondition(ad.goods_condition)===c.value?'selected':''}>${c.label}</option>`).join('')}
                    </select>

                    <label class="modal-label">${t('description')}</label>
                    <textarea id="ad-description" rows="3" placeholder="${t('description')}"
                              style="width:100%;resize:none;">${escHtml(ad.short_description||'')}</textarea>

                    <hr class="form-sep">
                    ${buildPhotoSection()}
                    <hr class="form-sep">

                    <div style="display:flex;gap:8px;margin-top:2px;">
                        <button type="submit" class="btn-primary"
                                style="flex:1;padding:11px;display:flex;align-items:center;justify-content:center;gap:7px;">
                            <i class="fa-solid fa-floppy-disk"></i> ${t('update')}
                        </button>
                        <button type="button" onclick="navigate('ads')"
                                style="flex:1;padding:11px;color:#64748b;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:10px;font-weight:700;cursor:pointer;font-size:13px;">
                            ${t('cancel')}
                        </button>
                    </div>
                </form>
            </div>`;

        setTimeout(() => {
            adExistingUrls  = getPictures(ad);
            adSelectedFiles = [];
            renderPhotoSlots();
        }, 0);
    }

    /* ─── PROFILE ───────────────────────────────────── */
    else if (page === 'profile') {
        content.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;text-align:center;padding:28px 0 16px;">
                <div style="width:76px;height:76px;border-radius:20px;background:linear-gradient(135deg,#fbbf24,#f97316);display:flex;align-items:center;justify-content:center;margin-bottom:12px;box-shadow:0 8px 28px rgba(245,158,11,.3);font-size:30px;font-weight:800;color:white;">
                    ${(currentAdminUser?.name||currentAdminUser?.username||'A')[0].toUpperCase()}
                </div>
                <h2 style="font-size:16px;font-weight:800;margin-bottom:3px;">@${currentAdminUser?.username||'Admin'}</h2>
                <p style="color:#f59e0b;font-size:11px;font-weight:600;margin-bottom:22px;">System Administrator</p>
                <div style="width:100%;display:flex;flex-direction:column;gap:8px;text-align:left;">
                    ${[['fa-user','Name',currentAdminUser?.name||'N/A'],
                       ['fa-phone',t('phone'),currentAdminUser?.phone||'N/A'],
                       ['fa-globe','Language',userLanguage.toUpperCase()]
                      ].map(([ic,lb,vl])=>`
                    <div class="stat-card" style="padding:12px 14px;display:flex;align-items:center;gap:12px;">
                        <div style="width:34px;height:34px;border-radius:9px;background:rgba(245,158,11,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                            <i class="fa-solid ${ic}" style="color:#f59e0b;font-size:13px;"></i>
                        </div>
                        <div>
                            <p style="font-size:10px;color:#64748b;margin-bottom:2px;font-weight:600;">${lb}</p>
                            <p style="font-size:13px;font-weight:700;">${vl}</p>
                        </div>
                    </div>`).join('')}
                </div>
            </div>`;
    }
}

// =====================================================
// HELPERS
// =====================================================
function escHtml(s) {
    return String(s)
        .replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function rStat(label, val, icon, color, bg) {
    return `
        <div class="stat-card" style="padding:13px;">
            <div style="width:34px;height:34px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;margin-bottom:10px;">
                <i class="fa-solid ${icon}" style="color:${color};font-size:14px;"></i>
            </div>
            <p style="font-size:19px;font-weight:800;line-height:1;">${val}</p>
            <p style="font-size:9px;color:#94a3b8;text-transform:uppercase;font-weight:700;letter-spacing:.06em;margin-top:3px;">${label}</p>
        </div>`;
}

function renderAdCard(ad) {
    const pics = getPictures(ad);
    const cId  = `c${ad.id}`;
    const cl   = getConditionLabel(ad.goods_condition);
    const cc   = getConditionClass(ad.goods_condition);
    const pr   = ad.price_currency==='usd'
        ? `$${Number(ad.price).toLocaleString()}`
        : `${Number(ad.price).toLocaleString()} UZS`;
    return `
        <div class="ad-card" onclick="viewAdDetail(${ad.id})">
            ${buildCarousel(pics, cId)}
            <div class="ad-card-body">
                <div class="ad-card-title">${ad.advertisement_name||'No Name'}</div>
                <div class="ad-card-meta">
                    ${ad.model  ? `<span class="meta-chip"><i class="fa-solid fa-mobile" style="color:#f59e0b;font-size:8px;"></i> ${ad.model.toUpperCase()}</span>` : ''}
                    ${ad.ram    ? `<span class="meta-chip"><i class="fa-solid fa-microchip" style="font-size:8px;"></i> ${ad.ram}</span>` : ''}
                    ${ad.rom    ? `<span class="meta-chip"><i class="fa-solid fa-hard-drive" style="font-size:8px;"></i> ${ad.rom}</span>` : ''}
                    ${ad.region ? `<span class="meta-chip region-badge"><i class="fa-solid fa-location-dot"></i> ${ad.region}</span>` : ''}
                    <span class="cond-badge ${cc}">${cl}</span>
                </div>
                <div class="ad-card-footer">
                    <span class="ad-price">${pr}</span>
                    <span class="ad-views"><i class="fa-solid fa-eye"></i> ${ad.views||0}</span>
                    <button class="ad-menu-btn" onclick="event.stopPropagation();showAdMenu(${ad.id})">
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </button>
                </div>
            </div>
        </div>`;
}

function renderAdsGrid(ads) {
    if (!ads.length) return `<p style="color:#64748b;font-size:12px;grid-column:1/-1;text-align:center;padding:24px 0;">${t('no_ads')}</p>`;
    return ads.map(renderAdCard).join('');
}

function renderAdDetail(ad) {
    const pics = getPictures(ad);
    const cId  = `det${ad.id}`;
    const cl   = getConditionLabel(ad.goods_condition);
    const cc   = getConditionClass(ad.goods_condition);
    const pr   = ad.price_currency==='usd'
        ? `$${Number(ad.price).toLocaleString()}`
        : `${Number(ad.price).toLocaleString()} UZS`;
    return `
        <div>
            <div style="margin-bottom:16px;box-shadow:0 8px 32px rgba(0,0,0,.3);">
                ${pics.length
                    ? buildCarousel(pics, cId, 'carousel-detail')
                    : `<div class="carousel-detail" style="height:220px;background:rgba(11,17,32,.9);display:flex;align-items:center;justify-content:center;">
                          <i class="fa-solid fa-image" style="font-size:3rem;color:#f59e0b;opacity:.4;"></i>
                       </div>`}
            </div>

            ${pics.length > 1 ? `
            <div style="display:flex;gap:6px;margin-bottom:14px;overflow-x:auto;padding-bottom:2px;">
                ${pics.map((src,i) => `
                    <div id="dthumb-${cId}-${i}" onclick="cSetSlide('${cId}',${i})"
                         style="width:52px;height:52px;border-radius:9px;overflow:hidden;flex-shrink:0;cursor:pointer;
                                border:2px solid ${i===0?'rgba(245,158,11,.8)':'rgba(255,255,255,.08)'};transition:border-color .2s;">
                        <img src="${src}" style="width:100%;height:100%;object-fit:cover;">
                    </div>`).join('')}
            </div>` : ''}

            <div style="margin-bottom:14px;">
                <h1 style="font-size:20px;font-weight:800;margin-bottom:8px;line-height:1.2;">${ad.advertisement_name||'No Name'}</h1>
                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
                    <span style="font-size:22px;font-weight:800;color:#fbbf24;">${pr}</span>
                    <span class="cond-badge ${cc}">${cl}</span>
                    ${ad.region ? `<span class="meta-chip region-badge"><i class="fa-solid fa-location-dot"></i> ${ad.region}</span>` : ''}
                </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
                ${[['fa-mobile',t('model'),ad.model||'N/A'],
                   ['fa-microchip','RAM',ad.ram||'N/A'],
                   ['fa-hard-drive','ROM',ad.rom||'N/A'],
                   ['fa-eye',t('views_label'),ad.views||0]
                  ].map(([ic,lb,vl]) => `
                <div class="stat-card" style="padding:11px;">
                    <p style="font-size:9px;color:#64748b;text-transform:uppercase;font-weight:700;margin-bottom:5px;">
                        <i class="fa-solid ${ic}" style="color:#f59e0b;"></i> ${lb}
                    </p>
                    <p style="font-size:14px;font-weight:700;">${vl}</p>
                </div>`).join('')}
            </div>

            <div class="stat-card" style="padding:14px;margin-bottom:14px;">
                <p style="font-size:9px;color:#64748b;text-transform:uppercase;font-weight:700;margin-bottom:7px;">
                    <i class="fa-solid fa-align-left" style="color:#f59e0b;margin-right:4px;"></i>${t('description')}
                </p>
                <p style="font-size:13px;line-height:1.7;color:#cbd5e1;">${ad.short_description||'—'}</p>
            </div>

            <div style="display:flex;gap:8px;">
                <button onclick="viewAdDetailBack()"
                        style="flex:1;padding:11px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:11px;color:#94a3b8;font-weight:700;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
                    <i class="fa-solid fa-arrow-left"></i> ${t('back')}
                </button>
                <button onclick="showAdMenu(${ad.id})" class="btn-primary"
                        style="flex:1;padding:11px;font-size:12px;display:flex;align-items:center;justify-content:center;gap:6px;">
                    <i class="fa-solid fa-pen-to-square"></i> ${t('edit_ad')}
                </button>
            </div>
        </div>`;
}

function renderClientCard(c) {
    return `
        <div class="client-card">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">
                <div style="width:38px;height:38px;border-radius:11px;background:rgba(245,158,11,.13);display:flex;align-items:center;justify-content:center;color:#f59e0b;font-size:15px;font-weight:800;flex-shrink:0;">
                    ${c.name ? c.name[0].toUpperCase() : '?'}
                </div>
                <div style="min-width:0;flex:1;">
                    <h4 style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name||'N/A'}</h4>
                    <p style="font-size:10px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">@${c.tg_username||'unknown'}</p>
                </div>
            </div>
            <button onclick="showClientActions(${c.id})"
                    style="background:none;border:none;color:#64748b;cursor:pointer;padding:6px 8px;font-size:14px;border-radius:8px;transition:all .2s;"
                    onmouseover="this.style.color='#f59e0b';this.style.background='rgba(245,158,11,.08)'"
                    onmouseout="this.style.color='#64748b';this.style.background='none'">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
        </div>`;
}

// =====================================================
// ADVANCED FILTER
// =====================================================
function countActiveFilters() {
    const f = state.adsFilter;
    return [f.condition, f.ram, f.rom, f.region].filter(Boolean).length;
}

function renderAdvancedFilter() {
    const f = state.adsFilter;
    const conds = [
        {value:'yangi',       label:t('cond_yangi')},
        {value:'ishlatilgan', label:t('cond_ishlatilgan')},
        {value:'tiklangan',   label:t('cond_tiklangan')}
    ];
    const pill = (key, val, label) => `
        <button class="filter-pill ${f[key]===val?'active':''}" onclick="setAdFilter('${key}','${val}')">
            ${label}<span class="pill-x"><i class="fa-solid fa-xmark"></i></span>
        </button>`;

    const active = countActiveFilters();
    return `
        <div class="adv-panel">
            <div class="filter-group-title">${t('condition')}</div>
            <div class="filter-pills">
                ${conds.map(c => pill('condition', c.value, c.label)).join('')}
            </div>
            <div class="filter-group-title">RAM</div>
            <div class="filter-pills">
                ${RAM_OPTIONS.map(v => pill('ram', v, v)).join('')}
            </div>
            <div class="filter-group-title">ROM</div>
            <div class="filter-pills">
                ${ROM_OPTIONS.map(v => pill('rom', v, v)).join('')}
            </div>
            <div class="filter-group-title">${t('region')}</div>
            <div class="filter-pills">
                ${REGIONS.map(r => pill('region', r, r)).join('')}
            </div>
            ${active > 0 ? `
            <div class="filter-reset-row">
                <button class="btn-reset-all" onclick="resetAllFilters()">
                    <i class="fa-solid fa-rotate-left"></i> ${t('reset_all')} (${active})
                </button>
            </div>` : ''}
        </div>`;
}

function getFilteredAds() {
    const f = state.adsFilter;
    let list = [...state.ads];
    if (f.search) {
        const q = f.search.toLowerCase();
        list = list.filter(a =>
            (a.advertisement_name||'').toLowerCase().includes(q) ||
            (a.model||'').toLowerCase().includes(q));
    }
    if (f.condition) list = list.filter(a => normalizeCondition(a.goods_condition) === f.condition);
    if (f.ram)       list = list.filter(a => a.ram === f.ram);
    if (f.rom)       list = list.filter(a => a.rom === f.rom);
    if (f.region)    list = list.filter(a => a.region === f.region);
    return list;
}

function refreshAdsGrid() {
    const filtered = getFilteredAds();
    const grid  = document.getElementById('ads-list');
    const label = document.getElementById('ads-count-label');
    if (grid)  grid.innerHTML  = renderAdsGrid(filtered);
    if (label) label.textContent = `${filtered.length} ${t('ads')}`;
}

function refreshAdvPanel() {
    const panel = document.getElementById('adv-filter-panel');
    if (panel && state.adsFilter.advOpen) panel.innerHTML = renderAdvancedFilter();
    const btn = document.getElementById('adv-toggle-btn');
    if (btn) {
        const ac = countActiveFilters();
        btn.innerHTML = `<i class="fa-solid fa-sliders"></i> ${t('advanced')} ${ac ? `<span class="adv-badge">${ac}</span>` : ''}`;
        btn.classList.toggle('open', state.adsFilter.advOpen);
    }
}

window.handleAdSearch = val => { state.adsFilter.search = val; refreshAdsGrid(); };

window.setAdFilter = (key, val) => {
    state.adsFilter[key] = state.adsFilter[key] === val ? '' : val;
    refreshAdvPanel();
    refreshAdsGrid();
};

window.resetAllFilters = () => {
    state.adsFilter.condition = '';
    state.adsFilter.ram       = '';
    state.adsFilter.rom       = '';
    state.adsFilter.region    = '';
    refreshAdvPanel();
    refreshAdsGrid();
};

window.toggleAdvFilter = () => {
    state.adsFilter.advOpen = !state.adsFilter.advOpen;
    const panel = document.getElementById('adv-filter-panel');
    const btn   = document.getElementById('adv-toggle-btn');
    if (panel) {
        panel.style.display = state.adsFilter.advOpen ? 'block' : 'none';
        panel.innerHTML = state.adsFilter.advOpen ? renderAdvancedFilter() : '';
    }
    if (btn) btn.classList.toggle('open', state.adsFilter.advOpen);
};

window.filterClients = query => {
    const f = !query
        ? state.clients
        : state.clients.filter(c =>
            c.name?.toLowerCase().includes(query.toLowerCase()) ||
            c.tg_username?.toLowerCase().includes(query.toLowerCase()));
    const el = document.getElementById('clients-list');
    if (el) el.innerHTML = f.length
        ? f.map(renderClientCard).join('')
        : `<p style="color:#64748b;font-size:12px;">${t('no_clients')}</p>`;
};

window.viewAdDetail    = id => { state.viewingAdId = id;   navigate('ads'); };
window.viewAdDetailBack= ()  => { state.viewingAdId = null; navigate('ads'); };

// =====================================================
// submitUpdateAd — ikki bosqichli rasm update:
//
// MUAMMO: Server Joi validation adsUpdateSchema da
//   goods_picture: Joi.array().items(Joi.string().uri())
//   deb belgilangan. multipart/form-data orqali string
//   yuborilsa Joi reject qiladi. existing_urls schema da
//   yo'q → "is not allowed" xatosi chiqadi.
//
// YECHIM:
//   BOSQICH 1) Yangi fayllar bor → POST /upload (multipart)
//              → server Cloudinary URL larini qaytaradi
//   BOSQICH 2) Barcha URL lar (existing + yangi) ni
//              application/json bilan PUT /update/:id ga
//              yuboramiz → server B) holat: req.body.goods_picture
//              array sifatida keladi, Joi qabul qiladi ✓
// =====================================================
async function submitUpdateAd() {
    const name        = document.getElementById('ad-name')?.value?.trim();
    const price       = document.getElementById('ad-price')?.value;
    const currency    = document.getElementById('ad-price-currency')?.value || 'uzs';
    const condition   = document.getElementById('ad-condition')?.value;
    const model       = document.getElementById('ad-model')?.value?.trim();
    const ram         = document.getElementById('ad-ram')?.value;
    const rom         = document.getElementById('ad-rom')?.value;
    const region      = document.getElementById('ad-region')?.value;
    const description = document.getElementById('ad-description')?.value?.trim();

    if (!name || !price || !condition || !model || !description) {
        showToast(t('all_fields'), 'error'); return;
    }
    const total = adPhotoCount();
    if (total === 0) { showToast(t('photo_min'), 'error'); return; }
    if (total > 3)   { showToast(t('photo_limit'), 'error'); return; }

    // Submit tugmasini lock qilish
    const submitBtn = document.querySelector('button[type="submit"]');
    const lockBtn   = () => {
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Yuklanmoqda...';
        }
    };
    const unlockBtn = () => {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> ${t('update')}`;
        }
    };
    lockBtn();

    try {
        // ── BOSQICH 1: Yangi fayllar bo'lsa → /upload endpoint ga yuborish ──
        // Server POST /upload → { urls: ["https://cloudinary.com/..."] } qaytaradi
        let newCloudinaryUrls = [];
        if (adSelectedFiles.length > 0) {
            const uploadFd = new FormData();
            adSelectedFiles.forEach(file => uploadFd.append('goods_picture', file));

            const uploadRes  = await fetch(`${API_ADS}/upload`, { method: 'POST', body: uploadFd });
            const uploadData = await uploadRes.json();

            if (!uploadRes.ok) {
                showToast(uploadData?.message || 'Rasm yuklashda xato', 'error');
                unlockBtn();
                return;
            }
            newCloudinaryUrls = Array.isArray(uploadData.urls) ? uploadData.urls : [];
        }

        // ── Barcha rasmlar: [saqlanib qolgan eski + yangi yuklangan] ──
        const allPictureUrls = [...adExistingUrls, ...newCloudinaryUrls];

        if (allPictureUrls.length === 0) { showToast(t('photo_min'), 'error'); unlockBtn(); return; }
        if (allPictureUrls.length > 3)   { showToast(t('photo_limit'), 'error'); unlockBtn(); return; }

        // ── BOSQICH 2: PUT /update/:id → application/json ──
        // Joi adsUpdateSchema: goods_picture = Joi.array().items(Joi.string().uri())
        // JSON body orqali to'g'ridan array yuboriladi → Joi qabul qiladi ✓
        // multipart/form-data ISHLATILMAYDI — chunki Joi string ni reject qiladi
        const jsonBody = {
            advertisement_name: name,
            price:              parseFloat(price),
            price_currency:     currency,
            goods_condition:    condition,
            model:              model       || undefined,
            ram:                ram         || undefined,
            rom:                rom         || undefined,
            region:             region      || undefined,
            short_description:  description,
            goods_picture:      allPictureUrls,   // ← array → Joi.array() ✓
        };

        // undefined qiymatlarni o'chirish (Joi optional fieldlar uchun)
        Object.keys(jsonBody).forEach(k => {
            if (jsonBody[k] === undefined) delete jsonBody[k];
        });

        const res  = await fetch(`${API_ADS}/update/${state.editingAdId}`, {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(jsonBody),
        });
        const data = await res.json();

        if (res.ok) {
            showToast(t('ad_updated'), 'success');

            // Local state ni yangilash
            const idx = state.ads.findIndex(a => a.id === state.editingAdId);
            if (idx !== -1) {
                state.ads[idx] = {
                    ...state.ads[idx],
                    advertisement_name: name,
                    price,
                    price_currency:    currency,
                    goods_condition:   condition,
                    model,
                    ram:    ram    || state.ads[idx].ram,
                    rom:    rom    || state.ads[idx].rom,
                    region: region || state.ads[idx].region,
                    short_description: description,
                    goods_picture: data?.goods_picture ?? allPictureUrls,
                };
            }

            state.editingAdId = null;
            adSelectedFiles   = [];
            adExistingUrls    = [];

            await fetchAllAds();
            navigate('ads');
        } else {
            const errMsg = data?.message || data?.error || `Xato (${res.status})`;
            showToast(errMsg, 'error');
            console.error('Update failed:', data);
            unlockBtn();
        }

    } catch (err) {
        console.error('submitUpdateAd exception:', err);
        showToast(t('error'), 'error');
        unlockBtn();
    }
}

// =====================================================
// MODALS
// =====================================================
window.showAdMenu = id => {
    const container = document.getElementById('modal-container');
    const ad = state.ads.find(a => a.id === id);
    if (!ad) return;

    const B = `width:100%;padding:10px 12px;background:none;border:none;border-radius:9px;text-align:left;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:10px;transition:background .15s;`;
    container.innerHTML = `
        <div class="modal-box">
            <span class="modal-title">${ad.advertisement_name}</span>
            <button style="${B}color:#f1f5f9;"
                    onmouseover="this.style.background='rgba(255,255,255,.06)'" onmouseout="this.style.background='none'"
                    onclick="openEditAd(${id}); closeModal();">
                <i class="fa-solid fa-pen-to-square" style="color:#60a5fa;width:16px;"></i> ${t('edit_ad')}
            </button>
            <button style="${B}color:#f1f5f9;"
                    onmouseover="this.style.background='rgba(255,255,255,.06)'" onmouseout="this.style.background='none'"
                    onclick="showPostModal(${id})">
                <i class="fa-solid fa-paper-plane" style="color:#10b981;width:16px;"></i> ${t('post_to_telegram')}
            </button>
            <button style="${B}color:#f87171;"
                    onmouseover="this.style.background='rgba(248,113,113,.08)'" onmouseout="this.style.background='none'"
                    onclick="confirmDeleteAd(${id})">
                <i class="fa-solid fa-trash" style="width:16px;"></i> ${t('delete')}
            </button>
            <hr style="border-color:rgba(255,255,255,.07);margin:10px 0;">
            <button style="width:100%;padding:8px;color:#64748b;background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;" onclick="closeModal()">${t('close')}</button>
        </div>`;
    container.classList.add('show');
};

window.openEditAd = id => {
    state.editingAdId  = id;
    state.viewingAdId  = null;
    navigate('edit-ad');
};

window.confirmDeleteAd = async id => {
    if (confirm(t('delete') + '?')) {
        const ok = await apiDeleteAd(id);
        showToast(ok ? 'Deleted ✓' : t('error'), ok ? 'success' : 'error');
        closeModal();
        navigate('ads');
    }
};

window.showPostModal = adId => {
    const container = document.getElementById('modal-container');
    container.innerHTML = `
        <div class="modal-box">
            <span class="modal-title">${t('post_to_telegram')}</span>
            <button onclick="submitShareToTelegram(${adId})" class="btn-primary" style="width:100%;padding:11px;margin-bottom:6px;">${t('post_to_telegram')}</button>
            <button onclick="closeModal()" style="width:100%;padding:9px;color:#64748b;background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;">${t('cancel')}</button>
        </div>`;
    container.classList.add('show');
};

window.submitShareToTelegram = async adId => {
    // const un = document.getElementById('share-tg-username')?.value?.trim();
    const ad = state.ads.find(a => a.id === adId);
    // if (!un)                  { showToast(t('all_fields'), 'error'); return; }
    // if (!un.startsWith('@'))  { showToast('Username must start with @', 'error'); return; }
    try {
        const res  = await fetch(`${API_ADS}/share`, {
            method:'POST', headers:{'Content-Type':'application/json'},
            body: JSON.stringify({ adId, clientId:ad?.clientId||null })
        });
        const data = await res.json();
        if (res.ok && (data.success || data.message)) { showToast('Shared ✓', 'success'); closeModal(); }
        else showToast(data?.error || data?.message || t('error'), 'error');
    } catch { showToast(t('error'), 'error'); }
};

window.showClientActions = id => {
    const c = state.clients.find(cl => cl.id === id);
    if (!c) { showToast(t('error'), 'error'); return; }
    const container = document.getElementById('modal-container');
    container.innerHTML = `
        <div class="modal-box">
            <span class="modal-title">${c.name}</span>
            <div style="background:rgba(255,255,255,.04);border-radius:11px;padding:11px 13px;margin-bottom:14px;">
                <p style="font-size:12px;color:#94a3b8;margin-bottom:5px;display:flex;align-items:center;gap:7px;"><i class="fa-solid fa-phone" style="color:#f59e0b;width:14px;"></i>${c.phone||'N/A'}</p>
                <p style="font-size:12px;color:#94a3b8;display:flex;align-items:center;gap:7px;"><i class="fa-brands fa-telegram" style="color:#f59e0b;width:14px;"></i>@${c.tg_username||'unknown'}</p>
            </div>
            <button class="btn-primary" style="width:100%;padding:11px;margin-bottom:7px;" onclick="showEditClientModal(${c.id});">${t('edit_client')}</button>
            <button onclick="confirmDeleteClient(${c.id})" style="width:100%;padding:11px;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);border-radius:10px;font-weight:700;font-size:12px;cursor:pointer;margin-bottom:7px;">${t('delete')}</button>
            <button onclick="closeModal()" style="width:100%;padding:9px;color:#64748b;background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;">${t('close')}</button>
        </div>`;
    container.classList.add('show');
};

window.showEditClientModal = id => {
    const c = state.clients.find(cl => cl.id === id);
    if (!c) { showToast(t('error'), 'error'); return; }
    state.editingClientId = id;
    const container = document.getElementById('modal-container');
    container.innerHTML = `
        <div class="modal-box">
            <span class="modal-title">${t('edit_client')}</span>
            <form onsubmit="event.preventDefault(); submitUpdateClient();">
                <label class="modal-label">${t('ad_name')}</label>
                <input type="text" id="edit-client-name" value="${escHtml(c.name||'')}" required style="width:100%;margin-bottom:14px;">
                <div style="display:flex;gap:8px;">
                    <button type="submit" class="btn-primary" style="flex:1;padding:11px;">${t('update')}</button>
                    <button type="button" onclick="closeModal()" style="flex:1;padding:11px;color:#64748b;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:10px;font-weight:700;cursor:pointer;">${t('cancel')}</button>
                </div>
            </form>
        </div>`;
    container.classList.add('show');
};

window.submitUpdateClient = async () => {
    const name = document.getElementById('edit-client-name')?.value?.trim();
    if (!name) { showToast(t('all_fields'), 'error'); return; }
    try {
        const r = await apiUpdateClient(state.editingClientId, { name });
        if (r && r.id) {
            showToast(t('update_ok'), 'success');
            const idx = state.clients.findIndex(c => c.id === state.editingClientId);
            if (idx !== -1) state.clients[idx] = { ...state.clients[idx], name };
            state.editingClientId = null;
            await fetchAllClients();
            closeModal();
            navigate('clients');
        } else {
            showToast(r?.error || r?.message || t('error'), 'error');
        }
    } catch { showToast(t('error'), 'error'); }
};

window.confirmDeleteClient = async id => {
    if (confirm(t('delete') + '?')) {
        const ok = await apiDeleteClient(id);
        showToast(ok ? 'Deleted ✓' : t('error'), ok ? 'success' : 'error');
        closeModal();
        navigate('clients');
    }
};

window.closeModal = () => {
    const c = document.getElementById('modal-container');
    c.classList.remove('show');
    c.innerHTML = '';
};

document.getElementById('modal-container').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-container')) closeModal();
});

// =====================================================
// INIT
// =====================================================
window.addEventListener('load', async () => {
    const loader = document.getElementById('loaders');
    setTimeout(async () => {
        await fetchAllAds();
        await fetchAllClients();
        navigate('dashboard');
        loader.classList.add('hidden');
    }, 700);
});