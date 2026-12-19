import { pages } from './data.js'
import { annual, rites, conflicts } from './indexes.js'
import { langs, codes, L, setLanguage, dict, tr, arr, num, lunar, mn, weekday, tn, sn, annualNames } from './words.js'
import { gloss } from './gloss.js'
import { additions, extraName, festName, festTerms, festKey, features, isEvent, agenda, monthSpot, gridTitle, eventText, stamp, festivalBooks, jumpDay, flipMonth } from './festivals.js'

export { $, days, keys, summary, go, period, date, icon, tr, num, wd, lm, ti, note, months, mn, periods, selected, caption }

const $=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0'),iso=d=>d.toISOString().slice(0,10),day=86400000
const paths={
Calendar:'M3 5h18v16H3z M7 3v5m10-5v5M3 11h18M7 15h1m4 0h1m4 0h1',
Festivals:'M3 14Q12 19 21 14Q19 22 12 22Q5 22 3 14ZM12 13Q6 12 12 2Q18 12 12 13ZM3 6l2 2m16-2-2 2M1 11h3m16 0h3',
Muhurat:'M10 7Q10 14 3 15Q10 16 10 23Q11 16 18 15Q11 14 10 7ZM18 1v8m-4-4h8M4 3v4M2 5h4',
book:'M12 6Q8 3 2 5v15q6-2 10 1q4-3 10-1V5q-6-2-10 1v15',
left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19L19 5',moon:'M19 16A9 9 0 0 1 8 4a9 9 0 1 0 11 12Z',
rise:'M2 17h20M6 17a6 6 0 0 1 12 0M12 7V1m-3 3 3-3 3 3M3 9l2 2m14 0 2-2M6 21h12',
set:'M2 17h20M6 17a6 6 0 0 1 12 0M12 7V1M9 4l3 3 3-3M3 9l2 2m14 0 2-2M6 21h12',
star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z',zoom:'M17 17l5 5M2 10a8 8 0 1 0 16 0a8 8 0 1 0-16 0M6 10h8m-4-4v8'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.75"><path d="'+paths[k]+'"/></svg>'
const sun='<svg viewBox="-51 -51 102 102" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<g transform="rotate('+15*i+')"><path d="M-3.8-29Q-6-39 0-49Q6-39 3.8-29L0-39Z"/><circle cy="-25" r="2"/><path d="M0-16Q-7-9 0-4Q7-9 0-16Z"/></g>').join('')+'<circle r="29"/><circle r="22"/><circle r="19"/><circle r="5" fill="currentColor"/></svg>'
const months='January February March April May June July August September October November December'.split(' '),week='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')
const tithis='- Pratipada Dwitiya Tritiya Chaturthi Panchami Shashthi Saptami Ashtami Navami Dashami Ekadashi Dwadashi Trayodashi Chaturdashi Purnima'.split(' ')
const stars='- Ashwini Bharani Krittika Rohini Mrigashira Ardra Punarvasu Pushya Ashlesha Magha Purva-Phalguni Uttara-Phalguni Hasta Chitra Swati Vishakha Anuradha Jyeshtha Mula Purva-Ashadha Uttara-Ashadha Shravana Dhanishta Shatabhisha Purva-Bhadrapada Uttara-Bhadrapada Revati'.split(' ')
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date()), days={}, labels={},keys=[]
rites.forEach(([name,hi,dates],i)=>dates&&dates.split(' ').forEach(group=>{let [m,list]=group.split(':');list.split(',').forEach(n=>(labels[(m>=11?'2026':'2027')+'-'+pad(m)+'-'+pad(n)]??=[]).push(i))}))
for(let [p,start,month,half,rise,set,rows] of pages)rows.forEach(([t,n,e],j)=>{
 let d=new Date(Date.parse(start)+day*j),id=iso(d),code=id.slice(5).replace('-',''),summary=annual[code]||'',a=labels[id]||[],b=[]
 if(code==='1223')e+=' । भद्रा (समय पृष्ठ १२ पर)'
 let notes=e.split(/\s+।\s+/).filter(x=>{
 let idx=[/^विवाह$/, /गृहप्रवेश/,/मुंडन|मुण्डन/,/उपनयन/,/द्विरागमन/,/गृहारं|गृहारम्/,/देवादि प्रतिष्ठा/].findIndex(r=>r.test(x))
 if(idx>=0)b.push(idx)
 return idx<0&&x
 }).join(' । ')
 let mu=[...new Set([...a,...b])],v=/व्रत|पारणा|एकादशी|उपवास/.test(notes),f=!!summary||/पूजा|जय[ंन]|उत्सव|ोत्सव|दिवस|पर्व|पूर्णिमा|अमाव|संक्रा|स्थापन|नवरात्र|विसर्जन|होली|उत्सव|पंचमी|दीपावली/.test(notes)
 let ti=t===15&&half==='Krishna'?'Amavasya':tithis[t],warning=conflicts[code]||''
 if(mu.some(i=>[0,2,3,4].includes(i)&&a.includes(i)!==b.includes(i)))warning+=' Check ceremony dates. Page 2 and the daily table differ.'
 if(notes.includes('सोमवारी')&&d.getUTCDay()!=1)warning='The table prints Somvari on a '+week[d.getUTCDay()]+'. Please verify this entry.'
 if(code==='1102')warning='The Govardhan entry appears before Diwali in this table. Please verify the date.'
 days[id]={id,p,d,month,half,rise,set,notes,summary,mu,a,b,v,f,ti,t,star:stars[n],warning,e}
 keys.push(id)
})
const periods=[...new Set(keys.map(x=>x.slice(0,7)))],reader=$('reader'),opts=$('options')
const lunarNames=[...new Set(pages.map(x=>x[2]))]
const caption=m=>(L?mn:months)[+m.slice(-2)-1]+' '+num(m.slice(0,4))
const lm=m=>L?lunar[lunarNames.indexOf(m)]:m,pk=h=>arr('pak')[h==='Shukla'?0:1]
const wd=i=>L===2?'रवि सोम मंगल बुध बृहस्पति शुक्र शनि'.split(' ')[i]+'दिन':L===3?'रविः सोमः मङ्गलः बुधः गुरुः शुक्रः शनिः'.split(' ')[i]:(L?weekday:week)[i]
const ti=x=>L?x.ti==='Amavasya'?arr('types')[5]:tn[x.t]:x.ti,star=x=>L?sn[stars.indexOf(x.star)]:x.star.replace('-',' ')
const date=x=>num(x.d.getUTCDate())+' '+caption(x.id.slice(0,7)),summary=x=>x.summary&&L?annualNames[Object.values(annual).indexOf(x.summary)]:x.summary
for(let x of Object.values(days))if(festName(x))x.f=true
const act=i=>arr('acts')[i],pg=i=>tr('page')+' '+num(i)
function note(x){
 return x.notes.split(' । ').map(a=>{
 if(!a)return ''
 if(!L)return a.startsWith('भद्रा (')?'Bhadra · see page 12':gloss[a]||a
 if(L===2)return a
 let b=a.replace(/ ११ व्रत/g,' एकादशी व्रत').replace(/ ४ व्रत/g,' चतुर्थी व्रत').replace(' १३ व्रत',' त्रयोदशी व्रत').replace(' १४ व्रत',' चतुर्दशी व्रत').replace('भदवा','भद्रा').replace('पूब','पूर्व')
 if(L===1)return b.replace('भद्रा (समय पृष्ठ १२ पर)','भद्रा (समयः द्वादशे पृष्ठे)').replace('श्रावणमे साग वर्जित','श्रावणे शाकं वर्जितम्').replace('भादवमे दही वर्जित','भाद्रपदे दधि वर्जितम्').replace('रोहिणीमे','रोहिण्याम्').replace('अनुराधामे','अनुराधायाम्').replace('रेवतीमे','रेवत्याम्').replace('स्वातीमे','स्वात्याम्').replace('चतुर्थीमे','चतुर्थ्याम्').replace('अष्टमीमे','अष्टम्याम्').replace('सप्तमीमे','सप्तम्याम्').replace('षष्ठीमे','षष्ठ्याम्').replace('चतुर्दशीमे','चतुर्दश्याम्').replace('त्रयोदशीमे','त्रयोदश्याम्').replace('माघमे','माघे').replace('फाल्गुनमे','फाल्गुने').replace('पौषमे','पौषे').replace('प्रतिपदामे','प्रतिपदि').replace('पुष्यमे','पुष्ये').replace('हस्तमे','हस्ते').replace('मृगशिरामे','मृगशिरसि').replace('पूर्वभाद्रमे','पूर्वभाद्रपदे').replace('पूर्वफल्गुन्यामे','पूर्वफल्गुन्याम्').replace('व्रत सभक','व्रत सभी के लिए').replace('व्रत गृहस्थक','व्रत गृहस्थों के लिए').replace('व्रत वैष्णवक','व्रत वैष्णवों के लिए').replace('व्रतक','व्रत का').replace(/मे /g,' में ').replace('पारणा','पारण')
 return b.replace('भद्रा (समय पृष्ठ १२ पर)','भद्रा (समयः द्वादशे पृष्ठे)').replace('श्रावणमे साग वर्जित','श्रावणे शाकं वर्जितम्').replace('भादवमे दही वर्जित','भाद्रपदे दधि वर्जितम्').replace('रोहिणीमे','रोहिण्याम्').replace('अनुराधामे','अनुराधायाम्').replace('रेवतीमे','रेवत्याम्').replace('स्वातीमे','स्वात्याम्').replace('चतुर्थीमे','चतुर्थ्याम्').replace('अष्टमीमे','अष्टम्याम्').replace('सप्तमीमे','सप्तम्याम्').replace('षष्ठीमे','षष्ठ्याम्').replace('चतुर्दशीमे','चतुर्दश्याम्').replace('त्रयोदशीमे','त्रयोदश्याम्').replace('माघमे','माघे').replace('फाल्गुनमे','फाल्गुने').replace('पौषमे','पौषे').replace('प्रतिपदामे','प्रतिपदि').replace('पुष्यमे','पुष्ये').replace('हस्तमे','हस्ते').replace('मृगशिरामे','मृगशिरसि').replace('पूर्वभाद्रमे','पूर्वभाद्रपदे').replace('पूर्वफल्गुन्यामे','पूर्वफल्गुन्याम्').replace('व्रत सभक','व्रतम् सर्वेषाम्').replace('व्रत गृहस्थक','गृहस्थानां व्रतम्').replace('व्रत वैष्णवक','वैष्णवानां व्रतम्').replace('व्रतक','व्रतस्य').replace(/व्रत$/,'व्रतम्').replace('पारणा','पारणम्').replace('समाप्ति','समाप्तिः').replace('भद्रारंभ','भद्रारम्भः').replace('भद्रारम्भ','भद्रारम्भः').replace('ःः','ः').replace('स्नान-दान','स्नानं दानं च')
 }).join(L?' । ':' • ')
}
const source=(x,i)=>[x.a.includes(i)?2:0,x.b.includes(i)?x.p:0].filter(Boolean)
const linkedDay=location.hash.slice(1);let selected=keys.includes(linkedDay)?linkedDay:days[today]?today:keys[0],period=()=>selected.slice(0,7),mode=0,activity=0,type=0,when=0,query=''
paths.globe='M2 12a10 10 0 1 1 20 0a10 10 0 1 1-20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2'
paths.down='M6 9l6 6 6-6';paths.check='M4 12l5 5 11-11'
const round=(key,fn,label,off=false)=>'<button class="round" aria-label="'+label+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+icon(key)+'</button>'
function home(){go(days[today]?today:keys[0])}
function go(id,focus=false){if(mode)scrollTo(0,0);selected=id;mode=0;render();if(focus&&innerWidth<=850)document.querySelector('.details').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});else if(!focus)scrollTo(0,0)}
function tab(i){mode=i;when=0;type=i===1?6:0;query='';render();scrollTo(0,0)}
function choose(el,label,items,current,apply){
 const r=el.getBoundingClientRect(),mobile=innerWidth<=650
 opts.innerHTML='<div class="bar"><b>'+label+'</b>'+round('close','opts.close()',tr('close'))+'</div><div class="choices">'+items.map((s,i)=>'<button aria-pressed="'+(i===current)+'" data-i="'+i+'">'+s+(i===current?icon('check'):'')+'</button>').join('')+'</div>'
 opts.style.cssText='';opts.setAttribute('aria-label',label)
 opts.showModal()
 if(!mobile){
 let w=opts.offsetWidth,h=opts.offsetHeight
 opts.style.left=Math.max(10,Math.min(innerWidth-w-12,r.left))+'px'
 opts.style.top=Math.max(10,Math.min(innerHeight-h-10,r.bottom+6))+'px'
 }
 let buttons=[...opts.querySelectorAll('[data-i]')]
 buttons.forEach((btn,i)=>btn.onclick=()=>{opts.close();apply(i)})
 buttons[current].focus({preventScroll:true})
 buttons[current].parentNode.scrollTop=Math.max(0,buttons[current].offsetTop-130)
 opts.onkeydown=e=>{let i=buttons.indexOf(document.activeElement);let j=({ArrowDown:i+1,ArrowUp:i-1,Home:0,End:items.length-1})[e.key];if(j!=null){e.preventDefault();buttons[(j+items.length)%items.length].focus()}}
}
for(let el of [opts,reader])el.onclick=e=>{if(e.target===el&& !el.matches(':hover'))el.close();else if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}}
$('language').onclick=function(){choose(this,tr('lang'),langs,L,i=>{setLanguage(i);render();$('language').focus()})}
function change(i){let m=periods[i];go(m===today.slice(0,7)&&days[today]?today:keys.find(k=>k.startsWith(m)))}
function picker(el){choose(el,tr('month'),periods.map(caption),periods.indexOf(period()),change)}
function pageName(p){
 let z=pages.find(x=>x[0]===(p===16?17:p)),s=arr('special')
 return num(p)+' · '+(z?lm(z[2])+' '+pk(z[3]):({1:s[0],2:s[1],28:s[2]+' I',29:s[2]+' II',30:s[3]})[p])
}
function scan(p){
 let src='scans/i-'+String(p-1).padStart(3,'0')+'.jpg'
 reader.innerHTML=`<div class="bar"><button class="pick" aria-haspopup="dialog" onclick="choose(this,tr('page'),Array.from({length:30},(_,i)=>pageName(i+1)),${p-1},i=>scan(i+1))">${pageName(p)} ${icon('down')}</button><div class="row">${round('left','scan('+(p-1)+')',tr('prev'),p===1)}${round('right','scan('+(p+1)+')',tr('next'),p===30)}${round('zoom',"reader.querySelector('img').classList.toggle('zoom')",tr('zoom'))}${round('close','reader.close()',tr('close'))}</div></div><article><div class="${p===30?'turned':''}"><img alt="${pg(p)}" src="${src}" onclick="this.classList.toggle('zoom')"></div></article><div class="bar">${pg(p)} / ${num(30)} <a class="link" href="${src}" target="_blank">${tr('full')}</a></div>`
 if(!reader.open)reader.showModal()
 reader.scrollTop=0
}
function render(){
 document.documentElement.lang=codes[L]
 document.title=tr('brand')+' | '+tr('title')
 $('brand').innerHTML=sun+tr('brand')
 $('language').innerHTML=icon('globe')+langs[L]+icon('down')
 $('language').setAttribute('aria-haspopup','dialog')
 $('book').innerHTML=icon('book')+'<span>'+tr('book')+'</span>'
 $('book').setAttribute('aria-label',tr('book'))
 document.querySelector('nav').innerHTML=arr('nav').map((x,i)=>`<button class="${mode===i?'on':''}" onclick="tab(${i})">${icon(['Calendar','Festivals','Muhurat'][i])}${x}</button>`).join('')
 let m=period(),j=periods.indexOf(m),sub=[...new Set(keys.filter(k=>k.startsWith(m)).map(k=>lm(days[k].month)))].join(' – ')
 $('hero').innerHTML='<div class="eyebrow">'+tr('title')+'</div><div class="title">'+(mode?'<h1>'+tr(mode===1?'ft':'mt')+'</h1>':round('left','change('+(j-1)+')',tr('prev'),!j)+`<h1><button aria-haspopup="dialog" onclick="picker(this)">${caption(m)}${icon('down')}</button></h1>`+round('right','change('+(j+1)+')',tr('next'),j===periods.length-1))+'</div><div class="subtitle">'+(mode?num('2026 – 2027'):sub)+' &nbsp;•&nbsp; '+tr('year')+'</div>'
 document.querySelector('footer').innerHTML=`<div class="wrap"><details class="guide"><summary>${icon('book')}${tr('help')}${icon('down')}</summary><div>${['t','pak','n','fast','rise'].map((k,i)=>'<p><b>'+tr(k).replace(',',' / ')+'</b><br>'+tr('g'+(i+1))+'</p>').join('')}</div></details><strong>${tr('title')} · ${tr('year')}</strong><br>${date(days[keys[0]])} – ${date(days[keys.at(-1)])} · ${tr('zone')}<br><button onclick="scan(1)">${tr('publisher')}</button></div><img loading="lazy" alt="" src="fish.png">`
 if(mode)return list()
 let first=Date.parse(m+'-01'),offset=new Date(first).getUTCDay(),last=new Date(Date.UTC(+m.slice(0,4),+m.slice(-2),0)).getUTCDate()
 let grid=week.map((s,i)=>'<div class="week">'+(L?'रवि सोम मंगल बुध गुरु शुक्र शनि'.split(' ')[i]:s.slice(0,3))+'</div>').join('')
 for(let i=-offset;i<Math.ceil((last+offset)/7)*7-offset;i++){
 let d=new Date(first+i*day),id=iso(d),x=days[id],outside=!id.startsWith(m)
 grid+=`<button class="${outside||!x?'outside ':''}${id===selected?'chosen':''}" aria-pressed="${id===selected}" aria-label="${x?date(x)+' '+ti(x)+(festName(x)?' '+festName(x):''):id}" ${x?`onclick="go('${id}',true)"`:'disabled'}><span class="num">${num(d.getUTCDate())}</span>${x&&!outside?`${x.t===15?'<i class="moon '+(x.half==='Krishna'?'dark':'')+'"></i>':id===today?'<span class="today">'+tr('today')+'</span>':''}<span class="tiny">${ti(x)}</span>${gridTitle(x)}<span class="markers">${x.f?'<i class="dot"></i>':''}${x.v?'<i class="dot v"></i>':''}${x.mu.length?'<i class="dot m"></i>':''}</span>`:''}</button>`
 }
 let upcoming=keys.filter(k=>k>selected&&(festName(days[k])||days[k].v)),upcomingCard=k=>{let x=days[k];return `<button class="card" onclick="go('${k}',true);if(innerWidth>850)scrollTo(0,0)"><b>${num(x.d.getUTCDate())}<small>${(L?mn:months)[x.d.getUTCMonth()]}</small></b><span>${festName(x)||note(x).split(L?' । ':' • ').filter(y=>/व्रत|fast|एकादशी/.test(y))[0]||note(x)}<small>${wd(x.d.getUTCDay())} · ${ti(x)}</small></span></button>`}
 $('content').innerHTML=`<div class="layout"><div class="card calendarCard"><div class="bar"><div class="key"><span><i class="dot"></i>${tr('festival')}</span><span><i class="dot v"></i>${tr('fast')}</span><span><i class="dot m"></i>${tr('mu')}</span></div><div class="compactActions"><button class="agendaButton" onclick="document.getElementById('agenda').scrollIntoView({block:'start'})">${icon('Calendar')}${tr('monthList')}</button>${days[today]?'<button class="btn" onclick="home()">'+tr('today')+'</button>':'<button class="btn" onclick="picker(this)">'+tr('month')+'</button>'}</div></div>${monthSpot(m)}<div class="grid">${grid}</div></div>${detail(days[selected])}</div>`+agenda(m)+(upcoming.length?`<section class="up"><h2>${tr('up')}</h2><div class="up-preview">${upcoming.slice(0,3).map(upcomingCard).join('')}</div>${upcoming.length>3?`<details class="up-more"><summary>${tr('showAllUpcoming')} (${num(upcoming.length)}) ${icon('down')}</summary><div>${upcoming.slice(3).map(upcomingCard).join('')}</div></details>`:''}</section>`:'')
}
function stepDay(delta){
 const next=keys[keys.indexOf(selected)+delta]
 if(!next)return
 const top=document.querySelector('.details').getBoundingClientRect().top
 selected=next
 render()
 const panel=document.querySelector('.details')
 const y=panel.getBoundingClientRect().top
 if(innerWidth<=850||y<0)scrollBy(0,y-Math.max(8,Math.min(top,innerHeight*.3)))
 const btn=panel.querySelector(delta===1?'.forward':'.back')
 ;(btn.disabled?panel.querySelector('.step:not(:disabled)'):btn).focus({preventScroll:true})
}
function backGrid(){
 const cell=document.querySelector('.grid .chosen')
 cell.focus({preventScroll:true})
 document.querySelector('.layout').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
function clock(value){
 const [hh,mm]=value.split(':')
 return L?num(value):pad(+hh%12||12)+':'+mm+' <small>'+(+hh<12?'AM':'PM')+'</small>'
}
function expectedTime(i){
 const windows=[
  '09:00 AM–12:00 PM','09:00 AM–12:00 PM','09:00 AM–12:00 PM',
  '09:00 AM–12:00 PM','09:00 AM–12:00 PM','10:00 AM–12:00 PM',
  '09:00 AM–12:00 PM','09:00 AM–12:00 PM'
 ]
 return windows[i]||'09:00 AM–12:00 PM'
}
function dayEvents(x){
 if(!x.summary&&!x.notes&&extraName(x))return ""
 const main=summary(x)||(!x.notes?extraName(x):'')
 const printedTimes=x.e.split(' । ').filter(s=>/^(?:भदवारंभ|भदवा समाप्ति|भद्रा समाप्ति)\s+(?:दि|रा|सं)\.\s*[०-९\d]+।[०-९\d]+$/.test(s))
 const items=note(x).split(L?' । ':' • ').filter(s=>s&&!main.split(' • ').some(t=>festKey(t)===festKey(s))&&!(stamp(x)==='0115'&&['Sankranti','संक्रान्ति'].includes(s))&&!(printedTimes.length&&/^(?:भदवारंभ|भदवा समाप्ति|भद्रा समाप्ति|Bhadra begins|Bhadra ends)/.test(s)))
 const heading=x.f||x.v?tr('obs'):tr('dayNotes')
 return `<section class="occasion ${!main&&!items.length?'quiet':''}">
 <div class="lamp">${icon(x.f||x.v?'Festivals':'Calendar')}</div>
 <div><h3>${heading}</h3>
 ${main&&x.summary?`<button class="main-event" onclick="scan(30)">${main} ${icon('book')}</button>`:''}
 ${printedTimes.length?`<div class="printed-times"><strong>${tr('sourceTime')}</strong>${printedTimes.map(s=>`<div><span lang="mai">${s}</span><button class="link" onclick="scan(${x.p})">${pg(x.p)} ${icon('book')}</button></div>`).join('')}</div>`:''}
 ${items.map(s=>s.includes('see printed time')||s.includes('see page 12')?`<button class="main-event" onclick="scan(${x.p})">${s} ${icon('book')}</button>`:'<div class="event">'+s+'</div>').join('')||(!main?'<span>'+tr('none')+'</span>':'')}</div></section>`
}
function detail(x){
 const index=keys.indexOf(x.id)
 return `<aside class="card details" aria-label="${date(x)}">
 <div class="day-top">
 ${sun}${sun}
 <button class="step back" onclick="stepDay(-1)" aria-label="${tr('beforeDay')}" ${index===0?'disabled':''}>${icon('left')}</button>
 <div class="day-title" aria-live="polite" aria-atomic="true"><b>${wd(x.d.getUTCDay())}${x.id===today?' · '+tr('today'):''}</b><h2>${date(x)}</h2><div>${lm(x.month)} · ${pk(x.half)}</div></div>
 <button class="step forward" onclick="stepDay(1)" aria-label="${tr('afterDay')}" ${index===keys.length-1?'disabled':''}>${icon('right')}</button>
 </div>
 <div class="day-body">
 ${dayEvents(x)}${features(x)}
 ${x.warning&&!['0115','0110'].includes(stamp(x))?'<div class="warning">'+(L?tr('check'):x.warning)+'</div>':''}
 <div class="facts">
 ${[['moon','t',ti(x),'g1'],['star','n',star(x),'g3']].map(([ic,key,val,g])=>`<details><summary>${icon(ic)}<span>${tr(key)}</span><strong>${val}</strong>${icon('down')}</summary><p>${tr(g)}</p></details>`).join('')}
 </div>
 <div class="sun-band">${['rise','set'].map(k=>`<div>${icon(k)}<span>${tr(k)}</span><b>${clock(x[k])}</b></div>`).join('')}</div>
 <details class="meaning"><summary>${tr('ref')} ${icon('down')}</summary><p>${tr('g5')}</p></details>
 <section class="ceremonies"><h3>${icon('Muhurat')}${tr('mt')}</h3>
 ${x.mu.length?'<div class="rites">'+x.mu.map(i=>`<button class="chip" onclick="activity=${i};tab(2)">${act(i)}</button>`).join('')+'</div>':'<p>'+tr('nomu')+'</p>'}
 ${x.mu.length?`<div class="timing-note">${x.mu.map(i=>`<div><b>${act(i)}</b><br>${tr('expectedTimeLabel')} ${expectedTime(i).replace('AM',tr('am')).replace('PM',tr('pm'))}</div>`).join('')}</div>`:''}
 <button class="find-days" aria-haspopup="dialog" onclick="choose(this,tr('activity'),arr('acts'),activity,i=>{activity=i;tab(2)})">${icon('Calendar')}${tr('find')}${icon('down')}</button>
 </section>
 <div class="evidence"><details><summary>${icon('book')}${tr('source')}${icon('down')}</summary>
 ${x.e?'<p lang="mai">'+x.e+'</p>':''}
 ${x.mu.map(i=>'<div class="cite">'+act(i)+' '+source(x,i).map(n=>`<button class="link" onclick="scan(${n})">${pg(n)}</button>`).join(' · ')+'</div>').join('')}
 ${x.summary?`<button class="link" onclick="scan(30)">${summary(x)} · ${pg(30)}</button>`:''}
 </details><button class="link open-scan" aria-label="${tr('view')} ${num(x.p)}" onclick="scan(${x.p})">${pg(x.p)} ${icon('book')}</button></div>
 <button class="return" onclick="backGrid()">${icon('Calendar')}${tr('backGrid')}</button>
 </div></aside>`
}
function filterMenu(el,k){
let [items,i]=k==='kind'?[[...arr('types'),tr('allFest')],type]:k==='activity'?[arr('acts'),activity]:[[tr('all'),...periods.map(caption)],when]
choose(el,tr(k),items,i,n=>{if(k==='kind')type=n;else if(k==='activity')activity=n;else when=n;list();$(k).focus({preventScroll:true})})
}
const filterBtn=(k,s,ic)=>`<button class="pick" aria-haspopup="dialog" id="${k}" onclick="filterMenu(this,'${k}')">${icon(ic)}<span><small>${tr(k)}</small>${s}</span>${icon('down')}</button>`
function list(){
$('content').innerHTML=`<section class="card list"><div class="bar controls">${mode===1?`<label>${icon('zoom')}<input type="search" id="q" aria-label="${tr('search')}" placeholder="${tr('search')}" oninput="query=this.value;results()"></label>`+filterBtn('kind',[...arr('types'),tr('allFest')][type],'Festivals'):filterBtn('activity',act(activity),'Muhurat')}${filterBtn('month',when?caption(periods[when-1]):tr('all'),'Calendar')}</div><div class="info">${mode===1?'<button class="link" onclick="scan(30)">'+tr('special').split(',')[3]+' · '+pg(30)+'</button>':tr('note')+' <button class="link" onclick="scan(2)">'+pg(2)+'</button>'}</div><div class="stats"><b id="count" aria-live="polite"></b><button class="link" onclick="activity=0;type=when=0;query='';list()">${tr('reset')}</button></div><div id="out"></div></section>`
if(mode===1)$('q').value=query
results()
}
function results(){
let q=query.trim().toLowerCase(),html='',count=0
for(let id of keys){
if(when&&!id.startsWith(periods[when-1]))continue
let x=days[id],e=x.notes,s=x.summary
if(mode===2&&!x.mu.includes(activity))continue
if(mode===1){
let ek=/एकादशी|११ व्रत/.test(e),pu=/पूर्णिमा/.test(e)||x.ti==='Purnima',am=/अमाव/.test(e)||x.ti==='Amavasya'
let terms=[s,e,x.ti,ti(x),summary(x),note(x),annualNames[Object.values(annual).indexOf(s)],...e.split(' । ').map(a=>gloss[a]),ek?'ekadashi एकादशी':'',pu?'purnima पूर्णिमा':'',am?'amavasya अमावस्या':'',x.v?'vrat':'',s.includes('Diwali')?'deepawali dipawali':'']
terms.push(...festTerms(x))
if(![s||e||extraName(x),s,x.v,ek,pu,am,isEvent(x)||q&&(s||e)][type]||!terms.some(t=>festKey(t||'').includes(festKey(q))))continue
}
count++
let single=[0,2,3,4].includes(activity)&&source(x,activity).length===1
let hint=mode===1?(x.warning&&!['0115','0110'].includes(stamp(x))?tr('verify')+' · ':'')+[s?30:0,e||(!s&&!extraName(x))?x.p:0].filter(Boolean).map(pg).concat([...new Set(additions(x).map(r=>festivalBooks[r.key][0]))]).join(' · '):source(x,activity).map(pg).join(' · ')+' · '+star(x)+(single?' · '+tr('single'):'')+' · '+tr('expectedTimeLabel')+' '+expectedTime(activity).replace('AM',tr('am')).replace('PM',tr('pm'))
let name=mode===1?eventText(x)||ti(x):act(activity)+' · '+pk(x.half)+' · '+ti(x)
html+=`<button class="result" onclick="go('${id}',true)"><b>${date(x)}<small>${wd(x.d.getUTCDay())}</small></b><span>${name}<small>${hint}</small></span>${icon('right')}</button>`
}
$('count').textContent=tr('results')+' · '+num(count)
$('out').innerHTML=html||'<div class="empty">'+tr(mode===2&&activity===rites.length-1?'buy':'empty')+'</div>'
}
Object.assign(globalThis, { $, opts, reader, tr, arr, num, choose, pageName, scan, tab, change, picker, home, go, stepDay, backGrid, filterMenu, results, list, jumpDay, flipMonth })
Object.defineProperties(globalThis, {
 activity: { configurable: true, get: () => activity, set: value => { activity = value } },
 type: { configurable: true, get: () => type, set: value => { type = value } },
 when: { configurable: true, get: () => when, set: value => { when = value } },
 query: { configurable: true, get: () => query, set: value => { query = value } }
})
render()
function followDay(){
 const id=location.hash.slice(1)
 if(keys.includes(id))jumpDay(id)
}
window.addEventListener('hashchange',followDay)
if(keys.includes(linkedDay))followDay()
