const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const m=$('.menu');m.onclick=()=>m.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{rootMargin:'0px 0px -40px'});$$('.rv').forEach(e=>io.observe(e));
const s=$$('.slide');let n=0;if(s.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const k=(n+1)%s.length;s[k].loading='eager';if(!s[k].complete)return;s[n].classList.remove('on');s[n=k].classList.add('on')},5500);
const lb=$('#lb'),big=lb.querySelector('img');let set=[],i=0;
const show=k=>{i=(k+set.length)%set.length;big.src=set[i].dataset.src;big.alt=set[i].querySelector('img').alt};
$$('[data-lb]').forEach(b=>b.onclick=()=>{set=$$(`[data-lb="${b.dataset.lb}"]`);show(set.indexOf(b));lb.showModal()});
lb.onclick=e=>{const a=e.target.dataset.a;if(a=='x'||e.target==lb)lb.close();if(a=='p')show(i-1);if(a=='n')show(i+1)};
lb.onkeydown=e=>{if(e.key=='ArrowLeft')show(i-1);if(e.key=='ArrowRight')show(i+1)};
const f=$('#book');if(f){const a=f.elements.in,b=f.elements.out,iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
a.min=iso(new Date);const next=()=>{const d=new Date(a.value||Date.now());d.setDate(d.getDate()+1);b.min=iso(d);if(b.value&&b.value<b.min)b.value=''};next();a.onchange=next;
f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
const t=`Hello Hotel Double N, I would like to enquire about a reservation.\n\nName: ${v.name}\nRoom: ${v.room}\nCheck-in: ${v.in}\nCheck-out: ${v.out}\nGuests: ${v.guests}${v.msg?'\nMessage: '+v.msg:''}\n\nPlease confirm availability and the rate. Thank you.`;
location.href='https://wa.me/254706117669?text='+encodeURIComponent(t)}}
