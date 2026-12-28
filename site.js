// Mobile menu
document.querySelectorAll('[data-menu-toggle]').forEach((toggle) => {
  const menu = toggle.closest('header').parentElement.querySelector('[data-menu]');
  toggle.addEventListener('click', () => {
    menu.hidden = !menu.hidden;
    toggle.setAttribute('aria-expanded', String(!menu.hidden));
  });
});

// Project details: tabs and ?project=
const TAB = 'project-tab px-3 py-1.5 rounded-md font-label text-label-md ';
const TAB_ON = TAB + 'bg-primary text-on-primary';
const TAB_OFF = TAB + 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface';
const tabs = document.querySelectorAll('[data-project-tab]');
const panels = document.querySelectorAll('[data-panel]');
function showProject(id) {
  panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
  tabs.forEach((t) => {
    const on = t.dataset.projectTab === id;
    t.className = on ? TAB_ON : TAB_OFF;
    t.setAttribute('aria-pressed', String(on));
  });
}
if (panels.length) {
  const wanted = new URLSearchParams(location.search).get('project');
  const known = [...panels].some((p) => p.dataset.panel === wanted);
  showProject(known ? wanted : 'tutorcollab');
  tabs.forEach((t) => t.addEventListener('click', () => {
    showProject(t.dataset.projectTab);
    history.replaceState(null, '', '?project=' + t.dataset.projectTab);
  }));
}

// Contact form: opens the visitor's email app with the message filled in
document.querySelectorAll('[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const body = f.get('message') + '\n\n' + f.get('name') + '\n' + f.get('email');
    location.href = 'mailto:ahsan.malik15@hotmail.com?subject=' + encodeURIComponent(f.get('subject')) + '&body=' + encodeURIComponent(body);
    const status = form.querySelector('[data-form-status]');
    status.textContent = 'Your email app should open with this message. Press Send there to deliver it.';
    status.hidden = false;
  });
});
