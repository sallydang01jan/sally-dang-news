
import { processSearch } from '../js/search.js';

document.querySelector('#search-input')?.addEventListener('keypress', (event) => {
  const value = (event.target.value || '').trim();
  if (event.key === 'Enter' && value.length > 0) {
    processSearch(value);
  }
});