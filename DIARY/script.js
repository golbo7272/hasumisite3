document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('saveBtn');
    const diaryDate = document.getElementById('diaryDate');
    const diaryText = document.getElementById('diaryText');
    const diaryList = document.getElementById('diaryList');

    // 今日の日付をデフォルトでセット
    diaryDate.valueAsDate = new Date();

    // 保存された日記を読み込んで表示
    loadDiaries();

    // 保存ボタンが押された時の処理
    saveBtn.addEventListener('click', () => {
        const date = diaryDate.value;
        const text = diaryText.value;

        if (text === '') {
            alert('日記の中身を書いてください');
            return;
        }

        const entry = {
            id: Date.now(), // ユニークなID
            date: date,
            text: text
        };

        addDiaryToDOM(entry); // 画面に追加
        saveToLocalStorage(entry); // ブラウザに保存

        diaryText.value = ''; // 入力欄をクリア
    });

    // 画面に日記カードを追加する関数（アコーディオン対応版）
    function addDiaryToDOM(entry) {
        const card = document.createElement('div');
        card.classList.add('diary-card');
        card.setAttribute('data-id', entry.id);

        // HTML構造を変更：ヘッダーとボディに分ける
        card.innerHTML = `
            <div class="diary-header">
                <h3>${entry.date}</h3>
                <span class="toggle-icon">▼</span>
            </div>
            <div class="diary-body">
                <p class="diary-content">${entry.text}</p>
                <button class="delete-btn">削除</button>
            </div>
        `;

        // アコーディオンの開閉処理
        const header = card.querySelector('.diary-header');
        header.addEventListener('click', () => {
            // "open" クラスを付け外しすることでCSSのアニメーションを発動
            card.classList.toggle('open');
        });

        // 削除ボタンの機能（変更なし）
        card.querySelector('.delete-btn').addEventListener('click', (e) => {
            // 親要素へのクリック伝播を防ぐ（削除ボタンを押した時にアコーディオンが閉じないようにする）
            e.stopPropagation(); 
            deleteDiary(entry.id, card);
        });

        // 新しい日記を一番上に追加
        diaryList.insertBefore(card, diaryList.firstChild);
    }

    // ブラウザ(LocalStorage)に保存する関数
    function saveToLocalStorage(entry) {
        let diaries = getDiariesFromStorage();
        diaries.push(entry);
        // 日付順などでソートしたい場合はここでsort
        localStorage.setItem('myDiaries', JSON.stringify(diaries));
    }

    // 保存データを読み込む関数
    function loadDiaries() {
        let diaries = getDiariesFromStorage();
        diaries.forEach(entry => addDiaryToDOM(entry));
    }

    // データを取得するヘルパー関数
    function getDiariesFromStorage() {
        let diaries;
        if (localStorage.getItem('myDiaries') === null) {
            diaries = [];
        } else {
            diaries = JSON.parse(localStorage.getItem('myDiaries'));
        }
        return diaries;
    }

    // 削除処理
    function deleteDiary(id, cardElement) {
        if(confirm('この日記を削除しますか？')) {
            cardElement.remove();
            let diaries = getDiariesFromStorage();
            diaries = diaries.filter(d => d.id !== id);
            localStorage.setItem('myDiaries', JSON.stringify(diaries));
        }
    }
});