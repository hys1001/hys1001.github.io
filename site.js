const get = selector => document.querySelector(selector);
function read(key) {
  try { return localStorage.getItem('yh-'+key) } catch {return null}
}
function save(key, value) {
  try { localStorage.setItem('yh-'+key,value); return true } catch {return false}
}
const theme = get('.theme');
function changeTheme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  theme.title = dark ? 'Use light theme' : 'Use dark theme';
  theme.setAttribute('aria-label',theme.title);
}
changeTheme(read('theme')==='dark');
theme.onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  changeTheme(dark);
  save('theme',dark?'dark':'light');
};
if (get('.paper')) {
  const buttons = document.querySelectorAll('.actions button');
  for (const button of buttons) button.onclick=()=>{
    const show = button.getAttribute('aria-expanded')!=='true';
    for (const other of buttons) {
      const open=other===button && show;
      other.setAttribute('aria-expanded',String(open));
      document.getElementById(other.getAttribute('aria-controls')).hidden=!open;
    }
  };
  const copy=get('#copy');
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(get('pre').innerText);
      copy.textContent='Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(get('pre'));
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent='Selected for copying';
    }
    setTimeout(()=>copy.textContent='Copy BibTeX',2300);
  };
  const plot=get('#plot');
  const graphic=get('#plot object');
  const motion=get('#motion');
  function prepareMotion(){
    if(!graphic || !motion) return;
    const svg=graphic.contentDocument?.documentElement;
    if(!svg?.pauseAnimations) return;
    svg.setAttribute('width','100%');
    svg.setAttribute('height','100%');
    const layer=svg.querySelector('#motion');
    if(!layer) return;
    function play(on){
      if(on){
        layer.style.display='inline';
        svg.unpauseAnimations();
      } else {
        svg.pauseAnimations();
      }
      motion.textContent=on?'Pause animation':'Play animation';
    }
    motion.hidden=false;
    motion.onclick=()=>play(svg.animationsPaused());
    play(plot.open && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  graphic?.addEventListener('load',prepareMotion);
  plot.addEventListener('close',prepareMotion);
  get('.teaser').onclick=()=>{
    plot.showModal();
    prepareMotion();
  };
  for(const modal of document.querySelectorAll('dialog')) modal.onclick=e=>{
    if(e.target===modal && !modal.matches(':hover')) modal.close();
  };
}
