// USE-CASE COLOURS, for the pages only. Each sample use case has its own colour, so every card (a token, a room, a line in
// the middle ground's log) shows at a glance which use case it belongs to. A use case not listed gets a colour worked out
// from its name.
(function (root) {
  const MG = root.MG = root.MG || {};
  const C = { 'credit-offer': '#4f46e5', 'loyalty-discount': '#db2777', 'shop-offer': '#ea580c', 'job-match': '#0284c7',
    'event-travel': '#16a34a', 'used-goods': '#9333ea', 'pay-talks': '#b45309', 'brought': '#0d9488' };
  MG.caseColor = id => C[id] || `hsl(${[...String(id || '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)} 55% 42%)`;
  // Marks a page (or one card) with a use case: its colour as --case, for the colour band and the tag.
  MG.markCase = (el, id) => { el.style.setProperty('--case', MG.caseColor(id)); };
})(this);
