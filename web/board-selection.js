/* Selection and relationship helpers for the connection board. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.NForgeBoardSelection = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function toggle(selectedIds, id) {
    const next = new Set(selectedIds || []);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  }
  function samePair(link, a, b) {
    return (link.from === a && link.to === b) || (link.from === b && link.to === a);
  }
  function connectAll(existingLinks, selectedIds, label) {
    const ids = [...new Set(selectedIds || [])];
    if (ids.length < 2) throw new RangeError('Select at least two cards.');
    const links = (existingLinks || []).map(link => ({ ...link }));
    let created = 0, updated = 0;
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const a = ids[i], b = ids[j];
        const index = links.findIndex(link => samePair(link, a, b));
        if (index >= 0) { links[index].label = label; updated += 1; }
        else { links.push({ from: a, to: b, label }); created += 1; }
      }
    }
    return { links, created, updated, pairCount: (ids.length * (ids.length - 1)) / 2 };
  }
  return { toggle, connectAll };
});
