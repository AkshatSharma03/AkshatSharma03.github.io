// Leave all links available when JavaScript is disabled.
const navigation = document.querySelector('.site-header nav');
const menu = navigation.querySelector('button');
const links = document.getElementById('site-links');
const compact = window.matchMedia('(max-width: 1060px)');

function setMenu(open) {
    menu.hidden = !compact.matches;
    links.hidden = compact.matches && !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close ×' : 'Menu ☰';
}

menu.addEventListener('click', () => setMenu(links.hidden));
compact.addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
    if (!navigation.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('focusin', event => {
    if (!navigation.contains(event.target) && !links.hidden && compact.matches) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden && !links.hidden) {
        setMenu(false);
        menu.focus();
    }
});
window.addEventListener('pageshow', () => setMenu(false));
setMenu(false);
