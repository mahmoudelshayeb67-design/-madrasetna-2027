const buttons = [...document.querySelectorAll('.models button')];
const panel = document.querySelector('article');
const done = panel.querySelector('input');
const prefix = 'madrasetna-2027:completion:';
const key = b => prefix + b.dataset.model;
function select(b) {
  for(const item of buttons) item.setAttribute('aria-pressed', String(item === b));
  panel.dataset.model = b.dataset.model;
  panel.querySelector('h2').textContent = b.textContent;
  panel.querySelectorAll('a').forEach((a,i)=>a.href = b.dataset['url'+i]);
  done.checked = b.classList.contains('finished');
}
function refresh() {
  let count = 0;
  for(const b of buttons) {
    let complete = false;
    try { complete = localStorage.getItem(key(b)) === 'yes'; } catch {}
    b.classList.toggle('finished',complete);
    b.setAttribute('aria-label', b.textContent + (complete ? '، مكتمل' : ''));
    if(complete) count++;
  }
  document.querySelector('.progress-label').textContent = 'الإنجاز: '+count+' من 6';
  document.querySelector('.progress-fill').style.width = count/6*100+'%';
  document.querySelector('.progress-track').setAttribute('aria-valuenow',count);
  select(buttons.find(b=>b.dataset.model === (panel.dataset.model || history.state?.model)) || buttons.find(b=>!b.classList.contains('finished')) || buttons[0]);
}
buttons.forEach(b=>b.onclick=()=>{ select(b); history.replaceState({model:b.dataset.model},''); });
done.onchange=()=>{
  try {localStorage.setItem(key(panel),done.checked?'yes':'no')}
  catch {alert('المتصفح لا يسمح بحفظ حالة الإنجاز.')}
  refresh();
};
addEventListener('storage',refresh);
addEventListener('pageshow',refresh);
refresh();
