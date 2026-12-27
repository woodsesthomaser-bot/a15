(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var V='aeiouy',KEEP=['ch','sh','th','ph','wh','ck','ng','gh','qu','wr','kn'];
function isV(c,i,w){if('aeiou'.indexOf(c)>=0)return true;if(c==='y'&&i>0)return true;return false;}
function split(word){var w=word.toLowerCase().replace(/[^a-z]/g,'');if(!w)return [];var suf=[],m;while((m=w.match(/(ment|ness|less|ful|ly)$/))&&w.length-m[1].length>=3&&!(m[1]==='ly'&&/[fp]ly$/.test(w))){suf.unshift(m[1]);w=w.slice(0,-m[1].length);}var r=split2(w);return r.concat(suf);}
function split2(w){if(w.length<=3)return [w];var edS=/[^aeioutd]ed$/.test(w);
 var tail='';var tm=w.match(/[^aeiou]les?$/);if(tm&&w.length>4){tail=tm[0];w=w.slice(0,-tail.length);}
 var silentE=false;if(/[^aeiouy][e]$/.test(w)&&!/le$/.test(w)&&w.length>3){silentE=true;}var skip=edS?w.length-2:-1;
 var groups=[],cur='',i=0;var nuclei=[];for(i=0;i<w.length;i++){if(isV(w[i],i,w)&&!(silentE&&i===w.length-1)&&i!==skip){var s=i;while(i+1<w.length&&isV(w[i+1],i+1,w)&&!(silentE&&i+1===w.length-1)&&!(w[i]==='i'&&w[i+1]==='a')&&!(w[i]==='e'&&w[i+1]==='o'))i++;nuclei.push([s,i]);}}
 if(nuclei.length<=1){return tail?[w,tail]:[w];}
 var cuts=[];for(var n=0;n<nuclei.length-1;n++){var a=nuclei[n][1]+1,b=nuclei[n+1][0],cons=w.slice(a,b);var cut;
  if(cons.length===0)cut=a;else if(cons.length===1)cut=a;else{var pair=cons.slice(0,2);if(cons.length===2&&KEEP.indexOf(cons)>=0)cut=(cons==='ck'||cons==='ng'||cons==='gh')?b:a;else if(cons.length===2)cut=a+1;else{var last2=cons.slice(-2);cut=(KEEP.indexOf(last2)>=0||/^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|sc|sk|sl|sm|sn|sp|st|sw|tr|tw)$/.test(last2))?b-2:b-1;}}
  cuts.push(cut);}
 var out=[],p=0;cuts.forEach(function(c){if(c>p){out.push(w.slice(p,c));p=c;}});out.push(w.slice(p));if(tail){var last=out[out.length-1];if(last.length===0)out.pop();out.push(tail);}return out.filter(function(x){return x;});}
function sp(){var raw=$('sp-w').value.trim().split(/\s+/)[0]||'',s=split(raw);$('sp-o').innerHTML=s.map(function(x,i){return '<i style="animation-delay:'+(i*90)+'ms">'+x+'</i>';}).join('<span aria-hidden="true">&middot;</span>');$('sp-n').textContent=s.length;
 $('sp-x').textContent=s.length?(s.length===1?'One beat: a single syllable word.':'Say it slowly and clap once for each tile: '+s.join(' - ')+'.')+' Splits follow common phonics rules, so a dictionary may differ on some words.':'Type a word to see its syllables.';}
function clap(){var t=[].slice.call(document.querySelectorAll('#sp-o i'));var A;try{A=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}t.forEach(function(x,i){setTimeout(function(){x.classList.remove('cl');void x.offsetWidth;x.classList.add('cl');if(A){var len=A.sampleRate*.06,buf=A.createBuffer(1,len,A.sampleRate),d=buf.getChannelData(0);for(var k=0;k<len;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/len,3);var src=A.createBufferSource(),g=A.createGain();g.gain.value=.4;src.buffer=buf;src.connect(g);g.connect(A.destination);src.start();}},i*420);});}
if($('sp-w')){$('sp-w').addEventListener('input',sp);$('sp-c').addEventListener('click',clap);[].slice.call(document.querySelectorAll('#sp-t button')).forEach(function(b){b.addEventListener('click',function(){$('sp-w').value=b.dataset.v;sp();clap();});});sp();}
function rd(){var t=$('rd-t').value,ws=t.match(/[A-Za-z']+/g)||[],se=Math.max(1,(t.match(/[.!?]+(\s|$)/g)||[]).length),sy=ws.reduce(function(a,w){return a+Math.max(1,split(w).length);},0),n=ws.length;
 if(!n){$('rd-s').textContent='0';$('rd-l').textContent='Paste some text';$('rd-x').innerHTML='';return;}
 var fre=206.835-1.015*(n/se)-84.6*(sy/n),fk=0.39*(n/se)+11.8*(sy/n)-15.59;fre=Math.max(0,Math.min(100,fre));$('rd-s').textContent=Math.round(fre);$('rd-arc').setAttribute('stroke-dashoffset',314-314*fre/100);$('rd-arc').setAttribute('stroke',fre>=70?'#2A9D8F':fre>=50?'#EDB230':'#E04F3C');
 $('rd-l').textContent=fre>=90?'Very easy':fre>=80?'Easy':fre>=70?'Fairly easy':fre>=60?'Plain English':fre>=50?'Fairly difficult':fre>=30?'Difficult':'Very difficult';
 $('rd-x').innerHTML=[['Words',n],['Sentences',se],['Syllables',sy],['Words per sentence',(n/se).toFixed(1)],['Approximate grade',Math.max(1,Math.round(fk))],['Silent reading',Math.max(1,Math.round(n/238*60))+' seconds'],['Reading aloud',Math.max(1,Math.round(n/150*60))+' seconds']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
if($('rd-t')){$('rd-t').addEventListener('input',rd);rd();}
})();
