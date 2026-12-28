// Pass to page.evaluate in a browser test. No DOM changes, network or page text.
export function measureUI(groups = {}) {
  const round = n => Math.round(n * 100) / 100;
  const viewport = document.documentElement.clientWidth;
  function geometry(element) {
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    if (!box.width || !box.height || style.visibility !== 'visible' ||
        element.closest('[hidden]')) return null;
    return {
      left: round(box.left), right: round(box.right),
      top: round(box.top), bottom: round(box.bottom),
      width: round(box.width), height: round(box.height),
      overflowX: Math.max(0, element.scrollWidth - element.clientWidth),
      direction: style.direction
    };
  }
  const sets = Object.entries(groups).map(([name, selector]) => {
    const boxes = Array.from(document.querySelectorAll(selector), geometry).filter(Boolean);
    return [name, boxes];
  });
  const targets = document.querySelectorAll(
    'button, a[href], input:not([type=hidden]), textarea, select, summary, ' +
    '[role=button], [role=link], [role=tab], [role=checkbox], [role=switch]'
  );
  const smallTargets = [];
  let smallCount = 0;
  targets.forEach((element,index) => {
    if (element.matches(':disabled') || element.closest('[inert]')) return;
    const rect = geometry(element);
    if (rect && (rect.width < 44 || rect.height < 44)) {
      smallCount++;
      if (smallTargets.length < 20) smallTargets.push({tag:element.localName,index,...rect});
    }
  });
  return {
    viewport, height: document.documentElement.clientHeight, scrollX: window.scrollX, scrollY: window.scrollY,
    pageOverflowX: Math.max(0, document.documentElement.scrollWidth - viewport),
    smallCount, smallTargets, groups:Object.fromEntries(sets)
  };
}

// Compare only unique, named anchors. An empty or repeated match is not a pass.
export function compareAnchors(before, after, tolerance = 1) {
  if (before.viewport !== after.viewport || before.height !== after.height ||
      before.scrollX !== after.scrollX ||
      before.scrollY !== after.scrollY) throw new Error('Match viewport and scroll position first.');
  if (!Number.isFinite(tolerance) || tolerance < 0) throw new RangeError('Invalid tolerance.');
  const names = new Set([...Object.keys(before.groups),...Object.keys(after.groups)]);
  return Array.from(names, name => {
    const a=before.groups[name], b=after.groups[name];
    if (a?.length !== 1 || b?.length !== 1)
      return {name,status:'unmatched',before:a?.length ?? 0,after:b?.length ?? 0};
    const delta=Object.fromEntries(['left','top','width','height'].map(key =>
      [key,Math.round((b[0][key]-a[0][key])*100)/100]));
    return {name,delta,status:Object.values(delta).some(n=>Math.abs(n)>tolerance)?'changed':'stable'};
  });
}
