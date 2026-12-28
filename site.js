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
  get('.teaser').onclick=()=>get('#plot').showModal();
  for(const modal of document.querySelectorAll('dialog')) modal.onclick=e=>{
    if(e.target===modal && !modal.matches(':hover')) modal.close();
  };
}
