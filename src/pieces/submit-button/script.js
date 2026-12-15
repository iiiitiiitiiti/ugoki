// 見本では、送信の代わりに 1.6 秒待つ。使うときは、この関数の中身を実際の送信に置き換える
// form の中で使うときは、ボタンを type="submit" にして、click の代わりに form の submit で受ける
function send() {
  return new Promise((resolve) => setTimeout(resolve, 1600));
}

function initSubmit(root) {
  const button = root.querySelector('.m-submit__button');
  const status = root.querySelector('.m-submit__status');

  function setState(state, message) {
    root.dataset.state = state;
    // 送信中と完了の間は押せないことを伝える。disabled にするとフォーカスが外れるので aria-disabled を使う
    button.setAttribute('aria-disabled', String(state !== 'idle'));
    status.textContent = message;
  }

  button.addEventListener('click', async () => {
    if (root.dataset.state !== 'idle') return;
    setState('sending', '送信しています');
    try {
      await send();
    } catch {
      // 失敗したら押せる状態に戻す。目に見える知らせは、使う場所に合わせて足す
      setState('idle', '送信できませんでした');
      return;
    }
    setState('done', '送信しました');
    // 見本なので、少し置いて元に戻す
    setTimeout(() => setState('idle', ''), 2400);
  });
}

document.querySelectorAll('.m-submit').forEach(initSubmit);
