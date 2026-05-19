// ===== DEFAULT DATA =====
const DEFAULT_MODS = [
  {id:1,name:"Create: Chronicles",tag:"technology",tagLabel:"TECHNOLOGY",emoji:"⚙️",img:"mod_create.png",desc:"Expand the limits of creativity with advanced machinery and automation.",downloads:"1.2M",rating:"4.9",author:"simibubi",version:"1.20.1",featured:true},
  {id:2,name:"Ars Nouveau",tag:"magic",tagLabel:"MAGIC",emoji:"🔮",img:"mod_ars.png",desc:"A magical experience with spells, rituals and mysterious altars.",downloads:"987K",rating:"4.8",author:"baileyholl",version:"1.20.1",featured:true},
  {id:3,name:"Cataclysm",tag:"adventure",tagLabel:"ADVENTURE",emoji:"⚔️",img:"mod_cataclysm.png",desc:"Face terrifying bosses and discover new dangers in your world.",downloads:"2.1M",rating:"4.9",author:"LioMajor",version:"1.20.1",featured:true},
  {id:4,name:"Structory",tag:"worldgen",tagLabel:"WORLD GEN",emoji:"🏰",img:"mod_structory.png",desc:"Generate stunning structures and bring your world to life.",downloads:"654K",rating:"4.7",author:"Starmute",version:"1.20.1",featured:true},
  {id:5,name:"Macaw's Furniture",tag:"decoration",tagLabel:"DECORATION",emoji:"🪑",img:"mod_furniture.png",desc:"Over 1000+ furniture items to decorate your dream builds.",downloads:"1.5M",rating:"4.8",author:"sketch_macaw",version:"1.20.1",featured:true},
  {id:6,name:"Applied Energistics 2",tag:"technology",tagLabel:"TECHNOLOGY",emoji:"💾",img:"",desc:"A mod about Matter, Energy and using them to conquer the world.",downloads:"3.2M",rating:"4.9",author:"AlgorithmX2",version:"1.20.1",featured:false},
  {id:7,name:"Botania",tag:"magic",tagLabel:"MAGIC",emoji:"🌺",img:"",desc:"A tech mod themed around natural magic with flowers and mana.",downloads:"2.8M",rating:"4.8",author:"Vazkii",version:"1.20.1",featured:false},
  {id:8,name:"Alex's Mobs",tag:"adventure",tagLabel:"ADVENTURE",emoji:"🦁",img:"",desc:"Adds 80+ new mobs with loot, animations and unique behaviors.",downloads:"1.9M",rating:"4.7",author:"sb_alex",version:"1.20.1",featured:false},
  {id:9,name:"Terralith",tag:"worldgen",tagLabel:"WORLD GEN",emoji:"🌋",img:"",desc:"Revamps vanilla world generation with over 95 new biomes.",downloads:"4.1M",rating:"4.9",author:"Starmute",version:"1.20.1",featured:false},
  {id:10,name:"Farmer's Delight",tag:"food",tagLabel:"FOOD",emoji:"🍖",img:"",desc:"A cozy expansion to farming and cooking in Minecraft.",downloads:"2.3M",rating:"4.9",author:"vectorwing",version:"1.20.1",featured:false},
  {id:11,name:"Quark",tag:"utility",tagLabel:"UTILITY",emoji:"🔧",img:"",desc:"A mod with small vanity additions and useful tweaks to the game.",downloads:"5.6M",rating:"4.8",author:"Vazkii",version:"1.20.1",featured:false},
  {id:12,name:"Iron Chests",tag:"storage",tagLabel:"STORAGE",emoji:"📦",img:"",desc:"Upgrade your storage with a variety of powerful metal chests.",downloads:"1.1M",rating:"4.6",author:"progwml6",version:"1.20.1",featured:false},
];

// ===== DEFAULT CONTENT (used if backend has none) =====
const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "DEVELOPER MADE. COMMUNITY LOVED.",
    title1: "BETTER MODS.",
    title2: "BETTER MINECRAFT.",
    desc: "All of our mods are crafted by experienced developers who are passionate about creating high-quality, immersive and unique content for Minecraft.",
  },
  stats: [
    { icon:"⬇️", num:10,  suffix:"M+", label:"TOTAL DOWNLOADS" },
    { icon:"👥", num:500, suffix:"K+", label:"COMMUNITY MEMBERS" },
    { icon:"</>", num:2,  suffix:"K+", label:"DEVELOPER MODS" },
    { icon:"🌍", num:150, suffix:"+",  label:"COUNTRIES" },
  ],
  communityStats: [
    { num:"500K+", label:"Community Members" },
    { num:"2K+",   label:"Developers" },
    { num:"150+",  label:"Countries" },
    { num:"10M+",  label:"Downloads" },
  ],
  categories: [
    {id:"adventure",label:"Adventure",emoji:"⚔️",count:128},
    {id:"technology",label:"Technology",emoji:"⚙️",count:256},
    {id:"magic",label:"Magic",emoji:"🔮",count:187},
    {id:"worldgen",label:"World Gen",emoji:"🌍",count:152},
    {id:"utility",label:"Utility",emoji:"🔧",count:214},
    {id:"storage",label:"Storage",emoji:"📦",count:97},
    {id:"armor",label:"Armor & Weapons",emoji:"🛡️",count:183},
    {id:"food",label:"Food",emoji:"🍖",count:84},
    {id:"decoration",label:"Decoration",emoji:"🪑",count:203},
    {id:"dimension",label:"Dimensions",emoji:"🌀",count:61},
  ],
  devs: [
    {name:"simibubi",role:"Lead Developer",emoji:"⚙️",bg:"#1d3a2e",mods:3,desc:"Creator of the Create mod. Expert in machine systems and automation mechanics."},
    {name:"Vazkii",role:"Senior Developer",emoji:"🌺",bg:"#2d1a3a",mods:8,desc:"Creator of Botania and Quark. Focuses on natural magic and utility mods."},
    {name:"LioMajor",role:"Boss Designer",emoji:"⚔️",bg:"#3a1a1a",mods:2,desc:"Creator of Cataclysm. Specializes in designing epic boss encounters."},
    {name:"Starmute",role:"World Builder",emoji:"🏰",bg:"#1a2a3a",mods:4,desc:"Creator of Terralith and Structory. Expert in world generation systems."},
    {name:"vectorwing",role:"Content Creator",emoji:"🍖",bg:"#2a2a1a",mods:2,desc:"Creator of Farmer's Delight. Focuses on enriching in-game content."},
    {name:"sb_alex",role:"Mob Designer",emoji:"🦁",bg:"#1a3a2a",mods:1,desc:"Creator of Alex's Mobs. Expert in creature design and animation."},
  ],
  faqs: [
    {q:"How do I install a mod?",a:"First install Minecraft Forge or Fabric, then copy the mod .jar file into your .minecraft/mods folder and launch the game."},
    {q:"Which Minecraft versions are supported?",a:"Most of our mods support 1.18.2, 1.19.4 and 1.20.1. Check each mod page for specific version compatibility."},
    {q:"How do I fix mod conflicts?",a:"Check your crash log file and identify conflicting mods. Disable them one by one to find the culprit, then check mod pages for known incompatibilities."},
    {q:"How can I upload my own mod?",a:"Create a developer account, ensure your mod passes our quality review, and submit it through the upload page in your developer dashboard."},
    {q:"Are all mods free?",a:"Yes! All mods on our platform are completely free to download. Some developers accept donations via their own pages."},
  ],
  team: [
    {name:"Alex Turner",role:"CEO & Founder",emoji:"👑"},
    {name:"Sarah Chen",role:"Head of Design",emoji:"🎨"},
    {name:"Mike Johnson",role:"Lead Engineer",emoji:"💻"},
    {name:"Emma Davis",role:"Community Manager",emoji:"🌟"},
  ],
  forumPosts: [
    {title:"Complete automation factory setup guide with Create mod",author:"CrafterPro",replies:142,time:"2 hours ago"},
    {title:"Best magic modpacks for 1.20.1 - Megathread",author:"MagicWizard99",replies:89,time:"5 hours ago"},
    {title:"Terralith + Structory compatibility tips and tricks",author:"WorldBuilder",replies:67,time:"1 day ago"},
    {title:"Boss battle preparation guide - Cataclysm walkthrough",author:"BossHunter",replies:201,time:"2 days ago"},
  ],
  newsletter: {
    title: "Stay Updated on New Mods",
    desc: "We'll send the newest and most popular mods straight to your inbox every week.",
  },
  about: {
    heading: "The Hub of Minecraft Modding",
    body: "Since 2019, HexoraMods has been delivering the highest quality Minecraft mods to millions of players worldwide. Our team of experienced developers and our strong community push the boundaries of what's possible in Minecraft.",
  },
  footer: {
    brandDesc: "The most trusted Minecraft modding platform. With you since 2019.",
    copyright: "© 2024 HexoraMods. All rights reserved.",
  },
};

// Live content (filled from settings; falls back to defaults)
let CONTENT = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
let CATEGORIES = CONTENT.categories;
let DEVS = CONTENT.devs;
let FAQS = CONTENT.faqs;
let TEAM = CONTENT.team;
let FORUM_POSTS = CONTENT.forumPosts;

// ===== STATE =====
let MODS = [];
let allModsData = [];
let activePage = null;
let activeFaq = null;
let SITE_SETTINGS = {};

// ===== BUTTON REGISTRY (homepage buttons admin can control) =====
const BUTTON_REGISTRY = {
  'hero-browse':         { label:'☰ BROWSE MODS →',   action:() => openPage('mods') },
  'hero-team':           { label:'👥 MEET THE TEAM',   action:() => openPage('developers') },
  'nav-discord':         { label:'JOIN DISCORD',       action:() => showNotification('Joining Discord server! 🎮') },
  'community-discord':   { label:'Join Discord',       action:() => showNotification('Redirecting you to Discord... 🎮') },
  'view-all-categories': { label:'VIEW ALL CATEGORIES →', action:() => openPage('categories') },
  'view-all-mods':       { label:'VIEW ALL MODS →',    action:() => openPage('mods') },
  'newsletter-subscribe':{ label:'Subscribe',          action:() => subscribeNewsletter() },
  'support-send':        { label:'Send Message',       action:() => submitSupport() },
  'footer-discord':      { label:'Discord',            action:() => showNotification('Joining Discord! 🎮') },
  'footer-twitter':      { label:'Twitter',            action:() => showNotification('Opening Twitter! 🐦') },
  'footer-youtube':      { label:'YouTube',            action:() => showNotification('Opening YouTube! ▶️') },
  'footer-github':       { label:'GitHub',             action:() => showNotification('Opening GitHub! 🐙') },
};

function handleBtn(id) {
  const cfg = (SITE_SETTINGS.buttons && SITE_SETTINGS.buttons[id]) || {};
  let url = cfg.url ? cfg.url.trim() : '';
  if (url) {
    // If it's an external link and doesn't have a protocol, prepend https://
    // External link: does not start with '#', '/', 'mailto:', 'tel:', 'javascript:'
    if (!/^(https?:\/\/|\/\/|#|\/|mailto:|tel:|javascript:)/i.test(url)) {
      url = 'https://' + url;
    }
    window.open(url, '_blank', 'noopener');
    return;
  }
  const def = BUTTON_REGISTRY[id];
  if (def && def.action) def.action();
}

function applyButtonSettings() {
  const overrides = (SITE_SETTINGS.buttons) || {};
  document.querySelectorAll('[data-btn-id]').forEach(el => {
    const id = el.getAttribute('data-btn-id');
    const cfg = overrides[id] || {};
    // Visibility
    if (cfg.visible === false) {
      el.style.display = 'none';
      return;
    } else {
      el.style.display = '';
    }
    // Label
    const newLabel = (cfg.label && cfg.label.trim()) || (BUTTON_REGISTRY[id] && BUTTON_REGISTRY[id].label);
    if (newLabel) {
      const inner = el.querySelector('[data-btn-label]');
      if (inner) {
        inner.textContent = newLabel;
      } else {
        el.textContent = newLabel;
      }
    }
  });
}

async function loadSettings() {
  try {
    const res = await fetch('/api/settings');
    if (res.ok) SITE_SETTINGS = await res.json();
  } catch (err) {
    console.error('Failed to load settings', err);
    SITE_SETTINGS = {};
  }
  applyContentSettings();
  applyButtonSettings();
  // Re-render everything that depends on content
  renderCategorySidebar();
  renderCategoriesBig();
  renderDevs();
  renderTeam();
  renderForumPosts();
  renderFaqs();
  renderHero();
  renderStatsBar();
  renderCommunityStats();
  renderNewsletter();
  renderAbout();
  renderFooter();
}

function applyContentSettings() {
  const inc = SITE_SETTINGS.content || {};
  // Deep-merge with defaults — admin-provided fields win, arrays replace entirely
  CONTENT = {
    hero:           { ...DEFAULT_CONTENT.hero,        ...(inc.hero||{}) },
    stats:          Array.isArray(inc.stats)          ? inc.stats          : DEFAULT_CONTENT.stats,
    communityStats: Array.isArray(inc.communityStats) ? inc.communityStats : DEFAULT_CONTENT.communityStats,
    categories:     Array.isArray(inc.categories)     ? inc.categories     : DEFAULT_CONTENT.categories,
    devs:           Array.isArray(inc.devs)           ? inc.devs           : DEFAULT_CONTENT.devs,
    faqs:           Array.isArray(inc.faqs)           ? inc.faqs           : DEFAULT_CONTENT.faqs,
    team:           Array.isArray(inc.team)           ? inc.team           : DEFAULT_CONTENT.team,
    forumPosts:     Array.isArray(inc.forumPosts)     ? inc.forumPosts     : DEFAULT_CONTENT.forumPosts,
    newsletter:     { ...DEFAULT_CONTENT.newsletter,  ...(inc.newsletter||{}) },
    about:          { ...DEFAULT_CONTENT.about,       ...(inc.about||{}) },
    footer:         { ...DEFAULT_CONTENT.footer,      ...(inc.footer||{}) },
  };
  CATEGORIES = CONTENT.categories;
  DEVS = CONTENT.devs;
  FAQS = CONTENT.faqs;
  TEAM = CONTENT.team;
  FORUM_POSTS = CONTENT.forumPosts;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  await loadMods();
  await loadSettings(); // renders all content-driven sections
  initStats();
  initNavScroll();
});

// ===== LOAD MODS (from backend or defaults) =====
async function loadMods() {
  try {
    const res = await fetch('/api/mods');
    if (res.ok) {
      MODS = await res.json();
    } else {
      MODS = DEFAULT_MODS;
    }
  } catch (err) {
    console.error('Failed to load mods from backend, using defaults', err);
    MODS = DEFAULT_MODS;
  }
  allModsData = [...MODS];
  
  // Re-render things that depend on mods
  renderFeaturedMods();
  renderAllMods(MODS);
}

// ===== NAV =====
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.boxShadow = window.scrollY > 20 ? '0 4px 32px rgba(0,0,0,.4)' : '';
  });
}
function toggleMobileMenu() {
  document.getElementById('nav-links').classList.toggle('mobile-open');
}
function handleNavSearch(e) { if (e.key === 'Enter') doNavSearch(); }
function doNavSearch() {
  const val = document.getElementById('nav-search').value.trim();
  if (!val) return;
  openPage('mods');
  setTimeout(() => { document.querySelector('.search-input').value = val; filterMods(val); }, 400);
}

// ===== PAGES =====
function openPage(page) {
  closeAllOverlays();
  activePage = page;
  document.getElementById('overlay-bg').classList.add('active');
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const el = document.getElementById('nav-' + page);
  if (el) el.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeAllOverlays() {
  document.querySelectorAll('.page-overlay').forEach(p => p.classList.remove('active'));
  document.getElementById('overlay-bg').classList.remove('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('nav-mods').classList.add('active');
  document.body.style.overflow = '';
  closeModDetail();
  activePage = null;
}

// ===== MODS =====
function renderFeaturedMods() {
  document.getElementById('featured-grid').innerHTML = MODS.filter(m => m.featured).map(m => modCardHTML(m)).join('');
}
function renderAllMods(mods) {
  document.getElementById('all-mods-grid').innerHTML = mods.length
    ? mods.map(m => modCardHTML(m)).join('')
    : '<p style="color:var(--text2);padding:40px;grid-column:1/-1;text-align:center;font-size:16px">No mods found.</p>';
}
function modCardHTML(m) {
  const safeName = escapeHtml(m.name);
  const safeImg  = escapeHtml(m.img || '');
  const safeEmoji = escapeHtml(m.emoji || '');
  const safeTag  = escapeHtml(m.tag || '');
  const safeTagLabel = escapeHtml(m.tagLabel || '');
  const safeDesc = escapeHtml(m.desc || '');
  const safeDl   = escapeHtml(m.downloads || '');
  const safeRt   = escapeHtml(m.rating || '');
  const imgPart = m.img
    ? `<img src="${safeImg}" alt="${safeName}" class="mod-card-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="mod-card-img-placeholder" style="display:none">${safeEmoji}</div>`
    : `<div class="mod-card-img-placeholder">${safeEmoji}</div>`;
  return `<div class="mod-card" onclick="openModDetail(${m.id})">${imgPart}
    <div class="mod-card-body">
      <div class="mod-card-name">${safeName}</div>
      <span class="mod-card-tag tag-${safeTag}">${safeTagLabel}</span>
      <div class="mod-card-desc">${safeDesc}</div>
      <div class="mod-card-footer"><span>⬇️ ${safeDl}</span><span>⭐ ${safeRt}</span></div>
    </div></div>`;
}
function filterMods(val) {
  const q = val.toLowerCase();
  renderAllMods(MODS.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.tagLabel.toLowerCase().includes(q)));
}
function sortMods(val) {
  let s = [...allModsData];
  if (val === 'popular') s.sort((a,b) => parseFloat(b.downloads) - parseFloat(a.downloads));
  else if (val === 'rating') s.sort((a,b) => parseFloat(b.rating) - parseFloat(a.rating));
  allModsData = s; renderAllMods(s);
}
function filterByCategory(val) {
  renderAllMods(val === 'all' ? MODS : MODS.filter(m => m.tag === val));
}

// ===== MOD DETAIL =====
function openModDetail(id) {
  const m = MODS.find(x => x.id === id);
  if (!m) return;
  const sName = escapeHtml(m.name);
  const sImg = escapeHtml(m.img || '');
  const sEmoji = escapeHtml(m.emoji || '');
  const sTag = escapeHtml(m.tag || '');
  const sTagLabel = escapeHtml(m.tagLabel || '');
  const sAuthor = escapeHtml(m.author || '');
  const sVersion = escapeHtml(m.version || '');
  const sRating = escapeHtml(m.rating || '');
  const sDownloads = escapeHtml(m.downloads || '');
  const sDesc = escapeHtml(m.desc || '');
  // For inline onclick we use safe-for-attribute encoding
  const nameAttr = sName.replace(/'/g, '&#39;');
  const imgPart = m.img
    ? `<img src="${sImg}" alt="${sName}" class="mod-detail-img" onerror="this.outerHTML='<div class=&quot;mod-detail-img-placeholder&quot;>${sEmoji}</div>'">`
    : `<div class="mod-detail-img-placeholder">${sEmoji}</div>`;
  document.getElementById('mod-detail-content').innerHTML = `${imgPart}
    <div class="mod-detail-title">${sName}</div>
    <div class="mod-detail-meta">
      <span class="mod-card-tag tag-${sTag}">${sTagLabel}</span>
      <span style="color:var(--text2);font-size:14px">👤 ${sAuthor}</span>
      <span style="color:var(--text2);font-size:14px">📦 ${sVersion}</span>
      <div class="mod-rating">⭐ <strong>${sRating}</strong></div>
    </div>
    <div class="mod-detail-desc">${sDesc} This mod will completely transform your Minecraft experience with hundreds of hours of new content to discover.</div>
    <div style="margin-bottom:20px;padding:16px;background:var(--bg3);border-radius:10px;font-size:13px;color:var(--text2)">
      <strong style="color:var(--text);display:block;margin-bottom:8px">📊 Statistics</strong>
      ⬇️ ${sDownloads} Downloads &nbsp;|&nbsp; ⭐ ${sRating}/5.0 Rating &nbsp;|&nbsp; 🔄 Updated 3 days ago
    </div>
    <div class="mod-detail-actions">
      <button class="btn-primary" onclick="downloadPublicMod(${m.id})">⬇️ Download</button>
      <button class="btn-outline" onclick="showNotification('Added ${nameAttr} to favorites! ❤️')">❤️ Favorite</button>
      <button class="btn-outline" onclick="showNotification('Report submitted! 🚩')">🚩 Report</button>
    </div>`;
  document.getElementById('mod-detail').classList.add('active');
  document.getElementById('overlay-bg').classList.add('active');
}

async function downloadPublicMod(id) {
  const m = MODS.find(x => x.id === id);
  if (!m) return;

  // External URL (modrinth, curseforge, etc.)
  if (m.fileUrl && (m.fileUrl.startsWith('http://') || m.fileUrl.startsWith('https://'))) {
    showNotification('Opening download link... ⬇️');
    window.open(m.fileUrl, '_blank', 'noopener');
    return;
  }

  // Server-stored file at /uploads/...
  if (m.fileUrl && m.fileUrl.startsWith('/uploads/')) {
    showNotification('Downloading ' + (m.name || 'mod') + '... ⬇️');
    try {
      const res = await fetch(m.fileUrl);
      if (!res.ok) { showNotification('⚠️ Download failed. File may have been removed.'); return; }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = m.fileName || (m.name + (m.fileUrl.slice(m.fileUrl.lastIndexOf('.'))));
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotification('✅ ' + (m.name || 'Mod') + ' downloaded!');
    } catch (e) {
      showNotification('⚠️ Download error. Please try again.');
    }
    return;
  }

  // No file attached
  showNotification('⚠️ No download file available for this mod yet.');
}
function closeModDetail() {
  document.getElementById('mod-detail').classList.remove('active');
  if (!activePage) { document.getElementById('overlay-bg').classList.remove('active'); document.body.style.overflow = ''; }
}

// ===== CATEGORIES =====
function renderCategorySidebar() {
  document.getElementById('category-list').innerHTML = CATEGORIES.slice(0,8).map(c => {
    const id = encodeURIComponent(c.id || '');
    return `<li class="category-item" onclick="openPage('mods');setTimeout(()=>filterByCategory('${id}'),400)">
      <div class="cat-left"><span>${escapeHtml(c.emoji||'')}</span> ${escapeHtml(c.label||'')}</div>
      <span class="cat-count">${escapeHtml(String(c.count||0))}</span>
    </li>`;
  }).join('');
}
function renderCategoriesBig() {
  document.getElementById('categories-big-grid').innerHTML = CATEGORIES.map(c => {
    const id = encodeURIComponent(c.id || '');
    return `<div class="cat-big-card" onclick="openPage('mods');setTimeout(()=>filterByCategory('${id}'),400)">
      <div class="cat-big-icon">${escapeHtml(c.emoji||'')}</div>
      <div class="cat-big-info"><h3>${escapeHtml(c.label||'')}</h3><span>${escapeHtml(String(c.count||0))} mods</span></div>
    </div>`;
  }).join('');
}

// ===== DEVS =====
function renderDevs() {
  document.getElementById('devs-grid').innerHTML = DEVS.map(d => {
    const safeName = escapeHtml(d.name||'');
    const nameAttr = safeName.replace(/'/g, '&#39;');
    const bg = /^#[0-9a-fA-F]{3,8}$/.test(d.bg||'') ? d.bg : '#1d3a2e';
    return `<div class="dev-card" onclick="showNotification('Viewing ${nameAttr}\\'s profile!')">
      <div class="dev-avatar" style="background:${bg}">${escapeHtml(d.emoji||'')}</div>
      <h3>${safeName}</h3><div class="dev-role">${escapeHtml(d.role||'')}</div>
      <p>${escapeHtml(d.desc||'')}</p>
      <div class="dev-mods">Mods Published: <strong>${escapeHtml(String(d.mods||0))}</strong></div>
    </div>`;
  }).join('');
}

// ===== TEAM =====
function renderTeam() {
  document.getElementById('team-grid').innerHTML = TEAM.map(t =>
    `<div class="team-card"><div class="team-avatar">${escapeHtml(t.emoji||'')}</div><h4>${escapeHtml(t.name||'')}</h4><span>${escapeHtml(t.role||'')}</span></div>`).join('');
}

// ===== COMMUNITY =====
function renderForumPosts() {
  document.getElementById('forum-posts').innerHTML = FORUM_POSTS.map(p =>
    `<div class="forum-post" onclick="showNotification('Opening forum post...')">
      <h4>${escapeHtml(p.title||'')}</h4>
      <p>👤 ${escapeHtml(p.author||'')} &nbsp;|&nbsp; 💬 ${escapeHtml(String(p.replies||0))} replies &nbsp;|&nbsp; 🕐 ${escapeHtml(p.time||'')}</p>
    </div>`).join('');
}

// ===== FAQS =====
function renderFaqs() {
  document.getElementById('faq-list').innerHTML = FAQS.map((f,i) =>
    `<div class="faq-item">
      <div class="faq-q" onclick="toggleFaq(${i})"><span>${escapeHtml(f.q||'')}</span><span id="faq-arrow-${i}">▼</span></div>
      <div class="faq-a" id="faq-a-${i}">${escapeHtml(f.a||'')}</div>
    </div>`).join('');
}
function toggleFaq(i) {
  const el = document.getElementById('faq-a-' + i);
  const ar = document.getElementById('faq-arrow-' + i);
  if (activeFaq !== null && activeFaq !== i) {
    document.getElementById('faq-a-' + activeFaq).classList.remove('open');
    document.getElementById('faq-arrow-' + activeFaq).textContent = '▼';
  }
  el.classList.toggle('open');
  ar.textContent = el.classList.contains('open') ? '▲' : '▼';
  activeFaq = el.classList.contains('open') ? i : null;
}

// ===== SUPPORT =====
function submitSupport() {
  const n = document.getElementById('support-name').value.trim();
  const e = document.getElementById('support-email').value.trim();
  const m = document.getElementById('support-msg').value.trim();
  if (!n || !e || !m) { showNotification('Please fill in all fields! ⚠️'); return; }
  showNotification('Message sent! ✅ We\'ll get back to you soon.');
  document.getElementById('support-name').value = '';
  document.getElementById('support-email').value = '';
  document.getElementById('support-msg').value = '';
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
  const e = document.getElementById('newsletter-email').value.trim();
  if (!e || !e.includes('@')) { showNotification('Please enter a valid email! ⚠️'); return; }
  showNotification('Subscribed! 📧 Weekly mod updates will arrive soon.');
  document.getElementById('newsletter-email').value = '';
}

// ===== HERO / STATS / COMMUNITY / NEWSLETTER / ABOUT / FOOTER RENDERERS =====
function renderHero() {
  const h = CONTENT.hero || {};
  const eb = document.querySelector('.hero-eyebrow'); if (eb) eb.textContent = h.eyebrow || '';
  const t1 = document.querySelector('.hero-title');
  if (t1) t1.innerHTML = `${escapeHtml(h.title1||'')}<br /><span class="hero-title-green">${escapeHtml(h.title2||'')}</span>`;
  const d = document.querySelector('.hero-desc'); if (d) d.textContent = h.desc || '';
}

function renderStatsBar() {
  const grid = document.querySelector('.stats-grid');
  if (!grid) return;
  grid.innerHTML = (CONTENT.stats || []).map(s => `
    <div class="stat-item">
      <div class="stat-icon">${escapeHtml(s.icon||'')}</div>
      <div class="stat-num" data-target="${parseFloat(s.num)||0}">0</div>
      <div class="stat-suffix">${escapeHtml(s.suffix||'')}</div>
      <div class="stat-label">${escapeHtml(s.label||'')}</div>
    </div>`).join('');
}

function renderCommunityStats() {
  const wrap = document.querySelector('.community-stats');
  if (!wrap) return;
  wrap.innerHTML = (CONTENT.communityStats || []).map(s => `
    <div class="comm-stat"><span class="comm-num">${escapeHtml(s.num||'')}</span><span>${escapeHtml(s.label||'')}</span></div>
  `).join('');
}

function renderNewsletter() {
  const n = CONTENT.newsletter || {};
  const t = document.querySelector('.newsletter-text h2'); if (t) t.textContent = n.title || '';
  const p = document.querySelector('.newsletter-text p'); if (p) p.textContent = n.desc || '';
}

function renderAbout() {
  const a = CONTENT.about || {};
  const h = document.querySelector('.about-hero-text h2'); if (h) h.textContent = a.heading || '';
  const p = document.querySelector('.about-hero-text p'); if (p) p.textContent = a.body || '';
}

function renderFooter() {
  const f = CONTENT.footer || {};
  const brand = document.querySelector('.footer-brand p'); if (brand) brand.textContent = f.brandDesc || '';
  const cp = document.querySelector('.footer-bottom p'); if (cp) cp.textContent = f.copyright || '';
}

function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ===== STATS COUNTER =====
function initStats() {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateStats(); observer.disconnect(); }
  }, { threshold: 0.3 });
  observer.observe(document.getElementById('stats'));
}
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0; const step = target / 60;
    const t = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(t);
    }, 20);
  });
}

// ===== TOAST =====
let toastTimer = null;
function showNotification(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}
