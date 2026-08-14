document.getElementById('year').textContent = new Date().getFullYear();

/* ---- role switcher ---- */
const roles = ["Graphic Design","Video Editing","SEO & Rankings","Brand Creatives","YouTube Edits"];
let ri = 0;
const roleEl = document.getElementById('roleSwitch');
setInterval(()=>{
  ri = (ri+1) % roles.length;
  roleEl.style.opacity = 0;
  setTimeout(()=>{ roleEl.textContent = roles[ri]; roleEl.style.opacity = 1; }, 250);
}, 2200);
roleEl.style.transition = 'opacity .25s ease';

/* ---- scroll timeline scrubber ---- */
const fill = document.getElementById('scrubFill');
window.addEventListener('scroll', ()=>{
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  fill.style.width = pct + '%';
});

/* ---- faq accordion ---- */
document.querySelectorAll('.faq-item').forEach(item=>{
  item.querySelector('.faq-q').addEventListener('click', ()=>{
    document.querySelectorAll('.faq-item').forEach(i=>{ if(i!==item) i.classList.remove('open'); });
    item.classList.toggle('open');
  });
});

/* ---- enquiry form ---- */
document.getElementById('enquiryForm').addEventListener('submit', function(e){
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.style.display = 'block';
  status.textContent = "Sent! I'll get back to you soon. You can also message me on WhatsApp.";
  this.reset();
  // NOTE for Kshma: automatic email + auto-reply needs a form backend.
  // Free & easy option: sign up at https://formspree.io, get a form endpoint,
  // then replace this comment's fetch with:
  // fetch('https://formspree.io/f/YOUR_FORM_ID', {method:'POST', headers:{Accept:'application/json'}, body:new FormData(this)})
  // Formspree can send YOU the enquiry email and auto-reply to the sender.
});

/* ---- chatbot ---- */
const chatToggle = document.getElementById('chatToggle');
const chatPanel = document.getElementById('chatPanel');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');

chatToggle.addEventListener('click', ()=> chatPanel.classList.toggle('open'));
document.getElementById('chatSend').addEventListener('click', sendChat);
chatInput.addEventListener('keydown', e=>{ if(e.key==='Enter') sendChat(); });
document.querySelectorAll('.chip').forEach(c=>{
  c.addEventListener('click', ()=>{ addMsg(c.textContent, 'user'); respond(c.dataset.q); });
});

function addMsg(text, who){
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  chatBody.appendChild(d);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendChat(){
  const val = chatInput.value.trim();
  if(!val) return;
  addMsg(val, 'user');
  chatInput.value = '';
  respond(val.toLowerCase());
}

function respond(raw){
  const q = raw.toLowerCase();
  let reply = "Good question! The best way to get an answer is to message Kshma directly on WhatsApp (+91 95826 96125) or email (kshma053@gmail.com) — she'll reply personally.";
  if(q.includes('service') || q.includes('what do you offer') || q.includes('what all')){
    reply = "I offer 3 services: Graphic Design (logos, social creatives, posters), Video Editing (reels, YouTube, ads) and SEO (on-page + local SEO). Which one would you like to know more about?";
  } else if(q.includes('price') || q.includes('cost') || q.includes('charge') || q.includes('pricing') || q.includes('rate')){
    reply = "Pricing depends on the scope of the project. Fill in your requirement on the enquiry form or message on WhatsApp, and Kshma will send you a custom quote.";
  } else if(q.includes('contact') || q.includes('number') || q.includes('email') || q.includes('phone')){
    reply = "You can reach Kshma here — Phone/WhatsApp: +91 95826 96125, Email: kshma053@gmail.com";
  } else if(q.includes('location') || q.includes('where') || q.includes('delhi') || q.includes('city')){
    reply = "Kshma is based in Delhi and works with clients across Delhi NCR as well as remotely, anywhere in India.";
  } else if(q.includes('time') || q.includes('turnaround') || q.includes('deliver')){
    reply = "Design and video edits are usually delivered within 24–48 hours, depending on scope. SEO is an ongoing monthly service.";
  } else if(q.includes('video')){
    reply = "Video editing covers Reels, YouTube long-form videos, ads and event edits — with clean cuts, motion graphics and sound design.";
  } else if(q.includes('seo')){
    reply = "SEO services include on-page optimization, keyword research, and Google Business Profile / local SEO, especially for Delhi-based businesses.";
  } else if(q.includes('design') || q.includes('logo')){
    reply = "Graphic design covers logo design, brand kits, social media creatives, posters and packaging design.";
  } else if(q.includes('hi') || q.includes('hello') || q.includes('hey')){
    reply = "Hi! 👋 Tell me — design, video editing or SEO, which one do you need help with?";
  }
  setTimeout(()=> addMsg(reply, 'bot'), 400);
}
