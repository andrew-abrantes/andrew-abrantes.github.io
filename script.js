/* ---------- Light / dark theme (all pages) ---------- */
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

// Show the icon for the mode you'd switch TO
function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

let savedTheme = 'dark';
try {
    savedTheme = localStorage.getItem('theme') || 'dark';
} catch (e) {}
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
            localStorage.setItem('theme', next);
        } catch (e) {}
    });
}

/* ---------- Resume page ---------- */
const entries = Array.from(document.querySelectorAll('details.entry'));

if (entries.length) {
    // Expand / collapse all
    const expandBtn = document.getElementById('expand-all');

    function syncExpandLabel() {
        const allOpen = entries.every((d) => d.open);
        expandBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
    }

    entries.forEach((d) => d.addEventListener('toggle', syncExpandLabel));

    expandBtn.addEventListener('click', () => {
        const open = !entries.every((d) => d.open);
        entries.forEach((d) => { d.open = open; });
        syncExpandLabel();
    });

    // Highlight the section you're reading in the side index
    const indexLinks = Array.from(document.querySelectorAll('.section-index a'));
    const sections = indexLinks.map((a) => document.querySelector(a.getAttribute('href')));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((hits) => {
            hits.forEach((hit) => {
                if (hit.isIntersecting) {
                    indexLinks.forEach((a) => {
                        a.classList.toggle('active', a.getAttribute('href') === '#' + hit.target.id);
                    });
                }
            });
        }, { rootMargin: '-20% 0px -65% 0px' });

        sections.forEach((s) => s && observer.observe(s));
    }

    // Printing: open everything, then restore what was open
    let openBeforePrint = [];
    window.addEventListener('beforeprint', () => {
        openBeforePrint = entries.map((d) => d.open);
        entries.forEach((d) => { d.open = true; });
    });
    window.addEventListener('afterprint', () => {
        entries.forEach((d, i) => { d.open = openBeforePrint[i]; });
    });
}
