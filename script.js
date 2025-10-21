// Basic dynamic behavior and localStorage persistence
const friendsKey = 'friends_list_v1';
const submissionsKey = 'contact_submissions_v1';

const sampleFriends = [
  {name:'Rahul Sharma', email:'rahul@example.com', phone:'9876543210', city:'Delhi'},
  {name:'Priya Mehta', email:'priya@example.com', phone:'9123456789', city:'Mumbai'},
  {name:'Arjun Nair', email:'arjun@example.com', phone:'9988776655', city:'Bangalore'}
];

document.getElementById('year').textContent = new Date().getFullYear();

function getFriends(){
  try{
    return JSON.parse(localStorage.getItem(friendsKey)) || [];
  } catch(e) { return []; }
}

function setFriends(arr){
  localStorage.setItem(friendsKey, JSON.stringify(arr));
}

function renderFriends(){
  const tbody = document.querySelector('#friends-table tbody');
  tbody.innerHTML = '';
  const arr = getFriends();
  if(arr.length === 0){
    tbody.innerHTML = '<tr><td colspan="4" style="opacity:0.7">No friends yet. Click "Add Sample Friends"</td></tr>';
    return;
  }
  arr.forEach(f=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${escapeHtml(f.name)}</td><td>${escapeHtml(f.email)}</td><td>${escapeHtml(f.phone || '')}</td><td>${escapeHtml(f.city || '')}</td>`;
    tbody.appendChild(tr);
  });
}

function escapeHtml(s){
  if(!s) return '';
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#39;");
}

// add sample
document.getElementById('add-sample').addEventListener('click', ()=>{
  setFriends(sampleFriends);
  renderFriends();
});

// contact form handling
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const phone = this.phone.value.trim();
  const message = this.message.value.trim();

  // Save submission (intentional: stored in localStorage for later vuln testing)
  const subs = JSON.parse(localStorage.getItem(submissionsKey) || '[]');
  subs.push({name, email, phone, message, ts: new Date().toISOString()});
  localStorage.setItem(submissionsKey, JSON.stringify(subs));

  // UX
  document.getElementById('formResult').textContent = `Thanks ${name}. Message saved locally.`;
  this.reset();
});

// initialize
renderFriends();
