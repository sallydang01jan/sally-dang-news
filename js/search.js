function processSearch(value) {
  value = (value || '').trim();
  if (value && value.length > 0) {
    value = encodeURIComponent(value);
    value = value.replaceAll("%20", "+");
    window.location.href = `/tim-kiem/${value}.htm`;
  }
}

// Enter key triggers search
document.querySelector('#search-input')?.addEventListener('keypress', (event) => {
  const value = (event.target.value || '').trim();
  if (event.key === 'Enter' && value.length > 0) {
    processSearch(value);
  }
});

// Focus on input shows trend box
document.querySelector('#search-input')?.addEventListener('focus', () => {
  document.querySelector('.news')?.classList.add('active');
});

// Click events
document.addEventListener('click', (event) => {
  const elem = event.target;
  const boxTrendElem = document.querySelector('.news');
  const boxSearch = document.querySelector('.search-bar');

  if (elem.classList.contains('search-btn') || elem.closest('.search-btn')) {
    if (boxSearch) {
      const isActive = boxSearch.classList.contains('active');
      if (isActive) boxTrendElem?.classList.remove('active');

      if (isActive) {
        const value = document.querySelector('#search-input')?.value || '';
        if (value.length > 0) {
          processSearch(value);
        } else {
          boxSearch.classList.remove('active');
        }
      } else {
        boxSearch.classList.add('active');
        setTimeout(() => {
          if (boxSearch.classList.contains('active')) {
            document.querySelector('#search-input')?.focus();
          }
        }, 300);
      }
    }
    return;
  }

  // Clicks outside
  if (elem.tagName === 'A') return;

  const clickedInsideSearchInput = elem.id === 'search-input' || elem.closest('#search-input');
  const clickedInsideNewsBox = elem.classList.contains('news') || elem.closest('.news');

  if (clickedInsideSearchInput || clickedInsideNewsBox) {
    event.preventDefault();
    return;
  }

  // Click outside: close boxes
  boxSearch?.classList.remove('active');
  boxTrendElem?.classList.remove('active');
});

export function processSearch(value) {
  value = (value || '').trim();
  if (value && value.length > 0) {
    value = encodeURIComponent(value);
    value = value.replaceAll("%20", "+");
    window.location.href = "/tim-kiem/${value}.htm";
  }
}
