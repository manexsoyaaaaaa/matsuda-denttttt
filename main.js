
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const btn = document.querySelector('#menuBtn');
  const nav = document.querySelector('.nav');
  btn?.addEventListener('click', ()=> nav.classList.toggle('open'));

  // Gallery modal
  const modal = document.querySelector('#modal');
  const modalImg = document.querySelector('#modal img');
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.addEventListener('click', ()=>{ modalImg.src = img.currentSrc || img.src; modal.classList.add('open'); });
  });
  modal?.addEventListener('click', ()=> modal.classList.remove('open'));

  // Booking form validation + local save
  const form = document.querySelector('#booking');
  form?.addEventListener('submit', (e)=>{
    let ok = true;
    form.querySelectorAll('[required]').forEach(el=>{ if(!el.value.trim()){ ok=false; el.style.borderColor='#ef4444'; } });
    if(!ok){ e.preventDefault(); alert('未入力の必須項目があります。'); }
    else { localStorage.setItem('lastBookingName', form.name.value); }
  });
  const last = localStorage.getItem('lastBookingName'); if(last && form){ form.name.value = last; }

  // Smooth anchors (offset for sticky header)
  document.querySelectorAll('a[href^=\"#\"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el){ e.preventDefault(); window.scrollTo({top: el.getBoundingClientRect().top + window.pageYOffset - 70, behavior:'smooth'}); }
    });
  });

  // Simple analytics hooks (console events; replace with GA/Umami later)
  document.querySelectorAll('.track').forEach(el => {
    el.addEventListener('click', ()=> console.log('event:', el.dataset.event || 'click', {id: el.id || el.textContent.trim()}));
  });
});
