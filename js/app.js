// ===== EVENT MANAGEMENT PORTAL — APP.JS =====
const today = new Date();
const fd = (d) => d.toISOString().split('T')[0];
const addD = (d,n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };

const EVENT_TYPES = ['Conference','Workshop','Concert','Wedding','Corporate','Exhibition','Seminar','Sports'];
const TYPE_COLORS = {Conference:'#7c3aed',Workshop:'#0284c7',Concert:'#db2777',Wedding:'#f59e0b',Corporate:'#059669',Exhibition:'#f97316',Seminar:'#6d28d9',Sports:'#dc2626'};
const TYPE_EMOJIS = {Conference:'🎤',Workshop:'🔧',Concert:'🎵',Wedding:'💍',Corporate:'🏢',Exhibition:'🖼️',Seminar:'📖',Sports:'⚽'};

// ===== DEFAULT DATA =====
const DEFAULT_EVENTS = [
  {id:'ev001',name:'TechVision Summit 2025',type:'Conference',date:fd(addD(today,10)),endDate:fd(addD(today,11)),time:'09:00',venue:'v001',organizer:'Rahul Mehta',capacity:500,registered:342,price:1500,status:'upcoming',desc:'Annual technology conference featuring industry leaders and innovators.'},
  {id:'ev002',name:'Design Thinking Workshop',type:'Workshop',date:fd(addD(today,5)),endDate:fd(addD(today,5)),time:'10:00',venue:'v002',organizer:'Priya Sharma',capacity:50,registered:48,price:800,status:'upcoming',desc:'Hands-on workshop on design thinking and user experience.'},
  {id:'ev003',name:'Harmony Music Festival',type:'Concert',date:fd(addD(today,20)),endDate:fd(addD(today,21)),time:'18:00',venue:'v003',organizer:'Ankit DJ Crew',capacity:2000,registered:1850,price:599,status:'upcoming',desc:'Two-day music festival featuring top indie artists.'},
  {id:'ev004',name:'StartupIndia Expo',type:'Exhibition',date:fd(addD(today,-3)),endDate:fd(addD(today,-1)),time:'10:00',venue:'v001',organizer:'NASSCOM',capacity:1000,registered:1000,price:0,status:'completed',desc:'Annual startup exhibition connecting founders and investors.'},
  {id:'ev005',name:'AI & ML Masterclass',type:'Seminar',date:fd(addD(today,2)),endDate:fd(addD(today,2)),time:'14:00',venue:'v002',organizer:'DeepLearn Inc.',capacity:80,registered:65,price:1200,status:'upcoming',desc:'Advanced seminar on artificial intelligence and machine learning.'},
  {id:'ev006',name:'Annual Sports Meet 2025',type:'Sports',date:fd(addD(today,15)),endDate:fd(addD(today,16)),time:'07:00',venue:'v004',organizer:'City Sports Club',capacity:300,registered:280,price:200,status:'upcoming',desc:'Inter-corporate sports competition with 12 games.'},
  {id:'ev007',name:'Wedding of Arjun & Priya',type:'Wedding',date:fd(addD(today,30)),endDate:fd(addD(today,30)),time:'11:00',venue:'v005',organizer:'Royal Events',capacity:400,registered:380,price:0,status:'upcoming',desc:'Grand wedding celebration with traditional ceremonies.'},
  {id:'ev008',name:'Leadership Summit',type:'Corporate',date:fd(today),endDate:fd(today),time:'09:30',venue:'v001',organizer:'Corp Connect',capacity:200,registered:198,price:2500,status:'ongoing',desc:'One-day corporate leadership development summit.'},
];

const DEFAULT_ATTENDEES = [
  {id:'at001',name:'Arjun Patel',email:'arjun@gmail.com',phone:'9900001111',event:'ev001',ticket:'T-001',status:'confirmed',joined:fd(addD(today,-5)),city:'Mumbai'},
  {id:'at002',name:'Sneha Verma',email:'sneha@gmail.com',phone:'9900002222',event:'ev001',ticket:'T-002',status:'confirmed',joined:fd(addD(today,-4)),city:'Delhi'},
  {id:'at003',name:'Rahul Shah',email:'rahul@gmail.com',phone:'9900003333',event:'ev002',ticket:'T-003',status:'confirmed',joined:fd(addD(today,-3)),city:'Pune'},
  {id:'at004',name:'Meena Joshi',email:'meena@gmail.com',phone:'9900004444',event:'ev003',ticket:'T-004',status:'pending',joined:fd(addD(today,-2)),city:'Surat'},
  {id:'at005',name:'Vikram Rao',email:'vikram@gmail.com',phone:'9900005555',event:'ev005',ticket:'T-005',status:'confirmed',joined:fd(addD(today,-1)),city:'Bangalore'},
  {id:'at006',name:'Pooja Iyer',email:'pooja@gmail.com',phone:'9900006666',event:'ev006',ticket:'T-006',status:'confirmed',joined:fd(today),city:'Chennai'},
  {id:'at007',name:'Deepak Nair',email:'deepak@gmail.com',phone:'9900007777',event:'ev004',ticket:'T-007',status:'attended',joined:fd(addD(today,-6)),city:'Hyderabad'},
  {id:'at008',name:'Anjali Singh',email:'anjali@gmail.com',phone:'9900008888',event:'ev008',ticket:'T-008',status:'confirmed',joined:fd(today),city:'Jaipur'},
];

const DEFAULT_SPEAKERS = [
  {id:'sp001',name:'Dr. Arun Gupta',title:'Chief AI Officer',org:'TechCorp India',event:'ev001',topic:'Future of AI',color:'#7c3aed',bio:'15+ years in AI research and development.'},
  {id:'sp002',name:'Kavya Nair',title:'UX Lead',org:'DesignStudio',event:'ev002',topic:'Design Systems',color:'#db2777',bio:'Award-winning designer with global experience.'},
  {id:'sp003',name:'Rahul Dev',title:'Startup Founder',org:'FinNext',event:'ev005',topic:'ML in Finance',color:'#0284c7',bio:'Serial entrepreneur and ML enthusiast.'},
  {id:'sp004',name:'Priya Menon',title:'Product Director',org:'GlobalSoft',event:'ev001',topic:'Product Strategy',color:'#059669',bio:'Built products used by 10M+ users.'},
  {id:'sp005',name:'Ankit Sharma',title:'DevOps Expert',org:'CloudBase',event:'ev005',topic:'Cloud Architecture',color:'#f59e0b',bio:'Expert in cloud-native systems and DevOps.'},
];

const DEFAULT_VENUES = [
  {id:'v001',name:'Grand Convention Center',city:'Mumbai',address:'BKC, Bandra East, Mumbai - 400051',capacity:1500,type:'Convention Hall',amenities:'WiFi, Parking, Stage, AV System',emoji:'🏛️',status:'available'},
  {id:'v002',name:'Innovation Hub',city:'Pune',address:'Hinjewadi IT Park, Pune - 411057',capacity:100,type:'Conference Room',amenities:'WiFi, Projector, Whiteboard',emoji:'💡',status:'available'},
  {id:'v003',name:'Open Air Amphitheatre',city:'Bangalore',address:'Lalbagh Road, Bangalore - 560027',capacity:5000,type:'Outdoor Venue',amenities:'Stage, Sound System, Lighting',emoji:'🎪',status:'available'},
  {id:'v004',name:'City Sports Complex',city:'Delhi',address:'Jawaharlal Nehru Stadium, Delhi - 110003',capacity:500,type:'Sports Arena',amenities:'Grounds, Locker Rooms, Cafeteria',emoji:'⚽',status:'available'},
  {id:'v005',name:'Royal Banquet Hall',city:'Jaipur',address:'MI Road, Jaipur - 302001',capacity:600,type:'Banquet Hall',amenities:'Decoration, Catering, Parking',emoji:'👑',status:'booked'},
];

const DEFAULT_SCHEDULE = [
  {id:'sc001',event:'ev001',title:'Opening Keynote',speaker:'sp001',time:'09:00',duration:60,venue:'Main Hall',type:'keynote'},
  {id:'sc002',event:'ev001',title:'AI in Healthcare Panel',speaker:'sp004',time:'10:30',duration:90,venue:'Hall A',type:'panel'},
  {id:'sc003',event:'ev001',title:'Networking Lunch',speaker:'',time:'13:00',duration:60,venue:'Lobby',type:'break'},
  {id:'sc004',event:'ev001',title:'Product Strategy Workshop',speaker:'sp004',time:'14:30',duration:90,venue:'Hall B',type:'workshop'},
  {id:'sc005',event:'ev005',title:'ML Fundamentals',speaker:'sp003',time:'14:00',duration:120,venue:'Room 1',type:'session'},
  {id:'sc006',event:'ev005',title:'Cloud Architecture Deep Dive',speaker:'sp005',time:'16:30',duration:90,venue:'Room 2',type:'session'},
];

const DEFAULT_NOTIFICATIONS = [
  {id:'n1',text:'Event "Leadership Summit" is LIVE today',time:'9:30 AM',type:'live'},
  {id:'n2',text:'Design Thinking Workshop is 96% full (48/50)',time:'1 hour ago',type:'warning'},
  {id:'n3',text:'New registration for TechVision Summit — Anjali Singh',time:'2 hours ago',type:'info'},
];

const DEFAULT_ACTIVITY = [
  {id:'a1',text:'Anjali Singh registered for Leadership Summit',time:'30m ago'},
  {id:'a2',text:'StartupIndia Expo marked as Completed',time:'2h ago'},
  {id:'a3',text:'New speaker Dr. Arun Gupta added to TechVision Summit',time:'3h ago'},
];

// ===== STORAGE =====
const S={get:(k)=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
function initData(){
  if(!S.get('em_events')) S.set('em_events',DEFAULT_EVENTS);
  if(!S.get('em_attendees')) S.set('em_attendees',DEFAULT_ATTENDEES);
  if(!S.get('em_speakers')) S.set('em_speakers',DEFAULT_SPEAKERS);
  if(!S.get('em_venues')) S.set('em_venues',DEFAULT_VENUES);
  if(!S.get('em_schedule')) S.set('em_schedule',DEFAULT_SCHEDULE);
  if(!S.get('em_notifications')) S.set('em_notifications',DEFAULT_NOTIFICATIONS);
  if(!S.get('em_activity')) S.set('em_activity',DEFAULT_ACTIVITY);
  if(!S.get('em_settings')) S.set('em_settings',{name:'Admin',email:'admin@eventportal.in',org:'EventPro Management'});
}
function getEvents(){return S.get('em_events')||[];}
function getAttendees(){return S.get('em_attendees')||[];}
function getSpeakers(){return S.get('em_speakers')||[];}
function getVenues(){return S.get('em_venues')||[];}
function getSchedule(){return S.get('em_schedule')||[];}
function getNotifications(){return S.get('em_notifications')||[];}
function getActivity(){return S.get('em_activity')||[];}
function getSettings(){return S.get('em_settings')||{};}
function saveEvents(d){S.set('em_events',d);}
function saveAttendees(d){S.set('em_attendees',d);}
function saveSpeakers(d){S.set('em_speakers',d);}
function saveVenues(d){S.set('em_venues',d);}
function saveSchedule(d){S.set('em_schedule',d);}
function saveSettings(d){S.set('em_settings',d);}
function addActivity(t){const a=getActivity();a.unshift({id:'a'+Date.now(),text:t,time:'Just now'});if(a.length>20)a.pop();S.set('em_activity',a);}
function getEventById(id){return getEvents().find(e=>e.id===id);}
function getVenueById(id){return getVenues().find(v=>v.id===id);}
function getSpeakerById(id){return getSpeakers().find(s=>s.id===id);}
function genId(p){return p+Date.now()+Math.random().toString(36).slice(2,5);}
function fmt(n){return '₹'+Number(n).toLocaleString('en-IN');}

// ===== MODAL =====
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}

// ===== TOAST =====
function showToast(msg,type='success'){
  let c=document.getElementById('toastContainer');
  if(!c){c=document.createElement('div');c.id='toastContainer';document.body.appendChild(c);}
  const icons={success:'✅',error:'❌',info:'ℹ️',warning:'⚠️'};
  const t=document.createElement('div');t.className=`toast ${type}`;
  t.innerHTML=`<span>${icons[type]||''}</span><span>${msg}</span>`;
  c.appendChild(t);setTimeout(()=>t.remove(),3000);
}

// ===== SIDEBAR =====
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');}

// ===== NOTIF =====
function openNotif(){document.getElementById('notifPanel').classList.add('open');document.getElementById('overlayBg').classList.add('show');renderNotifications();}
function closeNotif(){document.getElementById('notifPanel')?.classList.remove('open');document.getElementById('overlayBg')?.classList.remove('show');}
function renderNotifications(){
  const list=document.getElementById('notifList');if(!list)return;
  const notifs=getNotifications();
  if(!notifs.length){list.innerHTML='<li style="color:var(--text2);font-size:.82rem;text-align:center;padding:20px">No notifications</li>';return;}
  list.innerHTML=notifs.map(n=>`<li class="notif-item"><div>${n.text}</div><div class="notif-time">${n.time}</div></li>`).join('');
}
function updateNotifBadge(){const b=document.getElementById('notifBadge');if(b)b.textContent=getNotifications().length;}

// ===== BADGE =====
function sBadge(s){return `<span class="badge-s ${s}">${s.charAt(0).toUpperCase()+s.slice(1)}</span>`;}

// ===== POPULATE SELECTS =====
function populateEventSelect(id){
  const sel=document.getElementById(id);if(!sel)return;
  sel.innerHTML='<option value="">Select Event</option>'+getEvents().map(e=>`<option value="${e.id}">${TYPE_EMOJIS[e.type]||'📅'} ${e.name}</option>`).join('');
}
function populateVenueSelect(id){
  const sel=document.getElementById(id);if(!sel)return;
  sel.innerHTML='<option value="">Select Venue</option>'+getVenues().map(v=>`<option value="${v.id}">${v.emoji} ${v.name}, ${v.city}</option>`).join('');
}
function populateSpeakerSelect(id){
  const sel=document.getElementById(id);if(!sel)return;
  sel.innerHTML='<option value="">No Speaker / Break</option>'+getSpeakers().map(s=>`<option value="${s.id}">${s.name} — ${s.title}</option>`).join('');
}

// ===== INIT =====
initData();
const _s=getSettings();
['sidebarName','sidebarAvatar'].forEach(id=>{
  const el=document.getElementById(id);if(!el)return;
  if(id==='sidebarName')el.textContent=_s.name||'Admin';
  if(id==='sidebarAvatar')el.textContent=(_s.name||'A').charAt(0).toUpperCase();
});
updateNotifBadge();
document.querySelectorAll('.modal-overlay').forEach(el=>{el.addEventListener('click',(e)=>{if(e.target===el)el.classList.remove('open');});});
