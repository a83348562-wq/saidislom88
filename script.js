'use strict';
const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('oq.'+k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem('oq.'+k,JSON.stringify(v))}catch{toast(t('Brauzer xotirasi yopiq','Память браузера недоступна','Browser storage is blocked'))}};
let L=load('lang',0), cart=load('cart',[]), users=load('users',[]), me=load('me',null), orders=load('orders',[]), favs=load('favs',[]), reviews=load('reviews',[]);
let filter='all', query='', sort='', gal=0, timer;
const t=(uz,ru,en)=>[uz,ru,en][L];
const M=CONFIG.menu.map(([id,name,prices,time,heat,rate,type,desc,top,isNew])=>({id,name,prices,time,heat,rate,type,desc,top,isNew}));
const find=id=>M.find(p=>p.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>n.toLocaleString('ru-RU')+' '+t('so‘m','сум','UZS');
const mins=p=>p.time.join('–')+' '+t('daqiqa','мин','min');
const heat=n=>n?'🌶'.repeat(n):t('Achchiq emas','Не острые','Not spicy');
const b=(a,label,cls='')=>`<button class="${cls}" data-a="${a}">${label}</button>`;
const input=(name,label,type='text',val='',req=true)=>`<label>${label}<input name="${name}" type="${type}" value="${esc(val)}" ${req?'required':''}></label>`;
const select=(name,label,opts)=>`<label>${label}<select name="${name}">${opts.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`;
const isOpen=()=>{const h=new Date().getHours();return h>=CONFIG.open&&h<CONFIG.close};
const imgOf=id=>getComputedStyle($(`[data-id="${id}"] .pic`)).backgroundImage.replace(/"/g,"'");
function toast(m){const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(timer);timer=setTimeout(()=>e.className='',2800)}
function modal(html){$('#mb').innerHTML=html;$('#modal').hidden=false;document.body.style.overflow='hidden'}
function close(){$('#modal').hidden=true;document.body.style.overflow=''}

function render(){
  document.documentElement.lang=['uz','ru','en'][L];
  const nav=[['home',t('Bosh sahifa','Главная','Home')],['menu',t('Menyu','Меню','Menu')],['about',t('Biz haqimizda','О нас','About')],['promo',t('Aksiyalar','Акции','Deals')],['gallery',t('Galereya','Галерея','Gallery')],['place',t('Manzil','Адрес','Location')],['contact',t('Aloqa','Контакты','Contact')]];
  const links=nav.map(([i,n])=>`<a href="#${i}">${n}</a>`).join('');
  $('header').innerHTML=`<a class="logo" href="#home">OLTIN QANOT</a><nav>${links}</nav><div class="tools">${b('search','🔍')}${b('cart','🛒 <b id="count"></b>')}${b('profile','👤')}${b('lang',['UZ','RU','EN'][L])}${b('theme','🌓')}${b('burger','☰','burger')}</div>`;
  const phones=CONFIG.phones.map((p,i)=>b('call:'+i,'📞 '+esc(p))).join('');
  const socials=b('link:telegram','Telegram')+b('link:instagram','Instagram')+b('map','🗺 '+t('Xarita','Карта','Map'));
  const hours=`${t('Dushanba – Yakshanba','Понедельник – Воскресенье','Monday – Sunday')}: ${CONFIG.open}:00–${CONFIG.close}:00`;
  $('main').innerHTML=`
<section id="home" class="hero"><div><h1>OLTIN QANOT</h1><p class="lead">${t('Har bir luqmada haqiqiy maza!','Настоящий вкус в каждом кусочке!','Real flavour in every bite!')}</p><p>${t('Eng sara ziravorlar, maxsus marinad va mahorat bilan tayyorlangan tovuq qanotlari.','Куриные крылья с отборными специями и фирменным маринадом.','Chicken wings with choice spices and our house marinade.')}</p><a class="btn" href="#menu">${t('Menyuni ko‘rish','Смотреть меню','View menu')}</a>${b('order',t('Hoziroq buyurtma berish','Заказать сейчас','Order now'),'ghost')}<p class="state">${isOpen()?'🟢 '+t('Hozir ochiq','Сейчас открыто','Open now'):'🔴 '+t('Restoran hozir yopiq','Ресторан сейчас закрыт','We are closed now')}</p></div></section>
<section id="menu"><h2>${t('Qanotlar menyusi','Меню крыльев','Wing menu')}</h2>
<input id="q" type="search" value="${esc(query)}" placeholder="${t('Taom nomini qidiring','Поиск по названию','Search by name')}">
<div class="chips">${[['all',t('Barcha qanotlar','Все крылья','All wings')],['classic',t('Klassik','Классические','Classic')],['spicy',t('Achchiq','Острые','Spicy')],['sweet',t('Shirin sousli','В сладком соусе','Sweet sauce')],['special',t('Maxsus','Фирменные','Special')],['top',t('Eng ko‘p sotilgan','Хиты','Best sellers')],['fav',t('Sevimlilar','Избранное','Favourites')]].map(([k,n])=>b('filter:'+k,n,filter===k?'on':'')).join('')}
${b('sort:asc',t('Arzonidan qimmatiga','Сначала дешёвые','Price: low to high'),sort==='asc'?'on':'')}${b('sort:desc',t('Qimmatidan arzoniga','Сначала дорогие','Price: high to low'),sort==='desc'?'on':'')}</div>
<div class="grid menu-grid">${M.map(p=>`<article class="card" data-id="${p.id}"><button class="pic" data-a="open:${p.id}" aria-label="${p.name[L]}">${p.top?'<em>TOP</em>':p.isNew?'<em>NEW</em>':''}</button><div class="body"><h3>${p.name[L]} Wings</h3><p>${p.desc[L]}</p><p>⭐ ${p.rate} · ⏱ ${mins(p)} · ${heat(p.heat)}</p><select aria-label="${t('Porsiya','Порция','Portion')}">${Object.entries(p.prices).map(([n,v])=>`<option value="${n}">${n} ${t('dona','шт','pcs')} — ${money(v)}</option>`).join('')}</select><div class="row">${b('add:'+p.id,t('Savatga qo‘shish','В корзину','Add to cart'))}${b('open:'+p.id,t('Batafsil','Подробнее','Details'),'ghost')}${b('fav:'+p.id,favs.includes(p.id)?'♥':'♡','ghost')}</div></div></article>`).join('')}</div><p id="none" hidden>${t('Hech narsa topilmadi. Boshqa nom yoki filterni tanlang.','Ничего не найдено. Измените запрос.','Nothing found. Try another name or filter.')}</p></section>
<section id="about"><h2>${t('Biz haqimizda','О нас','About us')}</h2><p>${t('OLTIN QANOT — tovuq qanotlarini sevuvchilar uchun yaratilgan maxsus ta’m maskani. Biz har bir qanotni saralangan ziravorlar, maxsus marinad va mehr bilan tayyorlaymiz. Bizning maqsadimiz — har bir mijozga unutilmas ta’m ulashish.','OLTIN QANOT — место для любителей куриных крыльев. Мы готовим каждое крылышко с отборными специями, фирменным маринадом и душой.','OLTIN QANOT is a home for wing lovers. We make every wing with choice spices, our house marinade and care.')}</p><ul class="chips">${t(['Yangi mahsulotlar','Maxsus marinad','Buyurtmaga tayyorlash','Sifat nazorati','Tezkor xizmat','Mijozlar mamnunligi'],['Свежие продукты','Фирменный маринад','Готовим под заказ','Контроль качества','Быстрый сервис','Довольные гости'],['Fresh produce','House marinade','Cooked to order','Quality control','Fast service','Happy guests']).map(x=>`<li>✓ ${x}</li>`).join('')}</ul></section>
<section id="promo"><h2>${t('Aksiyalar','Акции','Deals')}</h2><div class="grid promo-grid">${[[t('10 donadan','От 10 крыльев','10+ wings'),5],[t('20 donadan oilaviy taklif','Семейное от 20','Family deal, 20+'),10],[t('Birinchi buyurtma','Первый заказ','First order'),10],[t('Hafta oxiri','Выходные','Weekend'),7]].map(([n,d])=>`<article class="card"><div class="pic"></div><div class="body"><h3>${n}: −${d}%</h3><p>${t('Amal qiladi','Действует до','Valid until')}: ${CONFIG.promoUntil}. ${t('Chegirmalar qo‘shilmaydi, eng kattasi qo‘llanadi.','Скидки не суммируются.','Discounts do not stack.')}</p>${b('order',t('Buyurtma berish','Заказать','Order'))}</div></article>`).join('')}</div></section>
<section id="gallery"><h2>${t('Galereya','Галерея','Gallery')}</h2><div class="gallery">${[0,1,2,3,4].map(i=>`<button data-a="photo:${i}" aria-label="${t('Rasm','Фото','Photo')} ${i+1}"></button>`).join('')}</div></section>
<section id="reviews"><h2>${t('Mijozlar fikri','Отзывы','Reviews')} <small>(demo)</small></h2>${reviews.map(r=>`<blockquote><b>👤 ${esc(r.name)}</b> ${'★'.repeat(r.stars)} <small>${r.date}</small><p>${esc(r.text)}</p></blockquote>`).join('')||`<p>${t('Hali fikr yo‘q. Birinchi bo‘ling!','Отзывов пока нет.','No reviews yet. Be the first!')}</p>`}<form id="review">${input('name',t('Ism','Имя','Name'))}${select('stars',t('Baho','Оценка','Rating'),[5,4,3,2,1].map(n=>[n,'★'.repeat(n)]))}${input('text',t('Izoh','Отзыв','Comment'))}<button>${t('Yuborish','Отправить','Send')}</button></form></section>
<section id="place"><h2>${t('Manzil va ish vaqti','Адрес и часы','Location and hours')}</h2><p><b>OLTIN QANOT</b><br>${b('map','📍 '+esc(CONFIG.address),'ghost')}<br>${hours}</p></section>
<section id="contact"><h2>${t('Aloqa','Контакты','Contact')}</h2><div class="chips">${phones}${socials}</div><p>${hours}<br>${esc(CONFIG.address)}</p></section>`;
  $('footer').innerHTML=`<b class="logo">OLTIN QANOT</b><p>Mazali qanotlar — unutilmas ta’m!</p><p>${links}</p><div class="chips">${phones}${socials}</div><p>${esc(CONFIG.address)} · ${hours}</p><p>© 2026 OLTIN QANOT · <a href="https://commons.wikimedia.org/wiki/Category:Buffalo_wings" target="_blank" rel="noopener">${t('Rasmlar','Фото','Photos')}: Wikimedia Commons</a></p>`;
  apply();badge();
}
function apply(){ // kartalar DOMda joyidan siljimaydi, shuning uchun nth-child rasmlari saqlanadi
  let n=0;
  M.forEach(p=>{const c=$(`[data-id="${p.id}"]`),price=Math.min(...Object.values(p.prices));
    const ok=(filter==='all'||(filter==='top'?p.top:filter==='fav'?favs.includes(p.id):filter==='spicy'?p.heat>1:p.type===filter))&&p.name[L].toLowerCase().includes(query.toLowerCase());
    c.hidden=!ok;n+=ok;c.style.order=sort==='asc'?price:sort==='desc'?-price:0});
  $('#none').hidden=n>0;
}
const badge=()=>$('#count').textContent=cart.reduce((s,i)=>s+i.qty,0);
function addCart(id,n,level='',sauce=0,qty=1){
  const key=[id,n,level,sauce].join('|'),old=cart.find(i=>i.key===key);
  old?old.qty+=qty:cart.push({key,id,n:+n,level,sauce:+sauce,qty});
  store('cart',cart);badge();toast(t('Savatga qo‘shildi','Добавлено в корзину','Added to cart'));
}
const levels=()=>[t('Achchiq emas','Не острые','Mild'),t('O‘rtacha','Средняя','Medium'),t('Juda achchiq','Очень острые','Extra hot')];
const unit=i=>find(i.id).prices[i.n]+(i.sauce?5000:0);
function totals(delivery){
  const sum=cart.reduce((s,i)=>s+unit(i)*i.qty,0),wings=cart.reduce((s,i)=>s+i.n*i.qty,0),day=new Date().getDay();
  const pct=Math.max(0,wings>=10?5:0,wings>=20||sum>=200000?10:0,orders.length?0:10,day%6?0:7);
  const off=Math.round(sum*pct/100),fee=delivery&&sum<CONFIG.freeFrom?CONFIG.delivery:0;
  // parallel pishirish: eng uzoq taom + har qo‘shimcha 30 donaga 5 daqiqa
  const cook=Math.max(0,...cart.map(i=>find(i.id).time[1]))+Math.max(0,Math.ceil(wings/30)-1)*5;
  return {sum,pct,off,fee,total:sum-off+fee,cook};
}
const summary=d=>{const s=totals(d);return `<p>${t('Taomlar','Блюда','Food')}: ${money(s.sum)}<br>${t('Chegirma','Скидка','Discount')} ${s.pct}%: −${money(s.off)}<br>${t('Yetkazish','Доставка','Delivery')}: ${money(s.fee)}<br><b>${t('Jami','Итого','Total')}: ${money(s.total)}</b><br>⏱ ${t('Pishirish','Готовка','Cooking')} ~${s.cook} ${t('daqiqa','мин','min')}${d?`, ${t('yetkazish','доставка','delivery')} ~${CONFIG.deliveryMin} ${t('daqiqa','мин','min')}`:''}</p>`};
const lines=()=>cart.map(i=>`${find(i.id).name[L]} · ${i.n} ${t('dona','шт','pcs')} × ${i.qty}${i.level!==''?' · '+levels()[i.level]:''}${i.sauce?' · +sous':''}`);
function showCart(){
  if(!cart.length) return modal(`<h2>${t('Savat bo‘sh','Корзина пуста','Your cart is empty')}</h2><a class="btn" href="#menu" data-a="close">${t('Menyuni ko‘rish','Смотреть меню','View menu')}</a>`);
  modal(`<h2>${t('Savat','Корзина','Cart')}</h2>${lines().map((x,k)=>`<div class="item"><i style="background-image:${imgOf(cart[k].id)}"></i><span>${x}<br><b>${money(unit(cart[k])*cart[k].qty)}</b></span><span>${b('qty:'+k+':-1','−')}${b('qty:'+k+':1','+')}${b('del:'+k,'🗑')}</span></div>`).join('')}${summary(false)}${b('checkout',t('Buyurtma berish','Оформить','Checkout'))}${b('clear',t('Savatni tozalash','Очистить','Clear cart'),'ghost')}`);
}
function checkout(){
  const u=users.find(u=>u.phone===me)||{};
  modal(`<h2>${t('Buyurtma','Оформление','Checkout')}</h2><p class="warn">${t('Demo rejim: buyurtma restoranga yuborilmaydi, faqat shu qurilmada saqlanadi.','Демо: заказ не отправляется в ресторан.','Demo mode: the order is not sent to the restaurant.')}</p><form id="order">${input('first',t('Ism','Имя','First name'),'text',u.first||'')}${input('last',t('Familiya','Фамилия','Last name'),'text',u.last||'')}${input('phone',t('Telefon','Телефон','Phone'),'tel',u.phone||'')}${select('kind',t('Buyurtma turi','Тип заказа','Order type'),[['delivery',t('Yetkazib berish','Доставка','Delivery')],['pickup',t('Olib ketish','Самовывоз','Pickup')]])}${input('addr',t('Manzil','Адрес','Address'))}${input('mark',t('Mo‘ljal','Ориентир','Landmark'),'text','',false)}${input('note',t('Izoh','Комментарий','Note'),'text','',false)}${select('pay',t('To‘lov','Оплата','Payment'),[['cash',t('Naqd pul','Наличные','Cash')],['card',t('Karta (qabul qilganda; onlayn to‘lov ulanmagan)','Карта при получении','Card on receipt (no online payment)')],['later',t('Yetkazilganda to‘lash','При доставке','Pay on delivery')]])}<ul>${lines().map(x=>`<li>${x}</li>`).join('')}</ul><div id="sum">${summary(true)}</div><button>${t('Tasdiqlash','Подтвердить','Confirm')}</button></form>`);
}
function track(){
  const names=t(['Qabul qilindi','Tayyorlanmoqda','Pishirilmoqda','Qadoqlanmoqda','Tayyor','Kuryer yo‘lda','Yetkazib berildi'],['Принят','Готовится','Жарится','Упаковка','Готов','Курьер в пути','Доставлен'],['Received','Preparing','Cooking','Packing','Ready','On the way','Delivered']);
  return orders.map(o=>{const steps=o.kind==='pickup'?names.slice(0,5):names,s=Math.min(steps.length-1,Math.floor((Date.now()-o.id)/15000));
    return `<div class="order"><b>№${String(o.id).slice(-6)}</b> · ${money(o.total)}<progress max="${steps.length-1}" value="${s}"></progress><p>${steps[s]} (demo)</p></div>`}).join('')||`<p>${t('Buyurtmalar hali yo‘q','Заказов пока нет','No orders yet')}</p>`;
}
function profile(mode='login'){
  const u=users.find(u=>u.phone===me), history=`<h3>${t('Buyurtmalar tarixi','История заказов','Order history')}</h3><div id="track">${track()}</div>`;
  if(u) return modal(`<h2>${t('Kabinet','Кабинет','Account')}</h2><form id="edit">${input('first',t('Ism','Имя','First name'),'text',u.first)}${input('last',t('Familiya','Фамилия','Last name'),'text',u.last)}<p>${esc(u.phone)}</p><button>${t('Saqlash','Сохранить','Save')}</button></form>${b('logout',t('Chiqish','Выйти','Log out'),'ghost')}${history}`);
  const reg=mode==='register';
  modal(`<div class="chips">${b('auth:login',t('Kirish','Вход','Log in'),reg?'ghost':'')}${b('auth:register',t('Ro‘yxatdan o‘tish','Регистрация','Register'),reg?'':'ghost')}</div><form id="${mode}">${reg?input('first',t('Ism','Имя','First name'))+input('last',t('Familiya','Фамилия','Last name')):''}${input('phone',t('Telefon','Телефон','Phone'),'tel')}${input('pass',t('Parol (kamida 6 belgi)','Пароль (от 6 знаков)','Password (6+ characters)'),'password')}${reg?input('pass2',t('Parolni takrorlang','Повторите пароль','Repeat password'),'password'):''}${b('eye','👁 '+t('Parolni ko‘rsatish','Показать пароль','Show password'),'ghost').replace('<button','<button type="button"')}<p class="warn" id="err" role="alert"></p><button>${reg?t('Ro‘yxatdan o‘tish','Создать','Register'):t('Kirish','Войти','Log in')}</button></form>${history}`);
}
async function hash(s){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function photo(i){gal=(i+5)%5;modal(`<div class="big" style="background-image:${getComputedStyle($('.gallery').children[gal]).backgroundImage.replace(/"/g,"'")}"></div><div class="row">${b('photo:'+(gal-1),'‹')}<span>${gal+1}/5</span>${b('photo:'+(gal+1),'›')}</div>`)}

document.addEventListener('click',e=>{
  if(e.target.id==='modal') return close();
  if(e.target.closest('header nav a')) $('header').classList.remove('open');
  const el=e.target.closest('[data-a]');if(!el)return;
  const [a,x,y]=el.dataset.a.split(':');
  if(a==='close') close();
  else if(a==='up') scrollTo({top:0,behavior:'smooth'});
  else if(a==='burger') $('header').classList.toggle('open');
  else if(a==='search'){$('#menu').scrollIntoView({behavior:'smooth'});$('#q').focus({preventScroll:true})}
  else if(a==='theme'){document.body.classList.toggle('dark');store('dark',document.body.classList.contains('dark'))}
  else if(a==='lang'){L=(L+1)%3;store('lang',L);render()}
  else if(a==='filter'||a==='sort'){a==='filter'?filter=x:sort=sort===x?'':x;render()}
  else if(a==='fav'){favs=favs.includes(x)?favs.filter(f=>f!==x):[...favs,x];store('favs',favs);render()}
  else if(a==='add') addCart(x,el.closest('.card').querySelector('select').value);
  else if(a==='open'){const p=find(x);modal(`<div class="big" style="background-image:${imgOf(x)}"></div><h2>${p.name[L]} Wings</h2><p>${p.desc[L]}. ${t('Tarkibi: tovuq qanoti, marinad, ziravorlar, o‘simlik yog‘i. Allergiya bo‘lsa, restorandan so‘rang.','Состав: крылья, маринад, специи, масло. Об аллергенах уточняйте.','Contains chicken wings, marinade, spices, oil. Ask us about allergens.')}</p><p>⭐ ${p.rate} · ⏱ ${mins(p)}</p><form id="detail" data-id="${x}">${select('n',t('Porsiya','Порция','Portion'),Object.entries(p.prices).map(([n,v])=>[n,n+' — '+money(v)]))}${select('level',t('Achchiqlik','Острота','Spice level'),levels().map((v,i)=>[i,v]))}${select('sauce',t('Qo‘shimcha sous','Доп. соус','Extra sauce'),[[0,t('Kerak emas','Без соуса','None')],[1,'+5 000']])}${input('qty',t('Soni','Количество','Quantity'),'number',1)}<button>${t('Savatga qo‘shish','В корзину','Add to cart')}</button></form>`);$('[name=qty]').min=1;$('[name=qty]').max=20}
  else if(a==='cart') showCart();
  else if(a==='order') cart.length?checkout():($('#menu').scrollIntoView({behavior:'smooth'}),toast(t('Avval qanot tanlang','Сначала выберите крылья','Choose your wings first')));
  else if(a==='qty'){cart[x].qty=Math.max(1,cart[x].qty+ +y);store('cart',cart);badge();showCart()}
  else if(a==='del'){cart.splice(x,1);store('cart',cart);badge();showCart()}
  else if(a==='clear'){cart=[];store('cart',cart);badge();showCart()}
  else if(a==='checkout'){totals().sum<CONFIG.minOrder?toast(t('Minimal buyurtma: ','Минимальный заказ: ','Minimum order: ')+money(CONFIG.minOrder)):checkout()}
  else if(a==='profile') profile();
  else if(a==='auth') profile(x);
  else if(a==='eye') document.querySelectorAll('[name^=pass]').forEach(i=>i.type=i.type==='password'?'text':'password');
  else if(a==='logout'){me=null;store('me',me);profile()}
  else if(a==='photo') photo(+x);
  else if(a==='call'){const n=CONFIG.phones[x].replace(/[^\d+]/g,'');n.length>6?location.href='tel:'+n:toast(t('Raqam hali kiritilmagan (config.js)','Номер ещё не указан','Number not set yet'))}
  else if(a==='link'){CONFIG[x]?window.open(CONFIG[x],'_blank','noopener'):toast(t('Havola hali kiritilmagan (config.js)','Ссылка ещё не указана','Link not set yet'))}
  else if(a==='map'){CONFIG.address.startsWith('[')?toast(t('Manzil hali kiritilmagan (config.js)','Адрес ещё не указан','Address not set yet')):window.open('https://www.openstreetmap.org/search?query='+encodeURIComponent(CONFIG.address),'_blank','noopener')}
});
document.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
  const fail=m=>{$('#err')?$('#err').textContent=m:toast(m)};
  const phone=(d.phone||'').replace(/[^\d+]/g,'');
  if('phone' in d&&!/^\+?\d{9,13}$/.test(phone)) return fail(t('Telefon raqamni to‘g‘ri kiriting','Неверный номер','Enter a valid phone number'));
  if(f.id==='detail'){addCart(f.dataset.id,d.n,d.level,d.sauce,Math.min(20,Math.max(1,Math.floor(d.qty)||1)));close()}
  else if(f.id==='review'){reviews.unshift({name:d.name,text:d.text,stars:+d.stars,date:new Date().toLocaleDateString('ru-RU')});store('reviews',reviews);render();toast(t('Rahmat!','Спасибо!','Thank you!'))}
  else if(f.id==='register'){
    if(d.pass.length<6) return fail(t('Parol kamida 6 belgi bo‘lsin','Пароль слишком короткий','Password is too short'));
    if(d.pass!==d.pass2) return fail(t('Parollar mos emas','Пароли не совпадают','Passwords do not match'));
    if(users.some(u=>u.phone===phone)) return fail(t('Bu raqam ro‘yxatda bor','Номер уже зарегистрирован','Number already registered'));
    users.push({phone,first:d.first,last:d.last,hash:await hash(phone+d.pass)});me=phone;store('users',users);store('me',me);profile();toast(t('Ro‘yxatdan o‘tdingiz','Регистрация успешна','Registered'))}
  else if(f.id==='login'){const h=await hash(phone+d.pass);if(!users.some(u=>u.phone===phone&&u.hash===h)) return fail(t('Raqam yoki parol noto‘g‘ri','Неверный номер или пароль','Wrong number or password'));me=phone;store('me',me);profile()}
  else if(f.id==='edit'){Object.assign(users.find(u=>u.phone===me),{first:d.first,last:d.last});store('users',users);toast(t('Saqlandi','Сохранено','Saved'))}
  else if(f.id==='order'){
    if(!cart.length) return;
    if(!isOpen()) return toast(t('Restoran hozir yopiq. Ish vaqtida buyurtma bering.','Ресторан закрыт.','We are closed. Please order during opening hours.'));
    const o={id:Date.now(),kind:d.kind,total:totals(d.kind==='delivery').total,items:cart};
    orders.unshift(o);store('orders',orders);cart=[];store('cart',cart);badge();
    modal(`<div class="done">✓</div><h2>${t('Buyurtma qabul qilindi (demo)','Заказ принят (демо)','Order placed (demo)')}</h2><div id="track">${track()}</div>`)}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){query=e.target.value;apply()}});
document.addEventListener('change',e=>{if(e.target.name==='kind'){const d=e.target.value==='delivery',a=$('[name=addr]');a.required=d;a.parentNode.hidden=!d;$('#sum').innerHTML=summary(d)}});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('scroll',()=>$('#up').hidden=scrollY<500);
setInterval(()=>{if($('#track'))$('#track').innerHTML=track()},3000);
cart=cart.filter(i=>find(i.id)?.prices[i.n]);
if(load('dark',false))document.body.classList.add('dark');
render();
