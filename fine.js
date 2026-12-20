/* 슬라이더 미세 조정: 양옆에 − / + 단추를 붙인다. 드래그는 그대로 된다.
   쓰는 법: <script src="fine.js" data-for="#n,#p"></script>
   단추를 누르면 눈금 한 칸(step), 꾹 누르면 계속 움직인다. */
(()=>{
const sel=document.currentScript.dataset.for;
document.head.insertAdjacentHTML('beforeend',`<style>
.fine{display:flex;align-items:center;gap:8px;min-width:0;width:100%}
.fine>input[type=range]{flex:1 1 0;min-width:0;width:auto!important;margin:0}
.fine>button.fb{flex:none;width:46px;min-width:46px;height:44px;min-height:44px;padding:0;margin:0;display:grid;place-items:center;border-radius:12px;border:1.5px solid currentColor;background:transparent;color:inherit;font:700 24px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:none;opacity:.85}
.fine>button.fb:active{background:color-mix(in srgb,currentColor 18%,transparent)}
.fine>button.fb:disabled{opacity:.3;cursor:default}
.ctl:has(>.fine){grid-template-columns:minmax(0,1fr) auto!important;gap:2px 10px!important}.ctl>.fine{grid-column:1/-1;grid-row:2}
</style>`);
function add(r){
 if(r.dataset.fineOn)return;r.dataset.fineOn=1;
 const box=document.createElement('span'),name=r.getAttribute('aria-label')||'값',mk=(t,d)=>{const b=document.createElement('button');b.type='button';b.className='fb';b.textContent=t;b.setAttribute('aria-label',`${name} ${d<0?'조금 줄이기':'조금 늘리기'}`);
  const go=()=>{if(r.disabled)return false;const v=r.value;d<0?r.stepDown():r.stepUp();if(r.value===v)return false;r.dataset.fine=1;r.dispatchEvent(new Event('input',{bubbles:true}));delete r.dataset.fine;return true},done=()=>r.dispatchEvent(new Event('change',{bubbles:true}));
  let t1=0,held=false;const stop=()=>{setTimeout(()=>held=false,60);if(!t1)return;clearTimeout(t1);t1=0;done()};
  b.addEventListener('pointerdown',e=>{if(e.button)return;held=true;try{b.setPointerCapture(e.pointerId)}catch(_){}let w=420;go();const rep=()=>{if(!b.isConnected||!go())return stop();w=Math.max(45,w*.82);t1=setTimeout(rep,Math.min(w,160))};t1=setTimeout(rep,w)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(k=>b.addEventListener(k,stop));
  b.addEventListener('click',e=>{e.preventDefault();if(held){held=false;return}go();done()});/* 키보드로 누를 때 */
  b.addEventListener('contextmenu',e=>e.preventDefault());return b};
 box.className='fine';r.replaceWith(box);box.append(mk('−',-1),r,mk('+',1))}
const scan=()=>document.querySelectorAll(sel).forEach(add);scan();
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})
})();
