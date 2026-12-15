function initDrawer(root) {
  const page = root.querySelector('.m-drawer__page');
  const opener = root.querySelector('.m-drawer__open');
  const backdrop = root.querySelector('.m-drawer__backdrop');
  const panel = root.querySelector('.m-drawer__panel');
  const closer = root.querySelector('.m-drawer__close');

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    panel.inert = !open;
    // 開いている間は、後ろのページへキーボードで移れないようにする
    page.inert = open;
    // 面はまだ枠の外にある。フォーカスを追って枠の中身が横へずれないよう、スクロールさせない
    // inert を外してからでないと、開いたボタンへフォーカスを戻せない
    if (open) panel.focus({ preventScroll: true });
    else opener.focus();
  }

  opener.addEventListener('click', () => setOpen(true));
  closer.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));

  // 行き先が同じページの中でも面が残らないよう、項目を押したら閉じる
  panel.addEventListener('click', (event) => {
    if (event.target.closest('.m-drawer__link')) setOpen(false);
  });

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !root.classList.contains('is-open')) return;
    setOpen(false);
  });
}

document.querySelectorAll('.m-drawer').forEach(initDrawer);
