function initSlideNotice(root) {
  const button = root.querySelector('.m-slide-notice__button');
  const message = root.querySelector('.m-slide-notice__message');

  // 続けて押したら、出るところからやり直す。文を空にしてから入れ直すと、同じ文でも読み上げがもう一度伝える
  button.addEventListener('click', () => {
    root.classList.remove('is-shown');
    message.textContent = '';
    // クラスを外した状態を一度ブラウザに計算させる。これが無いと、付け直しても動きが最初から始まらない
    void message.offsetWidth;
    requestAnimationFrame(() => {
      message.textContent = button.dataset.message;
      root.classList.add('is-shown');
    });
  });

  // 消え終えたら文を外し、読み上げに残さない
  message.addEventListener('animationend', (event) => {
    if (event.target !== message || event.animationName !== 'm-slide-notice-out') return;
    root.classList.remove('is-shown');
    message.textContent = '';
  });
}

document.querySelectorAll('.m-slide-notice').forEach(initSlideNotice);
