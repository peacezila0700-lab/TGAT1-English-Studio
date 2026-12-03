/* v51 · "แต่งประโยคเอง" on every new-word card in the Learning Hub (generation effect).
   Evidence: using a new word in your own sentence added ~15% to vocabulary gains in the
   Yanagisawa & Webb meta-analysis (writing a short composition: ~23%); looking words up added nothing.
   Optional and never blocks "ต่อไป". Sentences are saved on this device (tgat1_mysentences_v1)
   and listed under the box so learners can compare them with the example sentence. */
(function(){'use strict';
var W=window,D=document,KEY='tgat1_mysentences_v1';if(W.TGAT1Generate)return;
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return {}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function forms(w){w=w.toLowerCase().trim();var b=w.replace(/e$/,''),out=[w,w+'s',w+'es',w+'ed',w+'d',w+'ing',b+'ing',w+'er',w+'ly'];
  if(/y$/.test(w))out.push(w.slice(0,-1)+'ies',w.slice(0,-1)+'ied');if(/[^aeiou][aeiou][bdgmnprt]$/.test(w))out.push(w+w.slice(-1)+'ed',w+w.slice(-1)+'ing');return out}
function uses(s,w){var t=' '+s.toLowerCase().replace(/[^a-z' -]/g,' ').replace(/\s+/g,' ')+' ';
  if(w.indexOf(' ')>=0)return t.indexOf(' '+w.toLowerCase()+' ')>=0;return forms(w).some(function(f){return t.indexOf(' '+f+' ')>=0})}
function check(s,w){var tips=[],n=s.trim().split(/\s+/).filter(Boolean).length;
  if(!uses(s,w))tips.push('ยังไม่มีคำว่า “'+w+'” ในประโยค');
  if(n<5)tips.push('ลองให้ยาวขึ้นอีกนิด (อย่างน้อย 5 คำ) จะได้เห็นว่าคำนี้ใช้คู่กับคำไหน');
  if(/[ก-๙]/.test(s))tips.push('เขียนเป็นภาษาอังกฤษทั้งประโยค');
  return tips}
function box(word){
  var list=(load()[word.toLowerCase()]||[]);
  return '<section class="gen" data-gen-word="'+esc(word)+'"><h2 class="gen-h">ลองแต่งประโยคของตัวเอง <span>ไม่บังคับ · ช่วยให้จำได้นานขึ้น</span></h2>'+
    '<p class="gen-p">ใช้คำนี้กับเรื่องในชีวิตตัวเอง เช่น โรงเรียน ครอบครัว หรือสิ่งที่ชอบ</p>'+
    '<div class="gen-row"><label class="gen-sr" for="genIn">ประโยคของฉัน</label><input id="genIn" class="gen-in" type="text" lang="en" autocomplete="off" autocapitalize="sentences" spellcheck="true" maxlength="160" placeholder="My ... '+esc(word)+' ..."><button type="button" class="st-btn small gen-save">บันทึก</button></div>'+
    '<p class="gen-fb" role="status" aria-live="polite"></p>'+
    (list.length?'<ul class="gen-list">'+list.slice(-3).map(function(x){return '<li lang="en">'+esc(x)+'</li>'}).join('')+'</ul>':'')+'</section>';
}
function decorate(){
  var h=D.querySelector('#app h1.lh-word');if(!h)return;
  var card=h.parentElement;if(!card||card.querySelector('.gen'))return;
  var word=(h.childNodes[0]&&h.childNodes[0].nodeValue||h.textContent).trim();if(!word||word.length>40)return;
  var anchor=card.querySelector('.lh-example:last-of-type')||h.nextElementSibling;
  var tmp=D.createElement('div');tmp.innerHTML=box(word);var el=tmp.firstChild;
  var actions=card.querySelector('.lh-actions');if(actions)card.insertBefore(el,actions);else card.appendChild(el);
}
D.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.gen-save');if(!b)return;var s=b.closest('.gen'),w=s.getAttribute('data-gen-word'),inp=s.querySelector('.gen-in'),fb=s.querySelector('.gen-fb');
  var v=(inp.value||'').trim();if(!v){fb.textContent='พิมพ์ประโยคก่อน แล้วกดบันทึก';return}
  var tips=check(v,w);fb.className='gen-fb'+(tips.length?' is-tip':' is-ok');
  if(tips.length){fb.textContent=tips.join(' · ');return}
  var o=load(),k=w.toLowerCase();o[k]=(o[k]||[]).concat([v]).slice(-10);save(o);
  fb.textContent='บันทึกแล้ว ลองเทียบกับประโยคตัวอย่างด้านบนว่าคำนี้อยู่ตำแหน่งเดียวกันไหม';inp.value='';
  var ul=s.querySelector('.gen-list');if(!ul){ul=D.createElement('ul');ul.className='gen-list';s.appendChild(ul)}
  var li=D.createElement('li');li.lang='en';li.textContent=v;ul.appendChild(li);
});
D.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('gen-in')){e.preventDefault();var b=e.target.parentElement.querySelector('.gen-save');if(b)b.click()}});
var pend=false;function run(){if(pend)return;pend=true;(W.requestAnimationFrame||setTimeout)(function(){pend=false;try{decorate()}catch(e){}})}
function boot(){var app=D.getElementById('app');run();if(app&&W.MutationObserver)new MutationObserver(run).observe(app,{childList:true,subtree:true})}
W.TGAT1Generate=Object.freeze({all:load,check:check});
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
