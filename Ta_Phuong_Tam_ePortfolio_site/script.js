(function(){
  var d=document, body=d.body, views=[].slice.call(d.querySelectorAll('.view'));
  function toast(msg){var t=d.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},1800)}
  /* routing */
  function route(force){
    var h=typeof force==='string'?force:decodeURIComponent(location.hash.slice(1));
    var v=views.filter(function(x){return x.id===h})[0];
    views.forEach(function(x){x.classList.toggle('active',x===v)});
    body.classList.toggle('case-open',!!v);
    if(v){window.scrollTo(0,0);var hd=v.querySelector('h1');hd.setAttribute('tabindex','-1');hd.focus({preventScroll:true});d.title=hd.textContent+' | Ta Phuong Tam';}
    else{d.title='Ta Phuong Tam (Taylor) | Supply Chain Analytics & Planning';
      if(h){var t=d.getElementById(h);if(t){requestAnimationFrame(function(){t.scrollIntoView()})}}}
  }
  window.addEventListener('hashchange',function(){route()});window.addEventListener('popstate',function(){route()});route();
  function setHash(h){try{history.pushState(null,'',h?'#'+h:location.pathname+location.search)}catch(err){}}
  var nl=d.getElementById('navlist');
  /* active nav */
  var links={};[].forEach.call(nl.querySelectorAll('a'),function(a){links[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){for(var k in links)links[k].removeAttribute('aria-current');var id=e.target.id==='capabilities'?'work':e.target.id;if(links[id])links[id].setAttribute('aria-current','true')}})},{rootMargin:'-45% 0px -50% 0px'});
    ['about','work','education','experience','leadership','capabilities','contact'].forEach(function(id){var el=d.getElementById(id);if(el)io.observe(el)})}
  /* return to where the reader was */
  var gb=d.getElementById('goback'),retY=null;
  function showGB(){gb.hidden=!(retY!==null&&(body.classList.contains('case-open')||Math.abs(window.scrollY-retY)>500))}
  d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;
    var h=decodeURIComponent(a.getAttribute('href').slice(1));e.preventDefault();
    if(a.classList.contains('back')&&retY!==null){goBack();return}
    if(h===''||h==='top'){setHash('');route('');window.scrollTo({top:0,behavior:'instant'});return}
    if(!body.classList.contains('case-open')&&!a.closest('.nav')&&!a.classList.contains('skip')){retY=window.scrollY}
    setHash(h);route(h);setTimeout(showGB,120);
  });
  function goBack(){var y=retY;if(body.classList.contains('case-open')){setHash('');route('')}
    requestAnimationFrame(function(){window.scrollTo({top:y,behavior:'instant'})});retY=null;gb.hidden=true}
  gb.addEventListener('click',goBack);
  window.addEventListener('scroll',function(){if(retY!==null)showGB()},{passive:true});
  window.addEventListener('hashchange',function(){setTimeout(showGB,50)});
  /* back to top */
  var tt=d.getElementById('totop');window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>900)},{passive:true});
  tt.addEventListener('click',function(){if(body.classList.contains('case-open')){window.scrollTo(0,0)}else{location.hash='';history.replaceState(null,'',location.pathname);window.scrollTo(0,0);d.getElementById('name').setAttribute('tabindex','-1');d.getElementById('name').focus({preventScroll:true})}});
  /* copy */
  function copyText(txt,btn){
    function ok(){if(btn){var o=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=o},1600)}toast('Copied: '+txt)}
    function fallback(){var ta=d.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';d.body.appendChild(ta);ta.select();var s=false;try{s=d.execCommand('copy')}catch(e){}d.body.removeChild(ta);s?ok():toast('Copy not available. Select the text instead.')}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
  }
  [].forEach.call(d.querySelectorAll('.copy'),function(b){b.addEventListener('click',function(){copyText(b.dataset.copy,b)})});
  [].forEach.call(d.querySelectorAll('.copylink'),function(b){b.addEventListener('click',function(){copyText(location.href,b)})});
  /* dialogs */
  var lastFocus=null;
  function openDlg(dl){lastFocus=d.activeElement;if(dl.showModal){dl.showModal()}else{dl.setAttribute('open','')}}
  function closeDlg(dl){if(dl.close)dl.close();else dl.removeAttribute('open')}
  [].forEach.call(d.querySelectorAll('dialog'),function(dl){
    dl.addEventListener('close',function(){if(lastFocus)lastFocus.focus();if(dl.id==='viewer'){dl.classList.remove('zoomed')}});
    dl.addEventListener('click',function(e){if(e.target===dl)closeDlg(dl)});
    [].forEach.call(dl.querySelectorAll('[data-close]'),function(b){b.addEventListener('click',function(){closeDlg(dl)})});
  });
  var viewer=d.getElementById('viewer'),vimg=d.getElementById('viewer-img'),vcap=d.getElementById('viewer-cap'),zb=d.getElementById('zbtn');
  [].forEach.call(d.querySelectorAll('button.zoom'),function(b){b.addEventListener('click',function(){
    var fig=b.closest('figure'),img=b.querySelector('img'),cap=fig.querySelector('figcaption');
    vimg.src=b.dataset.full;vimg.alt=img.alt;vcap.innerHTML=cap?cap.innerHTML:'';
    d.getElementById('viewer-h').textContent=cap&&cap.querySelector('b')?cap.querySelector('b').textContent.replace(/\.$/,''):'Artefact';
    zb.setAttribute('aria-pressed','false');zb.textContent='Zoom in';openDlg(viewer);
  })});
  zb.addEventListener('click',function(){var z=viewer.classList.toggle('zoomed');zb.setAttribute('aria-pressed',z);zb.textContent=z?'Fit to screen':'Zoom in'});
  var cvd=d.getElementById('cvdlg'),cvf=d.getElementById('cvframe');
  [].forEach.call(d.querySelectorAll('[data-cv]'),function(a){a.addEventListener('click',function(e){
    if(window.matchMedia('(max-width:700px)').matches)return; /* phones: open the PDF directly */
    e.preventDefault();if(cvf.getAttribute('src')==='about:blank')cvf.src='assets/cv/Ta_Phuong_Tam_CV.pdf';openDlg(cvd)})});
  /* hero video */
  var v=d.getElementById('bgv'),vb=d.getElementById('vbtn'),rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(v){
    if(rm){vb.hidden=false;vb.textContent='Play background'}
    else{var p=v.play();if(p&&p.then){p.then(function(){vb.hidden=false},function(){vb.hidden=false;vb.textContent='Play background'})}else vb.hidden=false}
    v.addEventListener('error',function(){vb.hidden=true},true);
    vb.addEventListener('click',function(){if(v.paused){v.play().then(function(){vb.textContent='Pause background'},function(){toast('Video could not play')})}else{v.pause();vb.textContent='Play background'}});
  }
  /* music */
  var a=d.getElementById('music'),mbtn=d.getElementById('mbtn'),vol=d.getElementById('mvol'),ms=d.getElementById('mstate'),fade,target=.25;
  function setUI(on){mbtn.setAttribute('aria-pressed',on);mbtn.setAttribute('aria-label',on?'Pause background music':'Play background music');mbtn.textContent=on?'❚❚':'▶';ms.textContent=on?'Ambient piano · on':'Ambient piano · off'}
  vol.addEventListener('input',function(){target=vol.value/100;if(!a.paused){clearInterval(fade);a.volume=target}});
  mbtn.addEventListener('click',function(){
    clearInterval(fade);
    if(a.paused){a.volume=0;var p=a.play();
      (p&&p.then?p:Promise.resolve()).then(function(){setUI(true);fade=setInterval(function(){a.volume=Math.min(target,a.volume+.02);if(a.volume>=target)clearInterval(fade)},60)},function(){setUI(false);ms.textContent='Music could not play';ms.classList.add('err')});
    }else{setUI(false);fade=setInterval(function(){a.volume=Math.max(0,a.volume-.03);if(a.volume<=0.001){clearInterval(fade);a.pause()}},50)}
  });
  a.addEventListener('pause',function(){if(!a.volume||a.volume<=0.001)setUI(false)});
  a.addEventListener('error',function(){setUI(false);ms.textContent='Music unavailable'});
  /* skill explorer tabs */
  var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
  function sel(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight')n=tabs[(i+1)%tabs.length];if(k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(k==='Home')n=tabs[0];if(k==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();sel(n,true)}})});
  /* Voltara model */
  var s=d.getElementById('sur'),o=d.getElementById('sur-out');
  if(s){
    var svg=d.getElementById('chart'),NS='http://www.w3.org/2000/svg',X0=60,X1=620,Y0=20,Y1=180,smin=960,smax=1440,mmin=-20,mmax=40;
    function m(x){return 11.88+0.103875*(x-1200)}
    function px(x){return X0+(x-smin)/(smax-smin)*(X1-X0)} function py(v){return Y1-(v-mmin)/(mmax-mmin)*(Y1-Y0)}
    function el(n,at,txt){var e=d.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);if(txt)e.textContent=txt;svg.appendChild(e);return e}
    [-20,0,20,40].forEach(function(t){el('line',{x1:X0,x2:X1,y1:py(t),y2:py(t),stroke:t===0?'#514750':'#F6E8ED','stroke-width':t===0?1.5:1});el('text',{x:X0-8,y:py(t)+4,'text-anchor':'end','font-size':12,fill:'#514750','font-family':'Inter,sans-serif'},(t>0?'+':'')+t+'m')});
    [960,1085.63,1200,1440].forEach(function(t){el('text',{x:px(t),y:205,'text-anchor':'middle','font-size':12,fill:'#514750','font-family':'Inter,sans-serif'},t===1085.63?'1,085.63':'$'+t.toLocaleString('en-US'))});
    el('line',{x1:px(smin),y1:py(m(smin)),x2:px(smax),y2:py(m(smax)),stroke:'#895167','stroke-width':2.5});
    el('line',{x1:px(1085.63),x2:px(1085.63),y1:Y0,y2:Y1,stroke:'#895167','stroke-dasharray':'4 4','stroke-width':1.2});
    el('text',{x:px(1085.63)+6,y:Y0+12,'font-size':12,fill:'#7A4259','font-family':'Inter,sans-serif'},'break-even');
    el('text',{x:X1,y:py(-14),'text-anchor':'end','font-size':12,fill:'#514750','font-family':'Inter,sans-serif'},'Above 0: hybrid cheaper. Below 0: in-house cheaper');
    var dot=el('circle',{r:7,fill:'#fff',stroke:'#7A4259','stroke-width':3});
    function upd(){var x=+s.value,v=m(x);dot.setAttribute('cx',px(x));dot.setAttribute('cy',py(v));
      d.getElementById('r-s').textContent='US$'+x.toLocaleString('en-US');
      d.getElementById('r-pick').textContent=Math.abs(v)<0.3?'About equal':(v>0?'Hybrid (B)':'In-house (A)');
      o.textContent=Math.abs(v)<0.3?'At about this price the two options cost the same':(v>0?'Hybrid is cheaper by US$'+v.toFixed(2)+'m':'In-house is cheaper by US$'+Math.abs(v).toFixed(2)+'m');}
    s.addEventListener('input',upd);d.getElementById('sur-reset').addEventListener('click',function(){s.value=1200;upd();s.focus()});upd();
  }
})();
