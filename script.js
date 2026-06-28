/* NAV TOGGLE */
const burger = document.getElementById('hamburger');
const menu = document.getElementById('navMenu');
const bIcon = document.getElementById('hamburgerIcon');
burger.addEventListener('click', () => {
    menu.classList.toggle('open');
    bIcon.className = menu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    bIcon.className = 'fas fa-bars';
}));

/* BACK TO TOP */
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 500));
btt.addEventListener('click', () => window.scrollTo({
    top: 0,
    behavior: 'smooth'
}));

/* STAT COUNTER */
function countUp(el, target, suffix, duration) {
    let start = 0;
    const step = Math.ceil(target / (duration / 30));
    const id = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = start.toLocaleString('ar') + (suffix || '');
        if (start >= target) clearInterval(id);
    }, 30);
}
let counted = false;
const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
        counted = true;
        countUp(document.getElementById('sUsers'), 5000, '+', 1800);
        countUp(document.getElementById('sSat'), 98, '%', 1200);
    }
});
heroObs.observe(document.querySelector('.hero-stats'));

/* CURRENCY CALCULATOR */
const rates = {
    USD: 5200,
    SAR: 1386.67,
    AED: 1416.89,
    KWD: 16952,
    BHD: 13780,
    OMR: 13520,
    QAR: 1428.57,
    EUR: 5700,
    GBP: 6600,
    TRY: 152,
    EGP: 108,
    CNY: 720,
    INR: 62
};
const curNames = {
    USD: 'دولار أمريكي',
    SAR: 'ريال سعودي',
    AED: 'درهم إماراتي',
    KWD: 'دينار كويتي',
    BHD: 'دينار بحريني',
    OMR: 'ريال عماني',
    QAR: 'ريال قطري',
    EUR: 'يورو',
    GBP: 'جنيه إسترليني',
    TRY: 'ليرة تركية',
    EGP: 'جنيه مصري',
    CNY: 'يوان صيني',
    INR: 'روبية هندية'
};

function calcConvert() {
    const amt = parseFloat(document.getElementById('calcAmt').value) || 0;
    const cur = document.getElementById('calcCur').value;
    const result = amt * rates[cur];
    document.getElementById('calcResult').textContent = result.toLocaleString('ar') + ' ج.س';
    document.getElementById('calcEq').textContent = `${amt} ${curNames[cur]} = ${result.toLocaleString('ar')} جنيه سوداني`;
}
document.getElementById('calcAmt').addEventListener('input', calcConvert);
document.getElementById('calcCur').addEventListener('change', calcConvert);
document.getElementById('calcBtn').addEventListener('click', calcConvert);
calcConvert();

/* SERVICE CARD CLICK */
const iconMap = {
    'ستارلينك': '📡',
    'فيزا': '💳',
    'ماستر': '💳',
    'استرجاع': '🔐',
    'الدفع': '💸',
    'الدعم': '🎧',
    'default': '⚙️'
};

function getIcon(svc) {
    for (const [k, v] of Object.entries(iconMap)) {
        if (svc.includes(k)) return v;
    }
    return iconMap.default;
}
document.querySelectorAll('.svc-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.svc));
});

/* MODAL */
const modal = document.getElementById('modal');

function openModal(svcName) {
    document.getElementById('mSvc').textContent = svcName || '';
    document.getElementById('mIcon').textContent = getIcon(svcName || '');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}
modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});
