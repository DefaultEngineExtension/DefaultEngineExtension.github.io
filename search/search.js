(() => {
  const ru = navigator.language.toLowerCase().startsWith('ru');
  document.documentElement.lang = ru ? 'ru' : 'en';
  const copy = ru ? {
    heading: 'Открываем выбранный поисковик…', status: 'На этой странице расширение читает ваш сохранённый выбор.',
    help: 'Если переход не произошёл, включите расширение или выберите поисковик ниже. Поиск прямо на других сайтах не изменяется.',
    'query-label':'Поисковый запрос','engine-label':'Поисковая система',submit:'Найти',
    'privacy-note':'Эту страницу обслуживает наш хостинг. Ваш запрос обращается к нашему сайту перед переходом в поисковик.', privacy:'Конфиденциальность'
  } : null;
  if (copy) for (const [id, text] of Object.entries(copy)) document.getElementById(id).textContent = text;
  const query = document.getElementById('query');
  const selected = document.getElementById('engine');
  query.value = new URL(location.href).searchParams.get('q') || '';
  for (const engine of DefaultSearch.ENGINES) {
    const option = document.createElement('option'); option.value = engine.id; option.textContent = engine.name; selected.append(option);
  }
  const reveal = () => {
    document.getElementById('heading').textContent = ru ? 'Выберите, где искать' : 'Choose where to search';
    document.getElementById('status').textContent = ru ? 'Автоматический переход не выполнен.' : 'Automatic routing has not completed.';
    document.getElementById('fallback').hidden = false;
  };
  if (!query.value.trim()) reveal(); else setTimeout(reveal, 1500);
  document.getElementById('search-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!query.value.trim()) return;
    location.replace(DefaultSearch.buildSearchUrl(selected.value, query.value));
  });
})();
