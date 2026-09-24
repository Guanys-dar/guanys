(() => {
  const section = document.querySelector('#publications');
  if (!section) return;
  const tools = section.querySelector('.publication-tools');
  const input = section.querySelector('input[type="search"]');
  const cards = [...section.querySelectorAll('.pub-card')];
  const groups = [...section.querySelectorAll('.pub-group')];
  const buttons = [...section.querySelectorAll('[data-filter]')];
  const zh = document.documentElement.lang.startsWith('zh');
  let category = 'all';
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase();
    let count = 0;
    cards.forEach(card => {
      card.hidden = !(category === 'all' || card.dataset.category === category) || !card.textContent.toLocaleLowerCase().includes(query);
      if (!card.hidden) count++;
    });
    groups.forEach(group => {
      let sibling = group.nextElementSibling;
      let visible = false;
      while (sibling && !sibling.classList.contains('pub-group')) {
        if (sibling.classList.contains('pub-card') && !sibling.hidden) visible = true;
        sibling = sibling.nextElementSibling;
      }
      group.hidden = !visible;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    section.querySelector('.result-count').textContent = zh ? `显示 ${count} / ${cards.length} 篇论文` : `${count} of ${cards.length} publications`;
    section.querySelector('.empty-state').hidden = count !== 0;
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    update();
  }));
  document.querySelectorAll('[data-topic]').forEach(link => link.addEventListener('click', () => {
    category = link.dataset.topic;
    input.value = '';
    update();
  }));
  input.addEventListener('input', update);
  tools.hidden = false;
  update();
})();
