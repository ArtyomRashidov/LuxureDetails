function menuBtn() {
  const btn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]')

  const iconClose = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" d="M5 5L12 5L19 5M5 12H19M5 19L12 19L19 19"><animate fill="freeze" attributeName="d" dur="0.2s" values="M5 5L12 5L19 5M5 12H19M5 19L12 19L19 19;M5 5L12 12L19 5M12 12H12M5 19L12 12L19 19"/></path></svg>`

  const iconOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"><path d="M5 5L19 19M5 19L19 5"><animate fill="freeze" attributeName="d" dur="0.2s" values="M5 5L19 19M5 19L19 5;M5 5L19 5M5 19L19 19"/></path><path d="M12 12H12" opacity="0"><animate fill="freeze" attributeName="d" begin="0.1s" dur="0.2s" values="M12 12H12;M5 12H19"/><set fill="freeze" attributeName="opacity" begin="0.1s" to="1"/></path></g></svg>`

  btn.addEventListener('click', () => {
    menu.classList.toggle('active');
    btn.innerHTML = menu.classList.contains('active') ? iconClose : iconOpen;
  })
}
export default menuBtn