(() => {
  const isGnPlace = (element) => {
    if (!(element instanceof Element)) return false;
    if (!element.matches('nav a, nav button, [data-app], [data-destination]')) return false;
    const values = [
      element.textContent,
      element.getAttribute('aria-label'),
      element.getAttribute('title'),
      element.getAttribute('data-app'),
      element.getAttribute('data-destination')
    ];
    return values.some((value) => /gn\s*\/?\s*place/i.test(value || ''));
  };

  const hideGnPlace = (root) => {
    if (!root) return;
    if (root instanceof Element && isGnPlace(root)) {
      root.hidden = true;
      root.style.setProperty("display", "none", "important");
    }
    root.querySelectorAll?.('nav a, nav button, [data-app], [data-destination]').forEach((element) => {
      if (isGnPlace(element)) {
        element.hidden = true;
        element.style.setProperty("display", "none", "important");
      }
    });
  };

  hideGnPlace(document);
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) hideGnPlace(node);
      if (record.type === 'characterData') hideGnPlace(record.target.parentElement);
      if (record.type === 'attributes') hideGnPlace(record.target);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-label', 'title', 'data-app', 'data-destination']
  });
})();
