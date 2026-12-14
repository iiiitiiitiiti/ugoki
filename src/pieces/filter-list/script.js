// 名前は文書の中で重複できないため、切り替えの間だけ付けて終わったら外す
let count = 0;

function initFilter(root) {
  const id = count++;
  const buttons = [...root.querySelectorAll('.m-filter__button')];
  const items = [...root.querySelectorAll('.m-filter__item')];
  const number = root.querySelector('.m-filter__count-num');
  let latest = null;

  function apply(filter) {
    let shown = 0;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    });
    items.forEach((item) => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.hidden = !match;
      if (match) shown += 1;
    });
    number.textContent = String(shown);
  }

  function setNames(on) {
    items.forEach((item, index) => {
      item.style.viewTransitionName = on ? `m-filter-${id}-${index}` : '';
      item.style.viewTransitionClass = on ? 'm-filter' : '';
    });
  }

  function select(filter) {
    // 対応していないブラウザでは、動きを付けずに絞り込むだけにする
    if (!document.startViewTransition) {
      apply(filter);
      return;
    }

    setNames(true);
    const transition = document.startViewTransition(() => apply(filter));
    latest = transition;
    // 動きの途中で次が押されたら、名前は次の切り替えが使うので外さない
    transition.finished.finally(() => {
      if (latest === transition) setNames(false);
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      select(button.dataset.filter);
    });
  });
}

document.querySelectorAll('.m-filter').forEach(initFilter);
