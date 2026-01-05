// 1. すべてのカード要素を取得
const cards = document.querySelectorAll('.episode-card');

// 2. それぞれのカードに対して命令を設定
cards.forEach(card => {
    card.addEventListener('click', () => {
        // HTMLに書いた data-url の中身を取得
        const url = card.dataset.url;

        // URLが設定されていればページ移動を実行
        if (url) {
            window.location.href = url;
        }
    });
});