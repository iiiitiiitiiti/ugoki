// この量より小さい行き来では切り替えない。指のわずかな揺れでヘッダーが出入りするのを防ぐ
const SLACK = 4;

// ヘッダーが張り付く相手（一番近いスクロール領域）を探す。html と body はページ全体として扱う
function findScroller(element) {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (parent === document.body || parent === document.documentElement) break;
    const overflow = getComputedStyle(parent).overflowY;
    if (overflow !== 'visible' && overflow !== 'clip') return parent;
  }
  return window;
}

function initHideHeader(bar) {
  const scroller = findScroller(bar);
  const isWindow = scroller === window;
  const box = isWindow ? document.documentElement : scroller;

  // 端で跳ね返る動き（iPhone など）を数えないよう、動かせる範囲に収めて読む
  // ページ全体のときは innerHeight で測る。iPhone はツールバーが畳まれると、見える高さが clientHeight より大きくなる
  function position() {
    const max = box.scrollHeight - (isWindow ? window.innerHeight : box.clientHeight);
    const now = isWindow ? window.scrollY : scroller.scrollTop;
    return Math.min(Math.max(now, 0), max);
  }

  // 上端に張り付く前（まだページの流れの中にある間）は隠さない
  function isStuck() {
    const top = isWindow ? 0 : scroller.getBoundingClientRect().top;
    return bar.getBoundingClientRect().top <= top + 0.5;
  }

  // 向きは、最後に切り替えた位置からどれだけ動いたかで決める。1回ごとの差で見ると、ゆっくりした動きを拾えない
  let anchor = position();

  scroller.addEventListener(
    'scroll',
    () => {
      const now = position();
      if (now > anchor + SLACK) {
        if (isStuck() && now > bar.offsetHeight) bar.classList.add('is-hidden');
        anchor = now;
      } else if (now < anchor - SLACK) {
        bar.classList.remove('is-hidden');
        anchor = now;
      }
    },
    { passive: true },
  );
}

document.querySelectorAll('.m-hide-header__bar').forEach(initHideHeader);
