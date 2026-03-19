// ══════════════════════════════════════
// DATA
// ══════════════════════════════════════
const ISSUES = [
  {id:'TN-CHN-2025-001',title:'Large pothole on Anna Salai',titleTa:'அண்ணா சாலையில் பெரிய குழி',cat:'Road Damage',desc:'3ft pothole near CMBT causing daily accidents.',status:'pending',priority:'urgent',dept:'PWD',loc:{lat:13.07,lng:80.26,name:'Anna Salai, Chennai'},img:'🕳️',reporter:'Ravi Kumar',date:'2025-03-12',upvotes:47,comments:[{author:'PWD Dept',text:'Assigned to repair crew. ETA 3 days.',time:'2025-03-13'}],ai_conf:94,points:50},
  {id:'TN-CHN-2025-002',title:'Garbage pile near T-Nagar',titleTa:'திருவல்லிக்கேணி குப்பை',cat:'Garbage',desc:'Uncollected garbage overflowing since 5 days.',status:'progress',priority:'high',dept:'GHMC',loc:{lat:13.04,lng:80.23,name:'T-Nagar, Chennai'},img:'🗑️',reporter:'Priya S',date:'2025-03-10',upvotes:28,comments:[{author:'Corp Officer',text:'Vehicles dispatched.',time:'2025-03-11'}],ai_conf:98,points:50},
  {id:'TN-CHN-2025-003',title:'Burst water pipe – Poonamallee',titleTa:'பூனமல்லி நீர் குழாய் வெடிப்பு',cat:'Water Leakage',desc:'Water flowing on road for 2 days.',status:'resolved',priority:'urgent',dept:'CMWSSB',loc:{lat:13.06,lng:80.20,name:'Poonamallee, Chennai'},img:'💧',reporter:'Arjun M',date:'2025-03-08',upvotes:55,comments:[{author:'CMWSSB',text:'Pipe repaired. Resolved.',time:'2025-03-09'}],ai_conf:97,points:75},
  {id:'TN-CHN-2025-004',title:'Broken street light – Adyar',titleTa:'அடையாறு தெரு விளக்கு',cat:'Public Safety',desc:'Street light not working for a week.',status:'pending',priority:'medium',dept:'TANGEDCO',loc:{lat:13.00,lng:80.25,name:'Adyar, Chennai'},img:'💡',reporter:'Meena P',date:'2025-03-11',upvotes:12,comments:[],ai_conf:89,points:30},
  {id:'TN-CHN-2025-005',title:'Sewage overflow – Velachery',titleTa:'வேளச்சேரி கழிவுநீர்',cat:'Sewage',desc:'Sewage blocking pedestrian path near school.',status:'progress',priority:'high',dept:'CMWSSB',loc:{lat:12.98,lng:80.22,name:'Velachery, Chennai'},img:'🚽',reporter:'Deepak R',date:'2025-03-09',upvotes:33,comments:[{author:'Corp Engineer',text:'Work in progress.',time:'2025-03-10'}],ai_conf:96,points:50},
  {id:'TN-CHN-2025-006',title:'Open manhole near school',titleTa:'பள்ளி அருகே திறந்த ஓட்டை',cat:'Public Safety',desc:'Uncovered manhole — serious safety hazard.',status:'pending',priority:'urgent',dept:'GHMC',loc:{lat:13.08,lng:80.27,name:'Perambur, Chennai'},img:'⚠️',reporter:'Ravi Kumar',date:'2025-03-13',upvotes:61,comments:[],ai_conf:99,points:75},
  {id:'TN-CHN-2025-007',title:'No water supply – Tambaram',titleTa:'தம்பரம் நீர் விநியோகம் இல்லை',cat:'Water Supply',desc:'No water supply for 3 days.',status:'progress',priority:'high',dept:'CMWSSB',loc:{lat:12.92,lng:80.11,name:'Tambaram, Chennai'},img:'🚰',reporter:'Kavitha D',date:'2025-03-12',upvotes:48,comments:[{author:'CMWSSB',text:'Tanker dispatched.',time:'2025-03-13'}],ai_conf:95,points:50},
  {id:'TN-CHN-2025-008',title:'Fallen tree blocks road – Nungambakkam',titleTa:'நுங்கம்பாக்கம் மரம் விழுந்தது',cat:'Road Damage',desc:'Old banyan tree fell after storm.',status:'resolved',priority:'urgent',dept:'Forest Dept',loc:{lat:13.05,lng:80.24,name:'Nungambakkam, Chennai'},img:'🌳',reporter:'Siva K',date:'2025-03-07',upvotes:38,comments:[{author:'Forest Dept',text:'Tree cleared. Road open.',time:'2025-03-07'}],ai_conf:91,points:75},
];

const NOTIFICATIONS = [
  {id:1,type:'update',icon:'🔄',title:'Issue Updated',titleTa:'பிரச்சனை புதுப்பிக்கப்பட்டது',msg:'Your garbage report ISS-002 has been assigned to cleanup crew.',read:false,time:'2h ago'},
  {id:2,type:'resolved',icon:'✅',title:'Issue Resolved!',titleTa:'தீர்க்கப்பட்டது!',msg:'The water pipe burst at Poonamallee has been fixed.',read:false,time:'1d ago'},
  {id:3,type:'reward',icon:'⭐',title:'Badge Earned: Reporter!',titleTa:'பதக்கம் கிடைத்தது!',msg:'You earned the First Reporter badge. +100 XP added.',read:false,time:'2d ago'},
  {id:4,type:'comment',icon:'💬',title:'New comment on your issue',titleTa:'உங்கள் பிரச்சனைக்கு கருத்து',msg:'PWD has added an update to your pothole report.',read:true,time:'3d ago'},
  {id:5,type:'community',icon:'👥',title:'Community upvoted your report',titleTa:'சமூகம் ஆதரித்தது',msg:'15 citizens upvoted your open manhole report.',read:true,time:'4d ago'},
];

const BADGES = [
  {id:'first_report',icon:'📢',name:'First Reporter',nameTa:'முதல் புகார்',desc:'Submit your first issue',xp:'+100 XP',earned:true},
  {id:'quick_eye',icon:'👁️',name:'Quick Eye',nameTa:'கூர்மையான கண்',desc:'Report 5 issues',xp:'+150 XP',earned:true},
  {id:'community',icon:'🤝',name:'Community Hero',nameTa:'சமூக நாயகர்',desc:'Get 10 upvotes',xp:'+200 XP',earned:true},
  {id:'photo_proof',icon:'📸',name:'Photo Proof',nameTa:'புகைப்பட சாட்சி',desc:'Submit issue with photo',xp:'+75 XP',earned:true},
  {id:'streak',icon:'🔥',name:'On Fire',nameTa:'தொடர் புகார்',desc:'Report 3 days in a row',xp:'+250 XP',earned:false},
  {id:'resolver',icon:'🏆',name:'Change Maker',nameTa:'மாற்றம் தரும் தலைவர்',desc:'10 reports resolved',xp:'+500 XP',earned:false},
  {id:'guardian',icon:'🛡️',name:'City Guardian',nameTa:'நகர காவலர்',desc:'Report 25 issues',xp:'+1000 XP',earned:false},
  {id:'verified',icon:'✅',name:'Verified Citizen',nameTa:'சரிபார்க்கப்பட்ட குடிமகன்',desc:'Complete profile + Aadhaar',xp:'+200 XP',earned:false},
];

const MISSIONS = [
  {icon:'🛣️',title:'Road Warrior',titleTa:'சாலை போராளி',desc:'Report 3 road issues this week',current:2,total:3,xp:'+150 XP',color:'#c0392b'},
  {icon:'📷',title:'Photo Reporter',titleTa:'புகைப்பட நிருபர்',desc:'Submit 5 geo-tagged photos',current:3,total:5,xp:'+200 XP',color:'#d4a017'},
  {icon:'👥',title:'Community Booster',titleTa:'சமூக ஊக்குவிப்பாளர்',desc:'Upvote 10 community issues',current:7,total:10,xp:'+100 XP',color:'#1a7a4a'},
  {icon:'⚡',title:'Quick Reporter',titleTa:'விரைவான புகார்',desc:'Submit issue within 1 hour of spotting',current:1,total:1,xp:'+75 XP',color:'#1a5276'},
];

const COMMUNITY_POSTS = [
  {id:1,user:'Ravi Kumar',avatar:'RK',avatarColor:'#d4a017',loc:'Perambur, Chennai',time:'2 hours ago',content:'The open manhole near Perambur school is STILL not fixed after 3 days. I have reported it (TN-CHN-2025-006). Please upvote so this gets priority! Our children are at risk.',img:'⚠️',issueId:'TN-CHN-2025-006',tags:['#Perambur','#PublicSafety','#Urgent'],likes:34,comments:12,upvoted:false},
  {id:2,user:'Priya Shanmugam',avatar:'PS',avatarColor:'#1a5276',loc:'T-Nagar, Chennai',time:'5 hours ago',content:'Great news everyone! The garbage pile near T-Nagar market is finally being cleaned up after we collectively reported and upvoted. This is what community action looks like! 🙌',img:'🗑️',issueId:'TN-CHN-2025-002',tags:['#TNagar','#Garbage','#Success'],likes:89,comments:24,upvoted:true},
  {id:3,user:'Deepak Raghavan',avatar:'DR',avatarColor:'#1a7a4a',loc:'Velachery, Chennai',time:'1 day ago',content:'Sewage overflow near Velachery main road is causing serious health issues. Children are falling sick. Reported to Corp but no action for 5 days. Who can help escalate?',img:'🚽',issueId:'TN-CHN-2025-005',tags:['#Velachery','#Health','#Sewage'],likes:56,comments:31,upvoted:false},
];

const LEADERBOARD = [
  {rank:1,name:'Kavitha Devi',loc:'Tambaram',av:'KD',color:'#d4a017',xp:3820,badges:['🏆','🔥','📸','✅'],avatar:'linear-gradient(135deg,#d4a017,#f5c842)'},
  {rank:2,name:'Arjun Murugan',loc:'Poonamallee',av:'AM',color:'#94a3b8',xp:3240,badges:['📢','👁️','🤝'],avatar:'linear-gradient(135deg,#475569,#94a3b8)'},
  {rank:3,name:'Ravi Kumar',loc:'Perambur',av:'RK',color:'#92400e',xp:1240,badges:['📢','👁️','🤝','📸'],avatar:'linear-gradient(135deg,#d4a017,#f5c842)',isMe:true},
  {rank:4,name:'Priya Shanmugam',loc:'T-Nagar',av:'PS',color:'#1a5276',xp:980,badges:['📢','📸']},
  {rank:5,name:'Meena Padmanabhan',loc:'Adyar',av:'MP',color:'#1a7a4a',xp:720,badges:['📢','👁️']},
  {rank:6,name:'Siva Krishnan',loc:'Nungambakkam',av:'SK',color:'#c0392b',xp:640,badges:['📢']},
];

const LANGS = {
  en:{
    dashboard:'Dashboard',report:'Report Issue',myIssues:'My Issues',map:'Issue Map',rewards:'Rewards',community:'Community',notifications:'Notifications',adashboard:'Admin Dashboard',allIssues:'All Issues',analytics:'Analytics',departments:'Departments',
    citizen:'Citizen',admin:'Admin',live:'LIVE',loginBtn:'Sign In →',registerBtn:'Create Account →',qCitizen:'Quick: Citizen',qAdmin:'Quick: Admin',
    reportSubmitted:'Report Submitted! 🎉',trackIssue:'Track Issue',shareIssue:'Share Issue',close:'Close',
    tagline:'Tamil Nadu Govt · Smart Governance',
    heroTitle:'Report. Track. Change.',heroSub:'Your voice shapes Tamil Nadu. Every report creates impact.',
    reportBtn:'+ Report New Issue',
  },
  ta:{
    dashboard:'முகப்பு',report:'பிரச்சனை புகாரளி',myIssues:'என் புகார்கள்',map:'பிரச்சனை வரைபடம்',rewards:'பரிசுகள்',community:'சமூகம்',notifications:'அறிவிப்புகள்',adashboard:'நிர்வாக முகப்பு',allIssues:'அனைத்து புகார்கள்',analytics:'பகுப்பாய்வு',departments:'துறைகள்',
    citizen:'குடிமகன்',admin:'நிர்வாகி',live:'நேரடி',loginBtn:'உள்நுழை →',registerBtn:'கணக்கு உருவாக்கு →',qCitizen:'விரைவு: குடிமகன்',qAdmin:'விரைவு: நிர்வாகி',
    reportSubmitted:'புகார் சமர்ப்பிக்கப்பட்டது! 🎉',trackIssue:'பிரச்சனை கண்காணி',shareIssue:'பகிர்',close:'மூடு',
    tagline:'தமிழ்நாடு அரசு · நல்லாட்சி',
    heroTitle:'புகாரளி. கண்காணி. மாற்று.',heroSub:'உங்கள் குரல் தமிழ்நாட்டை வடிவமைக்கிறது.',
    reportBtn:'+ புகார் அளி',
  },
  hi:{
    dashboard:'डैशबोर्ड',report:'समस्या रिपोर्ट',myIssues:'मेरी समस्याएं',map:'समस्या मानचित्र',rewards:'पुरस्कार',community:'समुदाय',notifications:'सूचनाएं',adashboard:'एडमिन डैशबोर्ड',allIssues:'सभी समस्याएं',analytics:'विश्लेषण',departments:'विभाग',
    citizen:'नागरिक',admin:'प्रशासक',live:'लाइव',loginBtn:'लॉगिन →',registerBtn:'खाता बनाएं →',qCitizen:'नागरिक लॉगिन',qAdmin:'एडमिन लॉगिन',
    reportSubmitted:'रिपोर्ट सबमिट हुई! 🎉',trackIssue:'ट्रैक करें',shareIssue:'साझा करें',close:'बंद करें',
    tagline:'तमिलनाडु सरकार · स्मार्ट गवर्नेंस',
    heroTitle:'रिपोर्ट. ट्रैक. बदलाव.',heroSub:'आपकी आवाज़ तमिलनाडु को बेहतर बनाती है।',
    reportBtn:'+ नई रिपोर्ट',
  },
  te:{
    dashboard:'డాష్‌బోర్డ్',report:'సమస్య నివేదించు',myIssues:'నా సమస్యలు',map:'సమస్య మ్యాప్',rewards:'బహుమతులు',community:'సమాజం',notifications:'నోటిఫికేషన్లు',adashboard:'అడ్మిన్ డాష్‌బోర్డ్',allIssues:'అన్ని సమస్యలు',analytics:'విశ్లేషణ',departments:'విభాగాలు',
    citizen:'పౌరుడు',admin:'అడ్మిన్',live:'లైవ్',loginBtn:'లాగిన్ →',registerBtn:'ఖాతా తయారు చేయి →',qCitizen:'పౌరుడు లాగిన్',qAdmin:'అడ్మిన్ లాగిన్',
    reportSubmitted:'నివేదిక సమర్పించబడింది! 🎉',trackIssue:'ట్రాక్ చేయి',shareIssue:'షేర్',close:'మూసివేయి',
    tagline:'తమిళనాడు ప్రభుత్వం',
    heroTitle:'నివేదించు. ట్రాక్ చేయి. మార్చు.',heroSub:'మీ గొంతు తమిళనాడును మారుస్తుంది.',
    reportBtn:'+ నివేదించు',
  }
};

let currentLang = 'en';
let currentRole = 'citizen';
let currentPage = 'pg-dashboard';
let selectedAuthRole = 'citizen';
let cameraStream = null;
let cameraFacing = 'environment';
let capturedPhoto = null;
let geoCoords = {lat:13.0827, lng:80.2707};
let userXP = 1240;
let issueFilter = 'all';
let reportData = {};
let reportStep = 1;

// ══════════════════════════════════════
// LANGUAGE
// ══════════════════════════════════════
function t(key){ return (LANGS[currentLang]||LANGS.en)[key] || (LANGS.en)[key] || key; }

function setLang(lang, el){
  currentLang = lang;
  document.querySelectorAll('.lang-option').forEach(o=>o.classList.remove('active'));
  el.classList.add('active');
  const flags = {en:'🇮🇳',ta:'🏛️',hi:'🇮🇳',te:'🏛️'};
  const names = {en:'English',ta:'தமிழ்',hi:'हिंदी',te:'తెలుగు'};
  document.getElementById('lang-flag').textContent = flags[lang];
  document.getElementById('lang-name').textContent = names[lang];
  document.getElementById('tagline-text').textContent = t('tagline');
  if(lang==='ta'){document.body.classList.add('lang-ta');}else{document.body.classList.remove('lang-ta');}
  document.querySelectorAll('[data-key]').forEach(el=>{const k=el.getAttribute('data-key');if(t(k)!==k)el.textContent=t(k);});
  buildNav(currentRole);
  document.getElementById('lang-dropdown').classList.remove('open');
  renderPage(currentPage);
  showToast('Language changed to '+names[lang],'success');
}
function toggleLangDropdown(){
  document.getElementById('lang-dropdown').classList.toggle('open');
}
document.addEventListener('click',e=>{
  const ld=document.getElementById('lang-dropdown');
  if(!e.target.closest('#lang-btn')&&!e.target.closest('#lang-dropdown'))ld.classList.remove('open');
});

// ══════════════════════════════════════
// AUTH
// ══════════════════════════════════════
function switchATab(tab,btn){
  document.querySelectorAll('.at2').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.auth-form2').forEach(f=>f.classList.remove('active'));
  document.getElementById('a-'+tab).classList.add('active');
}
function selectRole(el,role){
  document.querySelectorAll('.role-tile').forEach(t=>t.classList.remove('sel'));
  el.classList.add('sel');
  selectedAuthRole = role;
}
function doLogin(){ loginAs(selectedAuthRole); }
function doRegister(){ showToast('Account created successfully! Please login.','success'); switchATab('login',document.querySelector('.at2')); }
function quickLogin(role){ selectedAuthRole=role; loginAs(role); }
function loginAs(role){
  currentRole = role;
  document.getElementById('auth-screen').style.display='none';
  document.getElementById('app').style.display='flex';
  updateUserUI(role);
  buildNav(role);
  navigateTo(role==='admin'?'pg-adashboard':'pg-dashboard');
  showToast('Welcome to நல்லாட்சி! 🏛️','success');
  startRealtimeTicker();
  getGPS();
}
function logout(){
  document.getElementById('auth-screen').style.display='flex';
  document.getElementById('app').style.display='none';
  showToast('Logged out. Good day!','info');
}
function updateUserUI(role){
  if(role==='admin'){
    document.getElementById('s-name').textContent='Admin Sharma';
    document.getElementById('s-role').textContent=t('admin');
    document.getElementById('s-av').textContent='AS';
    document.getElementById('s-xp').textContent='🛡️ Admin';
    document.getElementById('rsw-admin').classList.add('active');
    document.getElementById('rsw-citizen').classList.remove('active');
  } else {
    document.getElementById('s-name').textContent='Ravi Kumar';
    document.getElementById('s-role').textContent=t('citizen');
    document.getElementById('s-av').textContent='RK';
    document.getElementById('s-xp').textContent='⭐ '+userXP.toLocaleString()+' XP';
    document.getElementById('rsw-citizen').classList.add('active');
    document.getElementById('rsw-admin').classList.remove('active');
  }
}
function switchRole(role){ currentRole=role; updateUserUI(role); buildNav(role); navigateTo(role==='admin'?'pg-adashboard':'pg-dashboard'); }

// ══════════════════════════════════════
// NAV
// ══════════════════════════════════════
const citizenNav = [
  {s:'Main'},{id:'pg-dashboard',icon:'🏠',key:'dashboard'},{id:'pg-map',icon:'🗺️',key:'map'},
  {s:'Issues'},{id:'pg-report',icon:'📢',key:'report'},{id:'pg-myissues',icon:'📋',key:'myIssues',badge:ISSUES.filter(i=>i.reporter==='Ravi Kumar').length},
  {s:'Engage'},{id:'pg-rewards',icon:'⭐',key:'rewards',xp:'+50'},{id:'pg-community',icon:'👥',key:'community'},
  {s:'More'},{id:'pg-notifications',icon:'🔔',key:'notifications',badge:NOTIFICATIONS.filter(n=>!n.read).length},
];
const adminNav = [
  {s:'Overview'},{id:'pg-adashboard',icon:'📊',key:'adashboard'},{id:'pg-map',icon:'🗺️',key:'map'},
  {s:'Management'},{id:'pg-allissues',icon:'📋',key:'allIssues',badge:ISSUES.filter(i=>i.status==='pending').length},{id:'pg-departments',icon:'🏢',key:'departments'},
  {s:'Insights'},{id:'pg-analytics',icon:'📈',key:'analytics'},
];
function buildNav(role){
  const nav = document.getElementById('sidebar-nav');
  const items = role==='admin'?adminNav:citizenNav;
  nav.innerHTML = items.map(item=>{
    if(item.s) return `<div class="nav-section">${item.s}</div>`;
    const lbl = t(item.key);
    return `<div class="nav-item" id="nav-${item.id}" onclick="navigateTo('${item.id}')">
      <span class="ni">${item.icon}</span> ${lbl}
      ${item.badge?`<span class="nav-badge">${item.badge}</span>`:''}
      ${item.xp?`<span class="nav-xp">${item.xp}</span>`:''}
    </div>`;
  }).join('');
}
const PAGE_TITLES = {
  'pg-dashboard':'dashboard','pg-report':'report','pg-myissues':'myIssues','pg-map':'map',
  'pg-rewards':'rewards','pg-community':'community','pg-notifications':'notifications',
  'pg-adashboard':'adashboard','pg-allissues':'allIssues','pg-analytics':'analytics','pg-departments':'departments'
};
function navigateTo(pgId){
  currentPage = pgId;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const pg = document.getElementById(pgId);
  const nv = document.getElementById('nav-'+pgId);
  if(pg){pg.classList.add('active');renderPage(pgId);}
  if(nv)nv.classList.add('active');
  document.getElementById('pg-title').textContent = t(PAGE_TITLES[pgId]||'dashboard');
  document.getElementById('sidebar').classList.remove('open');
}

// ══════════════════════════════════════
// PAGE RENDERERS
// ══════════════════════════════════════
function renderPage(id){
  const map = {
    'pg-dashboard':renderDashboard,'pg-report':renderReport,'pg-myissues':renderMyIssues,
    'pg-map':renderMap,'pg-rewards':renderRewards,'pg-community':renderCommunity,
    'pg-notifications':renderNotifPage,'pg-adashboard':renderAdminDash,
    'pg-allissues':renderAllIssues,'pg-analytics':renderAnalytics,'pg-departments':renderDepts,
  };
  if(map[id]) map[id]();
}

// ── CITIZEN DASHBOARD ──
function renderDashboard(){
  const my = ISSUES.filter(i=>i.reporter==='Ravi Kumar');
  const el = document.getElementById('pg-dashboard');
  el.innerHTML = `
    <!-- HERO BANNER -->
    <div style="background:linear-gradient(135deg,#8b1a1a,#c0392b 50%,#d4a017);border-radius:var(--radius-xl);padding:28px 32px;margin-bottom:20px;position:relative;overflow:hidden;">
      <div style="position:absolute;right:-20px;top:-20px;font-size:120px;opacity:0.1;transform:rotate(15deg)">🏛️</div>
      <div style="font-family:var(--font-display);font-size:26px;font-weight:800;color:#fff;margin-bottom:6px">${t('heroTitle')}</div>
      <div style="font-size:13px;color:rgba(255,255,255,0.75);margin-bottom:20px">${t('heroSub')}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-gold" onclick="navigateTo('pg-report')">📢 ${t('reportBtn')}</button>
        <button class="btn" style="background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3)" onclick="navigateTo('pg-community')">👥 Join Community</button>
      </div>
    </div>

    <!-- STATS -->
    <div class="stats-grid" style="margin-bottom:20px">
      <div class="stat-card red"><div class="stat-icon2 si-red">📢</div><div><div class="stat-num">${my.length}</div><div class="stat-lbl">My Reports</div><div class="stat-sub">↑ 2 this week</div></div></div>
      <div class="stat-card gold"><div class="stat-icon2 si-gold">⏳</div><div><div class="stat-num">${my.filter(i=>i.status==='pending').length}</div><div class="stat-lbl">Pending</div></div></div>
      <div class="stat-card green"><div class="stat-icon2 si-green">✅</div><div><div class="stat-num">${my.filter(i=>i.status==='resolved').length}</div><div class="stat-lbl">Resolved</div><div class="stat-sub">↑ 89% rate</div></div></div>
      <div class="stat-card blue"><div class="stat-icon2 si-blue">⭐</div><div><div class="stat-num">${userXP.toLocaleString()}</div><div class="stat-lbl">Total XP</div><div class="stat-sub">Rank #3 in Chennai</div></div></div>
    </div>

    <div class="g2" style="margin-bottom:16px">
      <!-- MAP -->
      <div class="card">
        <div class="card-hd">🗺️ Live Issue Map</div>
        <div class="map-box" style="aspect-ratio:16/8">
          <div class="map-grid2"></div>
          ${ISSUES.slice(0,6).map((is,i)=>{const l=12+(i*14)%76,t2=10+(i*21)%78;return `<div class="map-marker mm-${is.status}${is.priority==='urgent'?' mm-urgent':''}" style="left:${l}%;top:${t2}%" onclick="openIssueDrawer(${i})" title="${is.title}"></div>`}).join('')}
          <div class="map-label">
            <div class="ml-row"><div class="ml-dot" style="background:#f59e0b"></div><span style="font-size:11px">Pending (${ISSUES.filter(i=>i.status==='pending').length})</span></div>
            <div class="ml-row"><div class="ml-dot" style="background:var(--tn-blue)"></div><span style="font-size:11px">In Progress (${ISSUES.filter(i=>i.status==='progress').length})</span></div>
            <div class="ml-row"><div class="ml-dot" style="background:var(--green)"></div><span style="font-size:11px">Resolved (${ISSUES.filter(i=>i.status==='resolved').length})</span></div>
          </div>
        </div>
      </div>

      <!-- XP + RANK -->
      <div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-hd">⭐ My Rewards Status</div>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
            <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#d4a017,#f5c842);display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 4px 14px rgba(212,160,23,0.35);font-weight:800;color:#3d2800">RK</div>
            <div>
              <div style="font-family:var(--font-display);font-size:16px;font-weight:800">Level 4 — City Watcher</div>
              <div style="font-size:12px;color:var(--text3)">Next: Level 5 — City Guardian</div>
              <div style="font-size:11px;color:var(--tn-gold);font-weight:700;margin-top:2px">Rank #3 in Chennai 🏆</div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:5px"><span style="color:var(--text3)">XP Progress</span><span style="font-weight:700;color:var(--tn-gold)">${userXP} / 1500</span></div>
          <div class="xp-bar-wrap"><div class="xp-bar-fill" style="width:${Math.min(userXP/1500*100,100)}%"></div></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
            ${BADGES.filter(b=>b.earned).map(b=>`<span title="${b.name}" style="font-size:22px;cursor:pointer" onclick="navigateTo('pg-rewards')">${b.icon}</span>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-hd" style="justify-content:space-between">🔴 Real-time Activity <button class="btn btn-outline btn-sm" onclick="navigateTo('pg-community')">Community →</button></div>
          <div id="rt-feed-mini"></div>
        </div>
      </div>
    </div>

    <!-- RECENT ISSUES -->
    <div class="card">
      <div class="card-hd" style="justify-content:space-between">📋 My Recent Issues <button class="btn btn-outline btn-sm" onclick="navigateTo('pg-myissues')">View All</button></div>
      ${my.slice(0,3).map(i=>issueCard(i)).join('')}
    </div>
  `;
  renderRTFeedMini();
}

// ── REPORT ISSUE ──
function renderReport(){
  reportStep = 1;
  const el = document.getElementById('pg-report');
  el.innerHTML = `
    <div style="max-width:700px;margin:0 auto">
      <div class="card">
        <div class="card-hd" style="margin-bottom:6px">📢 ${t('report')}</div>
        <p style="font-size:13px;color:var(--text3);margin-bottom:22px">Submit civic issues directly to Tamil Nadu Government departments. Every report is AI-categorized and routed instantly.</p>
        <div class="psteps" id="psteps"></div>
        <div id="step-content"></div>
      </div>
    </div>
  `;
  renderStep(1);
}

function renderStep(step){
  reportStep = step;
  ['1','2','3','4'].forEach(s=>{
    const dot = document.getElementById('ps-'+s);
    if(!dot) return;
    const n = parseInt(s);
    if(n<step){dot.className='psdot done';dot.textContent='✓';}
    else if(n===step){dot.className='psdot active2';dot.textContent=s;}
    else{dot.className='psdot';dot.textContent=s;}
    const line = document.getElementById('psl-'+s);
    if(line) line.className = 'psline'+(n<step?' done':'');
  });

  const steps = document.getElementById('psteps');
  if(steps && steps.children.length===0){
    steps.innerHTML = `
      <div class="pstep"><div class="psdot active2" id="ps-1">1</div><div class="pslabel">Details</div></div>
      <div class="psline" id="psl-1"></div>
      <div class="pstep"><div class="psdot" id="ps-2">2</div><div class="pslabel">Location</div></div>
      <div class="psline" id="psl-2"></div>
      <div class="pstep"><div class="psdot" id="ps-3">3</div><div class="pslabel">Photo</div></div>
      <div class="psline" id="psl-3"></div>
      <div class="pstep"><div class="psdot" id="ps-4">4</div><div class="pslabel">Review</div></div>
    `;
  }
  // Re-apply step classes after render
  setTimeout(()=>{
    ['1','2','3','4'].forEach(s=>{
      const dot = document.getElementById('ps-'+s);
      if(!dot) return;
      const n = parseInt(s);
      if(n<step){dot.className='psdot done';dot.textContent='✓';}
      else if(n===step){dot.className='psdot active2';dot.textContent=s;}
      else{dot.className='psdot';dot.textContent=s;}
      const line = document.getElementById('psl-'+s);
      if(line) line.className = 'psline'+(n<step?' done':'');
    });
  },10);

  const sc = document.getElementById('step-content');
  if(step===1) sc.innerHTML = `
    <div class="fg"><label class="fl">Issue Title *</label><input class="fi" id="rep-title" placeholder="e.g. Pothole on Main Road causing accidents" value="${reportData.title||''}"></div>
    <div class="frow">
      <div class="fg"><label class="fl">Category *</label>
        <select class="fs" id="rep-cat" onchange="aiDetect()">
          <option value="">Select category</option>
          <option>Road Damage</option><option>Garbage</option><option>Water Leakage</option>
          <option>Sewage</option><option>Public Safety</option><option>Water Supply</option>
          <option>Electricity</option><option>Noise Pollution</option><option>Air Pollution</option><option>Other</option>
        </select>
      </div>
      <div class="fg"><label class="fl">Priority <span class="ai-badge">🤖 AI Auto-detect</span></label>
        <select class="fs" id="rep-prio"><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option><option value="low">Low</option></select>
      </div>
    </div>
    <div class="fg"><label class="fl">Description *</label>
      <textarea class="fta" id="rep-desc" placeholder="Describe the issue: severity, duration, exact spot, impact on public…" oninput="aiDetect()">${reportData.desc||''}</textarea>
    </div>
    <div id="ai-detect-box" style="display:none;background:#f0f9ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;gap:10px">
      <span>🤖</span>
      <div><div style="font-size:11px;font-weight:700;color:var(--tn-blue)">AI DETECTED</div><div id="ai-detect-text" style="font-size:13px;color:var(--text2)"></div></div>
    </div>
    <div style="display:flex;justify-content:flex-end"><button class="btn btn-tn" onclick="goStep1()">Next: Location →</button></div>
  `;
  else if(step===2) sc.innerHTML = `
    <div class="fg" style="margin-top:8px">
      <label class="fl">📍 Issue Location</label>
      <div class="map-box" style="aspect-ratio:16/6;margin-bottom:12px">
        <div class="map-grid2"></div>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px">
          <div style="font-size:32px;animation:bounce 2s infinite">📍</div>
          <div style="background:rgba(255,255,255,0.9);border-radius:20px;padding:4px 14px;font-size:11px;font-family:monospace;color:var(--tn-red);font-weight:700" id="coord-display">${geoCoords.lat.toFixed(4)}°N, ${geoCoords.lng.toFixed(4)}°E</div>
        </div>
      </div>
    </div>
    <div class="frow">
      <div class="fg"><label class="fl">Locality / Area</label><input class="fi" id="rep-area" placeholder="e.g. Anna Salai" value="${reportData.area||''}"></div>
      <div class="fg"><label class="fl">Nearest Landmark</label><input class="fi" id="rep-landmark" placeholder="e.g. Near CMBT Bus Stand"></div>
    </div>
    <div class="fg"><label class="fl">District</label>
      <select class="fs" id="rep-district"><option>Chennai</option><option>Coimbatore</option><option>Madurai</option><option>Tiruchirappalli</option><option>Salem</option><option>Tirunelveli</option></select>
    </div>
    <div style="background:#e8f5ee;border:1px solid #a7f3d0;border-radius:10px;padding:10px 14px;font-size:12px;color:var(--green);margin-bottom:16px;display:flex;align-items:center;gap:8px">
      📡 GPS coordinates auto-captured: ${geoCoords.lat.toFixed(6)}, ${geoCoords.lng.toFixed(6)} · Accurate to ±5m
    </div>
    <div style="display:flex;justify-content:space-between"><button class="btn btn-outline" onclick="renderStep(1)">← Back</button><button class="btn btn-tn" onclick="goStep2()">Next: Photo →</button></div>
  `;
  else if(step===3) sc.innerHTML = `
    <div style="margin-top:8px">
      <label class="fl">📸 Photo Evidence (Required)</label>
      <div class="upload-zone2" id="upload-z" onclick="showUploadOptions()">
        <div class="uz-icon">📸</div>
        <p><strong>Tap to add photo</strong></p>
        <p>Your photo will be auto-tagged with GPS location and timestamp</p>
        <div class="uz-btns" onclick="event.stopPropagation()">
          <button class="btn btn-tn btn-sm" onclick="openCamera()">📷 Open Camera</button>
          <button class="btn btn-outline btn-sm" onclick="document.getElementById('gallery-input').click()">🖼️ Gallery</button>
        </div>
        <div id="photo-preview-area" style="margin-top:12px;display:none"></div>
      </div>
      <div id="ai-img-result" style="margin-top:12px;background:var(--bg2);border-radius:10px;padding:12px 14px;font-size:12px;color:var(--text3);display:flex;align-items:center;gap:8px">
        <span>🤖</span> Upload a photo for AI image analysis and auto-verification
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:16px"><button class="btn btn-outline" onclick="renderStep(2)">← Back</button><button class="btn btn-tn" onclick="goStep3()">Next: Review →</button></div>
  `;
  else if(step===4) sc.innerHTML = `
    <div style="margin-top:8px">
      <div style="background:var(--bg2);border-radius:var(--radius);padding:20px;margin-bottom:16px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px">
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">TITLE</div><div style="font-weight:700">${reportData.title||'Civic Issue'}</div></div>
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">CATEGORY</div><span class="b-cat">${reportData.cat||'General'}</span></div>
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">PRIORITY</div><span class="badge2 b-urgent">⚠ ${reportData.priority||'Urgent'}</span></div>
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">LOCATION</div><div style="font-size:13px">📍 ${reportData.area||'Chennai'}, TN</div></div>
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">GPS</div><div style="font-size:12px;font-family:monospace;color:var(--tn-red)">${geoCoords.lat.toFixed(4)}, ${geoCoords.lng.toFixed(4)}</div></div>
          <div><div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">PHOTO</div><div style="font-size:13px">${capturedPhoto?'✅ Geo-tagged photo attached':'⚠️ No photo'}</div></div>
        </div>
        <div style="border-top:1px solid var(--border);padding-top:12px">
          <div style="font-size:10px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">DESCRIPTION</div>
          <div style="font-size:13px;color:var(--text2)">${reportData.desc||'Issue description'}</div>
        </div>
        <div style="margin-top:12px;background:#f0f9ff;border:1px solid #bfdbfe;border-radius:8px;padding:10px 12px;display:flex;gap:8px;align-items:center">
          <span class="ai-badge">🤖 AI</span>
          <span style="font-size:12px;color:var(--text3)">Routed to <strong>${reportData.cat==='Road Damage'?'PWD':reportData.cat==='Garbage'?'GHMC':'CMWSSB'}</strong> · Auto-priority: <strong style="color:var(--tn-red)">Urgent</strong></span>
        </div>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;margin-bottom:10px"><input type="checkbox" checked style="accent-color:var(--tn-red)"> <span>Notify me via SMS & Email on every status update</span></label>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;margin-bottom:18px"><input type="checkbox" checked style="accent-color:var(--tn-red)"> <span>Share with community for crowd-sourced pressure</span></label>
    </div>
    <div style="display:flex;justify-content:space-between"><button class="btn btn-outline" onclick="renderStep(3)">← Back</button><button class="btn btn-tn" onclick="submitReport()" style="min-width:170px">🚀 Submit to TN Govt →</button></div>
  `;
}

function goStep1(){
  const title = document.getElementById('rep-title')?.value;
  const cat = document.getElementById('rep-cat')?.value;
  const desc = document.getElementById('rep-desc')?.value;
  if(!title||!cat||!desc){showToast('Please fill all required fields','error');return;}
  reportData.title=title; reportData.cat=cat; reportData.desc=desc;
  renderStep(2);
}
function goStep2(){
  reportData.area = document.getElementById('rep-area')?.value||'Chennai';
  renderStep(3);
}
function goStep3(){ renderStep(4); }

function aiDetect(){
  const desc = document.getElementById('rep-desc')?.value||'';
  const cat = document.getElementById('rep-cat')?.value||'';
  const isUrgent = ['urgent','accident','dangerous','collapse','burst','flood','fire','child','block','injured'].some(k=>desc.toLowerCase().includes(k));
  const isHigh = ['broken','damaged','overflow','leaking','unsafe','sick'].some(k=>desc.toLowerCase().includes(k));
  const prio = isUrgent?'urgent':isHigh?'high':'medium';
  const sel = document.getElementById('rep-prio');
  if(sel) sel.value=prio;
  const box = document.getElementById('ai-detect-box');
  const txt = document.getElementById('ai-detect-text');
  if(box && (cat||desc.length>15)){
    box.style.display='flex';
    txt.textContent=`Category: ${cat||'Detecting…'} · Priority: ${prio.toUpperCase()} · Dept: ${cat==='Road Damage'?'PWD':cat==='Garbage'?'GHMC':'CMWSSB'}`;
  }
}

function submitReport(){
  const newId = 'TN-CHN-2025-00'+(ISSUES.length+1);
  userXP += 50;
  document.getElementById('s-xp').textContent='⭐ '+userXP.toLocaleString()+' XP';
  document.getElementById('succ-id').textContent='Issue ID: '+newId;
  document.getElementById('succ-title').textContent = t('reportSubmitted');
  document.getElementById('succ-xp').textContent = '+50 XP';
  document.getElementById('succ-sub').textContent = currentLang==='ta'
    ? 'உங்கள் புகார் தமிழ்நாடு அரசிடம் பதிவு செய்யப்பட்டுள்ளது. 72 மணி நேரத்தில் நடவடிக்கை எடுக்கப்படும்.'
    : 'Your complaint has been registered with the Tamil Nadu Government. The concerned department will take action within 72 hours.';
  reportData = {};
  capturedPhoto = null;
  showSuccess();
  addRTEvent('📢','New Issue Filed','TN-CHN-2025-00'+(ISSUES.length+1)+' · '+document.getElementById('rep-title')?.value,'just now');
}
function showSuccess(){ document.getElementById('success-overlay').classList.add('show'); }
function closeSuccess(){ document.getElementById('success-overlay').classList.remove('show'); }
function shareIssue(){ showToast('Share link copied! Share on WhatsApp, Twitter or Facebook.','success'); }

// ── MY ISSUES ──
function renderMyIssues(){
  const my = ISSUES.filter(i=>i.reporter==='Ravi Kumar');
  const el = document.getElementById('pg-myissues');
  el.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px" id="mi-filters">
      ${['all','pending','progress','resolved'].map(f=>`<button class="btn ${f==='all'?'btn-tn':'btn-outline'} btn-sm" onclick="filterMI('${f}',this)">${f==='all'?'All':f==='progress'?'In Progress':f.charAt(0).toUpperCase()+f.slice(1)}</button>`).join('')}
    </div>
    <div id="mi-list">${my.map(i=>issueCard(i,true)).join('')}</div>
  `;
}
function filterMI(f,btn){
  document.querySelectorAll('#mi-filters button').forEach(b=>{b.className='btn btn-outline btn-sm';});
  btn.className='btn btn-tn btn-sm';
  const my = ISSUES.filter(i=>i.reporter==='Ravi Kumar');
  const filtered = f==='all'?my:my.filter(i=>i.status===f);
  document.getElementById('mi-list').innerHTML = filtered.length?filtered.map(i=>issueCard(i,true)).join(''):`<div style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:40px;margin-bottom:8px">📭</div><p>No ${f} issues</p></div>`;
}

// ── MAP ──
function renderMap(){
  const el = document.getElementById(currentPage==='pg-map'?'pg-map':'pg-adashboard');
  const target = document.getElementById('pg-map');
  target.innerHTML = `
    <div class="card" style="margin-bottom:16px">
      <div class="card-hd" style="justify-content:space-between">🗺️ Chennai Live Issue Map <span class="live-badge"><span class="live-dot2"></span>LIVE</span></div>
      <div class="map-box" style="aspect-ratio:16/8">
        <div class="map-grid2"></div>
        ${ISSUES.map((is,i)=>{const l=10+(i*13)%80,t=8+(i*21)%78;return `<div class="map-marker mm-${is.status}${is.priority==='urgent'?' mm-urgent':''}" style="left:${l}%;top:${t}%;${is.priority==='urgent'?'width:18px;height:18px':''}" onclick="openIssueDrawer(${i})" title="${is.id}: ${is.title}"></div>`}).join('')}
        <div class="map-label">
          <div style="font-size:10px;font-weight:700;color:var(--text2);margin-bottom:4px">LEGEND</div>
          <div class="ml-row"><div class="ml-dot" style="background:#f59e0b"></div><span style="font-size:10px">Pending (${ISSUES.filter(i=>i.status==='pending').length})</span></div>
          <div class="ml-row"><div class="ml-dot" style="background:var(--tn-blue)"></div><span style="font-size:10px">In Progress (${ISSUES.filter(i=>i.status==='progress').length})</span></div>
          <div class="ml-row"><div class="ml-dot" style="background:var(--green)"></div><span style="font-size:10px">Resolved (${ISSUES.filter(i=>i.status==='resolved').length})</span></div>
          <div class="ml-row"><div class="ml-dot mm-urgent" style="background:var(--tn-red);width:12px;height:12px;border:2px solid #fff"></div><span style="font-size:10px;color:var(--tn-red);font-weight:700">Urgent (pulse)</span></div>
        </div>
      </div>
    </div>
    <div class="g4">
      ${ISSUES.slice(0,4).map(i=>`<div class="card" style="cursor:pointer;padding:16px" onclick="openIssueDrawer(${ISSUES.indexOf(i)})">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px"><span style="font-size:26px">${i.img}</span><span class="badge2 b-${i.status==='progress'?'progress':i.status}">${i.status==='progress'?'In Progress':i.status.charAt(0).toUpperCase()+i.status.slice(1)}</span></div>
        <div style="font-weight:700;font-size:13px;margin-bottom:3px">${i.title}</div>
        <div style="font-size:11px;color:var(--text3)">📍 ${i.loc.name}</div>
        <div style="font-size:11px;color:var(--text3);margin-top:2px">👍 ${i.upvotes} upvotes</div>
      </div>`).join('')}
    </div>
  `;
}

// ── REWARDS ──
function renderRewards(){
  const el = document.getElementById('pg-rewards');
  el.innerHTML = `
    <!-- TOP BANNER -->
    <div style="background:linear-gradient(135deg,#3d2800,#8b5e00,#d4a017);border-radius:var(--radius-xl);padding:24px 28px;margin-bottom:20px;position:relative;overflow:hidden">
      <div style="position:absolute;right:-10px;top:-10px;font-size:100px;opacity:0.1">🏆</div>
      <div style="display:flex;align-items:center;gap:20px">
        <div style="width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.15);border:3px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:24px;color:#fff">RK</div>
        <div>
          <div style="font-family:var(--font-display);font-size:22px;font-weight:800;color:#fff">Ravi Kumar</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.7)">Level 4 — City Watcher · Rank #3 Chennai</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:10px">
            <div style="font-family:var(--font-display);font-size:28px;font-weight:800;color:#f5c842">⭐ ${userXP.toLocaleString()} XP</div>
            <div>
              <div style="font-size:11px;color:rgba(255,255,255,0.5);margin-bottom:4px">Next Level: 1,500 XP</div>
              <div class="xp-bar-wrap" style="width:180px"><div class="xp-bar-fill" style="width:${Math.min(userXP/1500*100,100)}%"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="g2" style="margin-bottom:16px">
      <!-- BADGES -->
      <div class="card">
        <div class="card-hd">🏅 Badges (${BADGES.filter(b=>b.earned).length}/${BADGES.length} earned)</div>
        <div class="g4" style="grid-template-columns:repeat(4,1fr)">
          ${BADGES.map(b=>`<div class="badge-card ${b.earned?'earned':'locked'}">
            <div class="bc-icon">${b.icon}${b.earned?'<span class="crown">✨</span>':''}</div>
            <div class="bc-name">${currentLang==='ta'?b.nameTa:b.name}</div>
            <div class="bc-desc" style="font-size:9px">${b.desc}</div>
            <div class="bc-xp">${b.xp}</div>
          </div>`).join('')}
        </div>
      </div>

      <!-- MISSIONS -->
      <div class="card">
        <div class="card-hd">🎯 Active Missions</div>
        ${MISSIONS.map(m=>`<div class="reward-mission">
          <div class="rm-icon" style="background:${m.color}20">${m.icon}</div>
          <div class="rm-info">
            <div class="rm-title">${currentLang==='ta'?m.titleTa:m.title}</div>
            <div class="rm-desc">${m.desc}</div>
            <div class="rm-progress"><div class="rm-fill" style="width:${m.current/m.total*100}%;background:${m.color}"></div></div>
            <div style="font-size:10px;color:var(--text3);margin-top:3px">${m.current}/${m.total} completed</div>
          </div>
          <div class="rm-xp">${m.xp}</div>
        </div>`).join('')}
      </div>
    </div>

    <!-- LEADERBOARD -->
    <div class="card">
      <div class="card-hd" style="justify-content:space-between">🏆 Chennai Leaderboard — This Month <span style="font-size:11px;color:var(--text3);font-weight:400">Updated every hour</span></div>
      ${LEADERBOARD.map(l=>`<div class="leaderboard-item" style="${l.isMe?'border-color:var(--tn-gold);background:#fffaeb':''}">
        <div class="lb-rank ${l.rank===1?'r1':l.rank===2?'r2':l.rank===3?'r3':''}">${l.rank===1?'🥇':l.rank===2?'🥈':l.rank===3?'🥉':'#'+l.rank}</div>
        <div class="lb-av" style="background:${l.avatar||'linear-gradient(135deg,#d4a017,#f5c842)'}">${l.av}</div>
        <div class="lb-info">
          <div class="lb-name">${l.name} ${l.isMe?'<span style="font-size:10px;color:var(--tn-red);font-weight:700">(You)</span>':''}</div>
          <div class="lb-loc">📍 ${l.loc}</div>
          <div class="lb-badge-row">${l.badges.map(b=>`<span class="lb-mini-badge">${b}</span>`).join('')}</div>
        </div>
        <div class="lb-xp2">⭐ ${l.xp.toLocaleString()}</div>
      </div>`).join('')}
    </div>
  `;
}

// ── COMMUNITY ──
function renderCommunity(){
  const el = document.getElementById('pg-community');
  el.innerHTML = `
    <div class="g2">
      <div>
        <!-- POST COMPOSER -->
        <div class="card" style="margin-bottom:14px">
          <div class="card-hd">✍️ Share with Community</div>
          <div style="display:flex;gap:10px;margin-bottom:10px">
            <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#d4a017,#f5c842);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#3d2800;flex-shrink:0">RK</div>
            <textarea class="fta" placeholder="Share a civic issue, success story, or community tip with your neighborhood…" style="min-height:70px;resize:none" id="post-text"></textarea>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-outline btn-sm" onclick="showToast('Photo added to post','success')">📷 Photo</button>
            <button class="btn btn-outline btn-sm" onclick="showToast('Issue linked to post','success')">🔗 Link Issue</button>
            <button class="btn btn-tn btn-sm" style="margin-left:auto" onclick="postCommunity()">Post →</button>
          </div>
        </div>

        <!-- POSTS FEED -->
        ${COMMUNITY_POSTS.map(p=>communityPostHtml(p)).join('')}
      </div>

      <div>
        <!-- TRENDING -->
        <div class="card" style="margin-bottom:14px">
          <div class="card-hd">🔥 Trending Issues</div>
          ${ISSUES.sort((a,b)=>b.upvotes-a.upvotes).slice(0,4).map(i=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer" onclick="openIssueDrawer(${ISSUES.indexOf(i)})">
            <span style="font-size:20px">${i.img}</span>
            <div style="flex:1"><div style="font-weight:600;font-size:13px">${i.title}</div><div style="font-size:11px;color:var(--text3)">👍 ${i.upvotes} · ${i.loc.name}</div></div>
            <span class="badge2 b-${i.status==='progress'?'progress':i.status}" style="font-size:9px">${i.status==='progress'?'Active':i.status}</span>
          </div>`).join('')}
        </div>

        <!-- LEADERBOARD MINI -->
        <div class="card" style="margin-bottom:14px">
          <div class="card-hd" style="justify-content:space-between">🏆 Top Reporters <button class="btn btn-outline btn-sm" onclick="navigateTo('pg-rewards')">Full →</button></div>
          ${LEADERBOARD.slice(0,3).map(l=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
            <div style="font-family:var(--font-display);font-size:18px;font-weight:800;width:28px;color:${l.rank===1?'#d4a017':l.rank===2?'#94a3b8':'#92400e'}">${l.rank===1?'🥇':l.rank===2?'🥈':'🥉'}</div>
            <div style="width:34px;height:34px;border-radius:50%;background:${l.avatar||'linear-gradient(135deg,#d4a017,#f5c842)'};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:#3d2800">${l.av}</div>
            <div style="flex:1"><div style="font-weight:700;font-size:13px">${l.name}</div><div style="font-size:10px;color:var(--text3)">${l.loc}</div></div>
            <div style="font-weight:800;font-size:13px;color:var(--tn-gold)">⭐ ${l.xp.toLocaleString()}</div>
          </div>`).join('')}
        </div>

        <!-- QUICK STATS -->
        <div class="card">
          <div class="card-hd">📊 Community Stats</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${[['👥','4,821','Active Citizens'],['📢','342','Reports This Month'],['✅','89%','Resolution Rate'],['⭐','12,400','XP Distributed']].map(([ic,v,l])=>`<div style="background:var(--bg2);border-radius:10px;padding:12px;text-align:center"><div style="font-size:18px;margin-bottom:4px">${ic}</div><div style="font-family:var(--font-display);font-size:18px;font-weight:800">${v}</div><div style="font-size:10px;color:var(--text3)">${l}</div></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}
function communityPostHtml(p){
  return `<div class="community-post">
    <div class="cp-header">
      <div class="cp-av" style="background:${p.avatarColor}20;color:${p.avatarColor}">${p.avatar}</div>
      <div style="flex:1"><div class="cp-name">${p.user}</div><div class="cp-meta">📍 ${p.loc} · 🕐 ${p.time}</div></div>
      <span class="live-badge" style="font-size:10px;${p.upvoted?'':'opacity:0.6'}">Community</span>
    </div>
    ${p.issueId?`<div class="cp-issue-link" onclick="openIssueDrawer(${ISSUES.findIndex(i=>i.id===p.issueId)})">🔗 Linked Issue: ${p.issueId}</div>`:''}
    <div class="cp-content">${p.content}</div>
    ${p.img?`<div class="cp-image">${p.img}</div>`:''}
    <div>${p.tags.map(t=>`<span class="cp-tag">${t}</span>`).join('')}</div>
    <div class="cp-actions">
      <button class="cp-action-btn ${p.upvoted?'liked':''}" onclick="toggleLike(${p.id},this)">❤️ ${p.likes}</button>
      <button class="cp-action-btn" onclick="showToast('Comments loaded','info')">💬 ${p.comments}</button>
      <button class="cp-action-btn" onclick="showToast('Shared to WhatsApp','success')">📤 Share</button>
      <button class="cp-action-btn" onclick="showToast('Issue upvoted in system!','success');navigateTo('pg-myissues')">👍 Upvote Issue</button>
    </div>
  </div>`;
}
function toggleLike(id,btn){
  const p = COMMUNITY_POSTS.find(p=>p.id===id);
  if(!p) return;
  p.upvoted=!p.upvoted;
  p.likes += p.upvoted?1:-1;
  btn.className = 'cp-action-btn'+(p.upvoted?' liked':'');
  btn.textContent = '❤️ '+p.likes;
}
function postCommunity(){
  const txt = document.getElementById('post-text')?.value;
  if(!txt){showToast('Write something first!','error');return;}
  COMMUNITY_POSTS.unshift({id:Date.now(),user:'Ravi Kumar',avatar:'RK',avatarColor:'#d4a017',loc:'Perambur, Chennai',time:'Just now',content:txt,img:null,issueId:null,tags:['#Community'],likes:0,comments:0,upvoted:false});
  userXP+=10;
  document.getElementById('s-xp').textContent='⭐ '+userXP.toLocaleString()+' XP';
  showToast('Posted to community! +10 XP','success');
  renderCommunity();
}

// ── NOTIF PAGE ──
function renderNotifPage(){
  const el = document.getElementById('pg-notifications');
  el.innerHTML = `<div style="max-width:700px">
    <div class="card">
      <div class="card-hd" style="justify-content:space-between">🔔 Notifications <button class="btn btn-outline btn-sm" onclick="showToast('All marked as read','success')">Mark all read</button></div>
      ${NOTIFICATIONS.map(n=>`<div style="display:flex;gap:12px;padding:14px;border:1px solid ${!n.read?'#bfdbfe':'var(--border)'};border-radius:var(--radius);margin-bottom:8px;background:${!n.read?'#f0f9ff':'var(--bg)'}">
        <div style="width:40px;height:40px;border-radius:50%;background:${!n.read?'#dbeafe':'var(--bg2)'};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${n.icon}</div>
        <div style="flex:1">
          <div style="font-weight:${!n.read?700:500};font-size:14px">${currentLang==='ta'?n.titleTa:n.title}</div>
          <div style="font-size:12px;color:var(--text3);margin-top:2px">${n.msg}</div>
          <div style="font-size:11px;color:var(--text4);margin-top:4px">${n.time}</div>
        </div>
        ${!n.read?'<div style="width:9px;height:9px;background:var(--tn-blue);border-radius:50%;flex-shrink:0;margin-top:5px"></div>':''}
      </div>`).join('')}
    </div>
  </div>`;
}

// ── ADMIN DASHBOARD ──
function renderAdminDash(){
  const el = document.getElementById('pg-adashboard');
  el.innerHTML = `
    <div class="stats-grid" style="margin-bottom:20px">
      <div class="stat-card red"><div class="stat-icon2 si-red">📋</div><div><div class="stat-num">${ISSUES.length}</div><div class="stat-lbl">Total Issues</div><div class="stat-sub">↑ 12% this week</div></div></div>
      <div class="stat-card gold"><div class="stat-icon2 si-gold">⏳</div><div><div class="stat-num">${ISSUES.filter(i=>i.status==='pending').length}</div><div class="stat-lbl">Pending</div><div class="stat-sub">↑ 3 new today</div></div></div>
      <div class="stat-card blue"><div class="stat-icon2 si-blue">🔄</div><div><div class="stat-num">${ISSUES.filter(i=>i.status==='progress').length}</div><div class="stat-lbl">In Progress</div></div></div>
      <div class="stat-card green"><div class="stat-icon2 si-green">✅</div><div><div class="stat-num">${ISSUES.filter(i=>i.status==='resolved').length}</div><div class="stat-lbl">Resolved</div><div class="stat-sub">89% rate</div></div></div>
    </div>
    <div class="g2" style="margin-bottom:16px">
      <div class="card"><div class="card-hd">📊 Issues by Category</div><div class="chart-container"><canvas id="cat-chart"></canvas></div></div>
      <div class="card"><div class="card-hd">📈 Weekly Trend</div><div class="chart-container"><canvas id="trend-chart"></canvas></div></div>
    </div>
    <div class="g2">
      <div class="card">
        <div class="card-hd" style="justify-content:space-between">🚨 Urgent Issues <button class="btn btn-outline btn-sm" onclick="navigateTo('pg-allissues')">View All</button></div>
        ${ISSUES.filter(i=>i.priority==='urgent').map(i=>issueCard(i,false,true)).join('')}
      </div>
      <div class="card">
        <div class="card-hd">🏢 Department Load</div>
        ${[['PWD','#c0392b',65],['GHMC','#d4a017',82],['CMWSSB','#1a5276',48],['TANGEDCO','#1a7a4a',71],['Forest','#92400e',100]].map(([d,c,p])=>`<div class="dept-bar"><div class="dept-bar-name">${d}</div><div class="dept-bar-track"><div class="dept-bar-fill" style="width:${p}%;background:${c}"></div></div><div class="dept-bar-val">${p}%</div></div>`).join('')}
      </div>
    </div>
  `;
  setTimeout(()=>{
    renderCatChart(); renderTrendChart();
  },80);
}
function renderCatChart(){
  const ctx=document.getElementById('cat-chart');if(!ctx)return;
  const cats={};ISSUES.forEach(i=>cats[i.cat]=(cats[i.cat]||0)+1);
  new Chart(ctx,{type:'doughnut',data:{labels:Object.keys(cats),datasets:[{data:Object.values(cats),backgroundColor:['#c0392b','#d4a017','#1a5276','#1a7a4a','#8b5e00','#92400e'],borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{color:'#4a3f35',font:{size:11},boxWidth:12}}},cutout:'65%'}});
}
function renderTrendChart(){
  const ctx=document.getElementById('trend-chart');if(!ctx)return;
  new Chart(ctx,{type:'line',data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Reported',data:[12,19,8,15,22,11,18],borderColor:'#c0392b',backgroundColor:'rgba(192,57,43,0.06)',tension:0.4,pointRadius:4,fill:true},{label:'Resolved',data:[8,14,6,12,18,9,14],borderColor:'#1a7a4a',backgroundColor:'rgba(26,122,74,0.06)',tension:0.4,pointRadius:4,fill:true}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#4a3f35',font:{size:11}}}},scales:{x:{grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#8b7d6b'}},y:{grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#8b7d6b'}}}}});
}

// ── ALL ISSUES (ADMIN) ──
function renderAllIssues(){
  const el = document.getElementById('pg-allissues');
  el.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px" id="ai-filters">
      ${['all','pending','progress','resolved','Road Damage','Garbage','Water Leakage','Public Safety'].map((f,i)=>`<button class="btn ${i===0?'btn-tn':'btn-outline'} btn-sm" onclick="filterAdmin('${f}',this)">${f==='all'?'All Issues':f==='progress'?'In Progress':f}</button>`).join('')}
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <table style="width:100%;border-collapse:collapse" id="ai-table">
        <thead><tr style="background:var(--bg2)">
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">ID</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Issue</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Category</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Priority</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Status</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Dept</th>
          <th style="padding:12px 16px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">Actions</th>
        </tr></thead>
        <tbody id="ai-tbody"></tbody>
      </table>
    </div>
  `;
  renderAdminTable(ISSUES);
}
function renderAdminTable(issues){
  const tb = document.getElementById('ai-tbody');
  if(!tb) return;
  tb.innerHTML = issues.map((is,idx)=>`<tr style="border-bottom:1px solid var(--border);transition:background 0.15s" onmouseover="this.style.background='var(--bg2)'" onmouseout="this.style.background=''">
    <td style="padding:12px 16px;font-family:monospace;font-size:11px;color:var(--text3)">${is.id}</td>
    <td style="padding:12px 16px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:20px">${is.img}</span><div><div style="font-weight:600;font-size:13px">${is.title}</div><div style="font-size:11px;color:var(--text3)">📍 ${is.loc.name}</div></div></div></td>
    <td style="padding:12px 16px"><span class="b-cat">${is.cat}</span></td>
    <td style="padding:12px 16px"><div style="display:flex;align-items:center;gap:5px"><span class="pdot pd-${is.priority}"></span><span style="font-size:12px;text-transform:capitalize">${is.priority}</span></div></td>
    <td style="padding:12px 16px"><select style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:5px 10px;font-size:12px;font-family:var(--font-body);color:var(--text);cursor:pointer" onchange="updateAdminStatus(${idx},this.value)">
      <option value="pending" ${is.status==='pending'?'selected':''}>Pending</option>
      <option value="progress" ${is.status==='progress'?'selected':''}>In Progress</option>
      <option value="resolved" ${is.status==='resolved'?'selected':''}>Resolved</option>
    </select></td>
    <td style="padding:12px 16px;font-size:12px">${is.dept}</td>
    <td style="padding:12px 16px"><div style="display:flex;gap:5px">
      <button class="btn btn-outline btn-sm btn-icon2" onclick="openIssueDrawer(${idx})" title="View">👁</button>
      <button class="btn btn-outline btn-sm btn-icon2" onclick="showToast('Reassigned to dept','info')" title="Assign">🏢</button>
    </div></td>
  </tr>`).join('');
}
function filterAdmin(f,btn){
  document.querySelectorAll('#ai-filters button').forEach(b=>{b.className='btn btn-outline btn-sm';});
  btn.className='btn btn-tn btn-sm';
  const filtered = f==='all'?ISSUES:ISSUES.filter(i=>i.status===f||i.cat===f);
  renderAdminTable(filtered);
}
function updateAdminStatus(idx,val){ISSUES[idx].status=val;showToast(`Issue ${ISSUES[idx].id} → ${val}`,'success');addRTEvent('🔄','Status Updated',ISSUES[idx].id+' → '+val,'just now');}

// ── ANALYTICS ──
function renderAnalytics(){
  const el = document.getElementById('pg-analytics');
  el.innerHTML = `
    <div style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap">
      ${[['94%','Resolution Rate','#c0392b'],['2.4 days','Avg. Resolution','#d4a017'],['4.2 ★','Citizen Rating','#1a7a4a'],['342','MTD Reports','#1a5276']].map(([v,l,c])=>`<div class="mini-kpi"><div class="kv" style="color:${c}">${v}</div><div class="kl">${l}</div></div>`).join('')}
    </div>
    <div class="g2" style="margin-bottom:16px">
      <div class="card"><div class="card-hd">📊 Monthly Volume</div><div class="chart-container"><canvas id="vol-chart"></canvas></div></div>
      <div class="card"><div class="card-hd">🏢 Dept Resolution %</div><div class="chart-container"><canvas id="dept-chart"></canvas></div></div>
    </div>
    <div class="g2">
      <div class="card"><div class="card-hd">⚡ Priority Mix</div><div class="chart-container"><canvas id="prio-chart"></canvas></div></div>
      <div class="card">
        <div class="card-hd">📍 Hotspot Areas</div>
        ${[['Anna Salai',34],['T-Nagar',28],['Velachery',22],['Adyar',18],['Tambaram',15]].map(([a,n])=>`<div class="dept-bar"><div class="dept-bar-name">${a}</div><div class="dept-bar-track"><div class="dept-bar-fill" style="width:${n*2.5}%;background:var(--tn-red)"></div></div><div class="dept-bar-val">${n}</div></div>`).join('')}
      </div>
    </div>
  `;
  setTimeout(()=>{
    new Chart(document.getElementById('vol-chart'),{type:'bar',data:{labels:['Jan','Feb','Mar','Apr','May','Jun'],datasets:[{label:'Reported',data:[45,62,38,71,55,89],backgroundColor:'rgba(192,57,43,0.25)',borderColor:'#c0392b',borderWidth:2},{label:'Resolved',data:[38,54,32,65,48,78],backgroundColor:'rgba(26,122,74,0.25)',borderColor:'#1a7a4a',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#4a3f35',font:{size:11}}}},scales:{x:{grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#8b7d6b'}},y:{grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#8b7d6b'}}}}});
    new Chart(document.getElementById('dept-chart'),{type:'bar',data:{labels:['PWD','GHMC','CMWSSB','TANGEDCO','Forest'],datasets:[{label:'Resolved %',data:[88,92,79,95,100],backgroundColor:['rgba(192,57,43,0.5)','rgba(212,160,23,0.5)','rgba(26,82,118,0.5)','rgba(26,122,74,0.5)','rgba(146,64,14,0.5)'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,indexAxis:'y',plugins:{legend:{display:false}},scales:{x:{max:100,grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#8b7d6b',callback:v=>v+'%'}},y:{grid:{color:'rgba(0,0,0,0.04)'},ticks:{color:'#4a3f35'}}}}});
    new Chart(document.getElementById('prio-chart'),{type:'pie',data:{labels:['Urgent','High','Medium','Low'],datasets:[{data:[15,28,42,15],backgroundColor:['rgba(192,57,43,0.8)','rgba(230,126,34,0.8)','rgba(212,160,23,0.8)','rgba(139,125,107,0.5)'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{color:'#4a3f35',font:{size:11},boxWidth:12}}}}});
  },80);
}

// ── DEPARTMENTS ──
function renderDepts(){
  const depts = [
    {icon:'🏗️',name:'PWD',desc:'Roads & Bridges',issues:8,resolved:7,color:'#c0392b'},
    {icon:'🗑️',name:'GHMC',desc:'Garbage & Sanitation',issues:12,resolved:11,color:'#d4a017'},
    {icon:'💧',name:'CMWSSB',desc:'Water & Sewage',issues:15,resolved:12,color:'#1a5276'},
    {icon:'⚡',name:'TANGEDCO',desc:'Electricity',issues:6,resolved:6,color:'#1a7a4a'},
    {icon:'🌳',name:'Forest Dept',desc:'Trees & Parks',issues:4,resolved:4,color:'#92400e'},
    {icon:'🚦',name:'Traffic Police',desc:'Traffic & Safety',issues:9,resolved:7,color:'#8b1a1a'},
  ];
  document.getElementById('pg-departments').innerHTML = `
    <div class="g3" style="margin-bottom:20px">
      ${depts.map(d=>`<div class="card" style="cursor:pointer;text-align:center;padding:20px" onclick="showToast('${d.name}: ${d.issues} issues, ${d.resolved} resolved','info')">
        <div style="font-size:36px;margin-bottom:8px">${d.icon}</div>
        <div style="font-family:var(--font-display);font-weight:800;font-size:15px;margin-bottom:3px">${d.name}</div>
        <div style="font-size:12px;color:var(--text3);margin-bottom:12px">${d.desc}</div>
        <div style="display:flex;justify-content:center;gap:16px;font-size:12px">
          <span><strong style="color:var(--tn-red)">${d.issues}</strong> Total</span>
          <span><strong style="color:var(--green)">${d.resolved}</strong> Resolved</span>
        </div>
        <div class="xp-bar-wrap" style="margin-top:10px"><div class="xp-bar-fill" style="width:${d.resolved/d.issues*100}%;background:${d.color}"></div></div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-hd">👥 Department Performance</div>
      <table style="width:100%;border-collapse:collapse">
        <thead><tr style="background:var(--bg2)">${['Department','Total','Pending','In Progress','Resolved','Avg. Time','Rating'].map(h=>`<th style="padding:10px 14px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);font-weight:700;border-bottom:1px solid var(--border)">${h}</th>`).join('')}</tr></thead>
        <tbody>${depts.map(d=>`<tr style="border-bottom:1px solid var(--border)">
          <td style="padding:12px 14px"><div style="display:flex;align-items:center;gap:8px">${d.icon}<strong>${d.name}</strong></div><div style="font-size:11px;color:var(--text3)">${d.desc}</div></td>
          <td style="padding:12px 14px">${d.issues}</td>
          <td style="padding:12px 14px"><span class="badge2 b-pending">${Math.floor(d.issues*0.15)}</span></td>
          <td style="padding:12px 14px"><span class="badge2 b-progress">${d.issues-d.resolved-Math.floor(d.issues*0.15)}</span></td>
          <td style="padding:12px 14px"><span class="badge2 b-resolved">${d.resolved}</span></td>
          <td style="padding:12px 14px;color:var(--green);font-weight:700">${(Math.random()*2+1).toFixed(1)} days</td>
          <td style="padding:12px 14px;color:var(--tn-gold)">⭐ ${(Math.random()*1+3.5).toFixed(1)}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
  `;
}

// ══════════════════════════════════════
// HELPERS
// ══════════════════════════════════════
function issueCard(issue, showActions=false, compact=false){
  const statusBadge = {pending:'b-pending',progress:'b-progress',resolved:'b-resolved'}[issue.status]||'b-pending';
  const statusLabel = {pending:'Pending',progress:'In Progress',resolved:'Resolved'}[issue.status];
  return `<div class="issue-item" onclick="openIssueDrawer(${ISSUES.indexOf(issue)})">
    <div class="issue-emoji">${issue.img}</div>
    <div class="issue-info">
      <div class="issue-title2">${currentLang==='ta'?(issue.titleTa||issue.title):issue.title}</div>
      <div class="issue-meta2">
        <span>📍 ${issue.loc.name}</span>
        <span>📅 ${issue.date}</span>
        <span style="display:flex;align-items:center;gap:3px"><span class="pdot pd-${issue.priority}"></span>${issue.priority}</span>
        <span class="ai-badge">🤖 ${issue.ai_conf}%</span>
      </div>
    </div>
    <div class="issue-right2">
      <span class="badge2 ${statusBadge}">${statusLabel}</span>
      <span style="font-size:11px;color:var(--text3)">👍 ${issue.upvotes}</span>
      <span class="b-cat">${issue.cat}</span>
    </div>
  </div>`;
}

function openIssueDrawer(idx){
  const i = ISSUES[idx];
  if(!i) return;
  document.getElementById('dw-issue-title').textContent = i.id+' · '+i.cat;
  document.getElementById('dw-issue-body').innerHTML = `
    <div class="dw-img">${i.img}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
      <span class="badge2 b-${i.status==='progress'?'progress':i.status}">${i.status==='progress'?'In Progress':i.status.charAt(0).toUpperCase()+i.status.slice(1)}</span>
      <span class="badge2 b-${i.priority}">${i.priority.charAt(0).toUpperCase()+i.priority.slice(1)}</span>
      <span class="b-cat">${i.cat}</span>
      <span class="ai-badge">🤖 ${i.ai_conf}% confidence</span>
    </div>
    <h3 style="font-family:var(--font-display);font-size:17px;font-weight:800;margin-bottom:8px">${currentLang==='ta'?(i.titleTa||i.title):i.title}</h3>
    <p style="font-size:13px;color:var(--text2);margin-bottom:16px;line-height:1.6">${i.desc}</p>
    <div style="background:var(--bg2);border-radius:var(--radius);padding:14px;margin-bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12px">
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">Location</div>📍 ${i.loc.name}</div>
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">GPS</div><span style="font-family:monospace;color:var(--tn-red)">${i.loc.lat}, ${i.loc.lng}</span></div>
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">Reporter</div>👤 ${i.reporter}</div>
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">Date</div>📅 ${i.date}</div>
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">Department</div>🏢 ${i.dept}</div>
      <div><div style="color:var(--text3);font-size:10px;font-weight:700;text-transform:uppercase;margin-bottom:2px">Upvotes</div>👍 ${i.upvotes} citizens</div>
    </div>
    ${i.comments.length?`<div style="margin-bottom:16px">
      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--text3);margin-bottom:8px">Updates</div>
      ${i.comments.map(c=>`<div style="background:var(--bg2);border-radius:10px;padding:12px;margin-bottom:8px">
        <div style="font-size:11px;font-weight:700;color:var(--tn-blue);margin-bottom:3px">🏛️ ${c.author}</div>
        <p style="font-size:13px;color:var(--text2)">${c.text}</p>
        <div style="font-size:10px;color:var(--text4);margin-top:4px">${c.time}</div>
      </div>`).join('')}
    </div>`:''}
    ${currentRole==='admin'?`<div style="display:flex;gap:8px">
      <select class="fs" style="font-size:13px;flex:1" onchange="updateAdminStatus(${idx},this.value)">
        <option value="pending" ${i.status==='pending'?'selected':''}>Pending</option>
        <option value="progress" ${i.status==='progress'?'selected':''}>In Progress</option>
        <option value="resolved" ${i.status==='resolved'?'selected':''}>Resolved</option>
      </select>
      <button class="btn btn-tn" onclick="showToast('Status updated!','success');closeIssueDrawer()">Update</button>
    </div>`:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button class="btn btn-outline btn-full" onclick="showToast('Upvoted! +5 XP 👍','success');userXP+=5">👍 Upvote (${i.upvotes})</button>
      <button class="btn btn-tn btn-full" onclick="showToast('Shared to WhatsApp!','success')">📤 Share</button>
    </div>`}
  `;
  document.getElementById('issue-detail-drawer').classList.add('open');
}
function closeIssueDrawer(){ document.getElementById('issue-detail-drawer').classList.remove('open'); }

// NOTIFICATIONS DRAWER
function openNotifications(){
  const body = document.getElementById('notif-body');
  body.innerHTML = NOTIFICATIONS.map(n=>`<div style="display:flex;gap:12px;padding:14px;border-bottom:1px solid var(--border);background:${!n.read?'#f0f9ff':''}">
    <div style="width:38px;height:38px;border-radius:50%;background:${!n.read?'#dbeafe':'var(--bg2)'};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${n.icon}</div>
    <div style="flex:1">
      <div style="font-weight:${!n.read?700:500};font-size:13px">${currentLang==='ta'?n.titleTa:n.title}</div>
      <div style="font-size:11px;color:var(--text3)">${n.msg}</div>
      <div style="font-size:10px;color:var(--text4);margin-top:3px">${n.time}</div>
    </div>
    ${!n.read?'<div style="width:8px;height:8px;background:var(--tn-blue);border-radius:50%;flex-shrink:0;margin-top:4px"></div>':''}
  </div>`).join('');
  document.getElementById('notif-drawer').classList.add('open');
}
function closeNotifDrawer(){ document.getElementById('notif-drawer').classList.remove('open'); }

// TOAST
function showToast(msg, type='success'){
  const wrap = document.getElementById('toast-wrap');
  const t = document.createElement('div');
  const icons = {success:'✅',error:'❌',info:'ℹ️',warn:'⚠️'};
  t.className = `toast2 t-${type}`;
  t.innerHTML = `<span>${icons[type]||'📣'}</span><span style="flex:1;font-size:13px">${msg}</span><button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:var(--text3);font-size:16px">✕</button>`;
  wrap.appendChild(t);
  setTimeout(()=>t.remove(),4000);
}

// ══════════════════════════════════════
// CAMERA
// ══════════════════════════════════════
async function openCamera(){
  const overlay = document.getElementById('camera-overlay');
  overlay.classList.add('show');
  document.getElementById('cam-preview').style.display='none';
  document.getElementById('camera-video').style.display='block';
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:cameraFacing},audio:false});
    document.getElementById('camera-video').srcObject = cameraStream;
  } catch(err){
    showToast('Camera access denied. Using gallery mode.','warn');
    document.getElementById('gallery-input').click();
    closeCamera();
    return;
  }
  updateCamMeta();
  setInterval(updateCamClock,1000);
}
function updateCamMeta(){
  const meta = document.getElementById('camera-meta');
  if(meta) meta.innerHTML = `<div>📍 ${geoCoords.lat.toFixed(6)}°N, ${geoCoords.lng.toFixed(6)}°E · ±5m</div><div>🕐 <span id="cam-time">${new Date().toLocaleTimeString()}</span></div><div>📋 TN CivicPulse · நல்லாட்சி</div>`;
}
function updateCamClock(){const el=document.getElementById('cam-time');if(el)el.textContent=new Date().toLocaleTimeString();}
async function switchCamera(){
  cameraFacing = cameraFacing==='environment'?'user':'environment';
  if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());}
  await openCamera();
}
function capturePhoto(){
  const video = document.getElementById('camera-video');
  const canvas = document.getElementById('cam-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = video.videoWidth||640;
  canvas.height = video.videoHeight||480;
  ctx.drawImage(video,0,0,canvas.width,canvas.height);
  // Draw geotag watermark
  ctx.fillStyle='rgba(0,0,0,0.65)';
  ctx.fillRect(0,canvas.height-70,canvas.width,70);
  ctx.fillStyle='#ffffff';
  ctx.font='bold 13px monospace';
  ctx.fillText(`📍 ${geoCoords.lat.toFixed(6)}°N, ${geoCoords.lng.toFixed(6)}°E`,10,canvas.height-45);
  ctx.fillText(`🕐 ${new Date().toLocaleString()} · TN CivicPulse`,10,canvas.height-22);
  capturedPhoto = canvas.toDataURL('image/jpeg',0.85);
  // Show preview
  document.getElementById('camera-video').style.display='none';
  const prev = document.getElementById('cam-preview');
  prev.style.display='flex';
  document.getElementById('geo-stamp-display').textContent=`📍 ${geoCoords.lat.toFixed(6)}, ${geoCoords.lng.toFixed(6)} · ${new Date().toLocaleString()}`;
  if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());}
}
function retakePhoto(){
  document.getElementById('cam-preview').style.display='none';
  document.getElementById('camera-video').style.display='block';
  capturedPhoto=null;
  openCamera();
}
function usePhoto(){
  closeCamera();
  showToast('📷 Geo-tagged photo attached! AI analyzing…','success');
  setTimeout(()=>{
    showToast('🤖 AI: Road damage detected · Severity: HIGH · Confidence: 93%','info');
    const area = document.getElementById('photo-preview-area');
    if(area){area.style.display='block';area.innerHTML='<div style="background:#e8f5ee;border:1px solid #a7f3d0;border-radius:8px;padding:8px 12px;font-size:12px;color:var(--green);display:flex;align-items:center;gap:6px">✅ Geo-tagged photo attached · AI analyzed</div>';}
  },1000);
}
function closeCamera(){
  if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null;}
  document.getElementById('camera-overlay').classList.remove('show');
}
function showUploadOptions(){}
function uploadFromGallery(){ document.getElementById('gallery-input').click(); closeCamera(); }
function handleGalleryUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  capturedPhoto = URL.createObjectURL(file);
  showToast('Photo uploaded! Attaching geo-tag…','success');
  setTimeout(()=>{showToast('📍 GPS coordinates stamped on photo','success');},800);
  const area = document.getElementById('photo-preview-area');
  if(area){area.style.display='block';area.innerHTML=`<div style="background:#e8f5ee;border:1px solid #a7f3d0;border-radius:8px;padding:8px 12px;font-size:12px;color:var(--green);display:flex;align-items:center;gap:6px">✅ Photo attached · ${file.name}</div>`;}
}

// ══════════════════════════════════════
// GPS
// ══════════════════════════════════════
function getGPS(){
  if(navigator.geolocation){
    navigator.geolocation.watchPosition(pos=>{
      geoCoords.lat = pos.coords.latitude;
      geoCoords.lng = pos.coords.longitude;
      const cd = document.getElementById('coord-display');
      if(cd) cd.textContent=`${geoCoords.lat.toFixed(4)}°N, ${geoCoords.lng.toFixed(4)}°E`;
    },()=>{},{ enableHighAccuracy:true,maximumAge:10000 });
  }
}

// ══════════════════════════════════════
// REAL-TIME TICKER + FEED
// ══════════════════════════════════════
const RT_EVENTS = [];
function addRTEvent(icon,title,detail,time){
  RT_EVENTS.unshift({icon,title,detail,time});
  if(RT_EVENTS.length>20) RT_EVENTS.pop();
  renderRTFeedMini();
  updateTicker();
}
function renderRTFeedMini(){
  const el = document.getElementById('rt-feed-mini');
  if(!el) return;
  const items = RT_EVENTS.slice(0,5);
  if(!items.length){el.innerHTML=`<div style="font-size:12px;color:var(--text3);text-align:center;padding:16px">Monitoring city issues…</div>`;return;}
  el.innerHTML = items.map(e=>`<div class="rt-event">
    <div class="rt-icon2" style="background:var(--bg2)">${e.icon}</div>
    <div class="rt-content"><p>${e.title} · <span style="color:var(--text3)">${e.detail}</span></p><time>${e.time}</time></div>
  </div>`).join('');
}
function updateTicker(){
  const e = RT_EVENTS[0];
  if(!e) return;
  document.getElementById('ticker-inner').textContent = `${e.icon} ${e.title}: ${e.detail} · ${e.time}`;
}
function startRealtimeTicker(){
  const events = [
    ['📢','New Report','Pothole at Velachery Main Road'],
    ['✅','Resolved','Water pipe burst at Poonamallee fixed'],
    ['🔄','Assigned','Sewage overflow → CMWSSB Dept'],
    ['👍','Upvoted','Open manhole issue now has 65 upvotes'],
    ['⭐','Badge Earned','Kavitha Devi earned Change Maker badge'],
    ['🔄','Status Updated','Road damage Anna Salai → In Progress'],
    ['📢','New Report','Broken street light near Mylapore'],
    ['✅','Resolved','Garbage pile T-Nagar cleared by GHMC'],
  ];
  let i = 0;
  const tick = ()=>{
    const e = events[i%events.length];
    addRTEvent(e[0],e[1],e[2],'just now');
    i++;
  };
  tick();
  setInterval(tick, 8000);
}

// Backdrop close
document.getElementById('issue-detail-drawer').addEventListener('click',e=>{if(e.target===e.currentTarget)closeIssueDrawer();});
document.getElementById('notif-drawer').addEventListener('click',e=>{if(e.target===e.currentTarget)closeNotifDrawer();});
document.getElementById('success-overlay').addEventListener('click',e=>{if(e.target===e.currentTarget)closeSuccess();});

// Mobile sidebar
document.addEventListener('DOMContentLoaded',()=>{
  const mm = document.getElementById('mob-menu');
  if(mm) mm.style.display='flex';
  window.addEventListener('resize',()=>{if(window.innerWidth>768)document.getElementById('sidebar').classList.remove('open');});
});