// SCISSOR Unisex Salon - High-Performance Interactive Logic

const BEAUTY_SERVICES = [
  {
    id: 'facials',
    name: 'Facial & Glow Care',
    category: 'Facials',
    duration: '45-60 min',
    description: 'Deep cleansing, gold glow polishing, diamond fruit facial, and hydration treatment.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'acrylic-nails',
    name: 'Acrylic Nails & Art',
    category: 'Nails & Lashes',
    duration: '60-90 min',
    description: 'Custom nail extensions, gel art, ombre polish, and chrome shine finish.',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'eyelashes',
    name: 'Eyelash Extensions',
    category: 'Nails & Lashes',
    duration: '45-75 min',
    description: 'Natural lash lift, classic and volume hybrid lash extensions for captivating eyes.',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'bridal-services',
    name: 'Bridal Makeovers & HD',
    category: 'Bridal & Spa',
    duration: '120-180 min',
    description: 'Complete luxury HD bridal makeup, airbrush styling, saree draping, and jewelry setting.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'pedicure',
    name: 'Pedicure & Foot Spa',
    category: 'Nails & Lashes',
    duration: '45-60 min',
    description: 'Dead skin exfoliation, softening herbal foot mask, cuticle care, and foot massage.',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling & Keratin',
    category: 'Facials',
    duration: '45-90 min',
    description: 'Blow-dry, party updos, keratin smoothening, and deep nourishing moisture spas.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'waxing',
    name: 'Full Body Waxing & Rica',
    category: 'Bridal & Spa',
    duration: '30-60 min',
    description: 'Painless honey and Rica waxing for silky smooth, glowing skin with soothing lotion.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'threading',
    name: 'Eyebrow Threading & Tint',
    category: 'Facials',
    duration: '15-20 min',
    description: 'Crisp eyebrow shaping, upper lip threading, and organic henna brow tinting.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  }
];

const HAIR_SERVICES = [
  {
    id: 'haircuts',
    name: 'Fade Cuts & Hair Styling',
    category: 'Haircuts & Locs',
    duration: '30-45 min',
    description: 'Skin fades, textured crop, pompadour, scissor cuts tailored to your face profile.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'shaving',
    name: 'Straight Razor Shaving',
    category: 'Beard & Shave',
    duration: '20-30 min',
    description: 'Hot towel prep, rich lathering cream, razor close shave, and aftershave balm.',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'beard-styling',
    name: 'Beard Trimming & Lineup',
    category: 'Beard & Shave',
    duration: '25-35 min',
    description: 'Precision clipper fade, cheekline razor carving, and organic beard oil treatment.',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'head-massage',
    name: 'Herbal Champi Massage',
    category: 'Spa & Treatments',
    duration: '30-45 min',
    description: 'Traditional ayurvedic warm oil head, neck, and shoulder pressure point massage.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'dreadlocks',
    name: 'Dreadlocks & Twists',
    category: 'Haircuts & Locs',
    duration: '60-120 min',
    description: 'Professional dreadlock creation, retwisting, interlocking, and maintenance care.',
    image: 'https://images.unsplash.com/photo-1517832606589-7629c3395909?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hair-color',
    name: 'Hair Coloring & Highlights',
    category: 'Haircuts & Locs',
    duration: '45-90 min',
    description: 'Global hair coloring, grey coverage, balayage, and blonde highlights.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hair-spa',
    name: 'Intense Hair Spa & Keratin',
    category: 'Spa & Treatments',
    duration: '45-60 min',
    description: 'Anti-dandruff, anti-hairfall, Moroccan oil deep conditioning and steam therapy.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'detan',
    name: 'Face Clean-up & D-Tan',
    category: 'Spa & Treatments',
    duration: '30-45 min',
    description: 'Sun tan removal, blackhead extraction, and instant soothing radiant face mask.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
  }
];

const GALLERY = [
  { title: 'SCISSOR Salon Studio & Lounge', tag: 'Interior', image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80' },
  { title: 'Signature Fade & Beard Sculpt', tag: 'Haircut', image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80' },
  { title: 'Bridal Makeovers & Glow', tag: 'Bridal', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80' },
  { title: 'Balayage & Color Artistry', tag: 'Color', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80' },
  { title: 'Acrylic Nails & Gel Polish', tag: 'Nails', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80' },
  { title: 'Ayurvedic Spa & Champi', tag: 'Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80' }
];

let showAllBeauty = false;
let showAllHair = false;
let activeBeautyFilter = 'all';
let activeHairFilter = 'all';

function renderBeautyServices() {
  const container = document.getElementById('beauty-services-grid');
  if (!container) return;

  let list = BEAUTY_SERVICES;
  if (activeBeautyFilter !== 'all') {
    list = list.filter(item => item.category === activeBeautyFilter);
  }

  const items = showAllBeauty ? list : list.slice(0, 4);
  container.innerHTML = items.map(s => `
    <div class="group relative flex flex-col rounded-2xl overflow-hidden bg-[#141418] border border-neutral-800/90 hover:border-[#dfb776]/60 transition-all duration-300 shadow-lg hover:shadow-2xl glow-box-hover cursor-pointer" onclick="selectServiceForBooking('${s.name}')">
      ${s.popular ? `
        <div class="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20">
          <span class="inline-flex items-center text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#B91C1C] text-white shadow-[0_0_12px_rgba(185,28,28,0.6)]">
            POPULAR
          </span>
        </div>
      ` : ''}
      <div class="relative h-32 sm:h-40 w-full overflow-hidden bg-neutral-900">
        <img src="${s.image}" alt="${s.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90">
        <div class="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/25 to-transparent"></div>
      </div>
      <div class="p-3.5 sm:p-4 flex flex-col flex-1 justify-between text-center">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-white group-hover:text-[#dfb776] transition-colors leading-snug mb-1 line-clamp-1">${s.name}</h3>
          <p class="text-[11px] sm:text-xs text-neutral-400 leading-relaxed line-clamp-2 mb-2 sm:mb-3">${s.description}</p>
        </div>
        <div class="pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs">
          <span class="text-neutral-400 font-medium text-[11px] sm:text-xs">${s.duration}</span>
          <span class="text-[#dfb776] font-bold group-hover:text-white group-hover:bg-[#B91C1C] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md transition-all text-[11px] sm:text-xs">Book →</span>
        </div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function renderHairServices() {
  const container = document.getElementById('hair-services-grid');
  if (!container) return;

  let list = HAIR_SERVICES;
  if (activeHairFilter !== 'all') {
    list = list.filter(item => item.category === activeHairFilter);
  }

  const items = showAllHair ? list : list.slice(0, 4);
  container.innerHTML = items.map(s => `
    <div class="group relative flex flex-col rounded-2xl overflow-hidden bg-[#141418] border border-neutral-800/90 hover:border-[#dfb776]/60 transition-all duration-300 shadow-lg hover:shadow-2xl glow-box-hover cursor-pointer" onclick="selectServiceForBooking('${s.name}')">
      ${s.popular ? `
        <div class="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20">
          <span class="inline-flex items-center text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#B91C1C] text-white shadow-[0_0_12px_rgba(185,28,28,0.6)]">
            POPULAR
          </span>
        </div>
      ` : ''}
      <div class="relative h-32 sm:h-40 w-full overflow-hidden bg-neutral-900">
        <img src="${s.image}" alt="${s.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90">
        <div class="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/25 to-transparent"></div>
      </div>
      <div class="p-3.5 sm:p-4 flex flex-col flex-1 justify-between text-center">
        <div>
          <h3 class="text-sm sm:text-base font-bold text-white group-hover:text-[#dfb776] transition-colors leading-snug mb-1 line-clamp-1">${s.name}</h3>
          <p class="text-[11px] sm:text-xs text-neutral-400 leading-relaxed line-clamp-2 mb-2 sm:mb-3">${s.description}</p>
        </div>
        <div class="pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs">
          <span class="text-neutral-400 font-medium text-[11px] sm:text-xs">${s.duration}</span>
          <span class="text-[#dfb776] font-bold group-hover:text-white group-hover:bg-[#B91C1C] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md transition-all text-[11px] sm:text-xs">Book →</span>
        </div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function renderGallery() {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  container.innerHTML = GALLERY.map((g, idx) => `
    <div class="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer bg-[#141418] border border-neutral-800/90 hover:border-[#dfb776]/70 transition-all duration-300 shadow-lg hover:shadow-2xl glow-box-hover" onclick="openLightbox(${idx})">
      <img src="${g.image}" alt="${g.title}" loading="lazy" class="w-full h-full object-cover brightness-90 group-hover:brightness-105 transition-transform duration-700 group-hover:scale-110">
      <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
      <div class="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 right-2.5 sm:right-3 text-left">
        <span class="inline-block text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#B91C1C] text-white px-2 py-0.5 rounded-full font-bold mb-0.5 sm:mb-1">${g.tag}</span>
        <p class="text-[11px] sm:text-xs font-semibold text-white group-hover:text-[#dfb776] transition-colors line-clamp-1">${g.title}</p>
      </div>
    </div>
  `).join('');
}

function populateServiceDropdown() {
  const select = document.getElementById('cust-service');
  if (!select) return;

  const all = [...BEAUTY_SERVICES, ...HAIR_SERVICES];
  select.innerHTML = all.map(s => `<option value="${s.name}">${s.name} (${s.duration})</option>`).join('');
}

function filterBeautyServices(category, e) {
  activeBeautyFilter = category;
  document.querySelectorAll('.beauty-filter-btn').forEach(btn => {
    btn.className = 'beauty-filter-btn px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-[#17171d] text-neutral-400 hover:text-white border border-neutral-800 transition-all cursor-pointer';
  });
  if (e && e.target) {
    e.target.className = 'beauty-filter-btn px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-[#dfb776] text-black transition-all cursor-pointer';
  }
  renderBeautyServices();
}

function filterHairServices(category, e) {
  activeHairFilter = category;
  document.querySelectorAll('.hair-filter-btn').forEach(btn => {
    btn.className = 'hair-filter-btn px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-[#17171d] text-neutral-400 hover:text-white border border-neutral-800 transition-all cursor-pointer';
  });
  if (e && e.target) {
    e.target.className = 'hair-filter-btn px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-[#dfb776] text-black transition-all cursor-pointer';
  }
  renderHairServices();
}

function toggleBeautyServices() {
  showAllBeauty = !showAllBeauty;
  const btnText = document.getElementById('toggle-beauty-text');
  if (btnText) btnText.textContent = showAllBeauty ? 'SHOW LESS (SPOTLIGHT VIEW)' : 'SHOW ALL BEAUTY SERVICES';
  renderBeautyServices();
}

function toggleHairServices() {
  showAllHair = !showAllHair;
  const btnText = document.getElementById('toggle-hair-text');
  if (btnText) btnText.textContent = showAllHair ? 'SHOW LESS (SPOTLIGHT VIEW)' : 'SHOW ALL GROOMING SERVICES';
  renderHairServices();
}

function openLightbox(index) {
  const item = GALLERY[index];
  if (!item) return;

  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const tag = document.getElementById('lightbox-tag');

  if (modal && img && title && tag) {
    img.src = item.image;
    title.textContent = item.title;
    tag.textContent = item.tag;
    modal.classList.remove('hidden');
    lucide.createIcons();
  }
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.add('hidden');
}

function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.add('hidden');
}

function selectServiceForBooking(serviceName) {
  openBookingModal();
  const select = document.getElementById('cust-service');
  if (select) select.value = serviceName;
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('cust-name').value;
  const phone = document.getElementById('cust-phone').value;
  const service = document.getElementById('cust-service').value;
  const date = document.getElementById('cust-date').value;
  const time = document.getElementById('cust-time').value;

  const message = `👋 Hello SCISSOR Unisex Salon!%0A%0AI want to book an appointment:%0A👤 *Name:* ${encodeURIComponent(name)}%0A📱 *Phone:* ${encodeURIComponent(phone)}%0A💇 *Service:* ${encodeURIComponent(service)}%0A📅 *Date:* ${encodeURIComponent(date)}%0A⏰ *Time:* ${encodeURIComponent(time)}%0A%0APlease confirm my booking. Thank you!`;
  
  const whatsappUrl = `https://wa.me/918318248504?text=${message}`;
  window.open(whatsappUrl, '_blank');
  closeBookingModal();
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
}

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top-btn');
  if (window.scrollY > 400) {
    btn.classList.remove('opacity-0', 'pointer-events-none');
  } else {
    btn.classList.add('opacity-0', 'pointer-events-none');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  renderBeautyServices();
  renderHairServices();
  renderGallery();
  populateServiceDropdown();

  const dateInput = document.getElementById('cust-date');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
  
  lucide.createIcons();
});
