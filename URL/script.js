document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const urlInput = document.getElementById('urlInput');
    const addBtn = document.getElementById('addBtn');
    const urlList = document.getElementById('urlList');

    // ページ読み込み時に保存されたデータを表示
    loadItems();

    // 追加ボタンをクリックした時の処理
    addBtn.addEventListener('click', () => {
        const nameText = nameInput.value.trim();
        const urlText = urlInput.value.trim();

        if (nameText === '' || urlText === '') {
            alert('サイト名とURLの両方を入力してください');
            return;
        }

        // ここで名前とURLをセットにする
        const item = { name: nameText, url: urlText };

        addItemElement(item);
        saveItemToStorage(item);
        
        nameInput.value = '';
        urlInput.value = '';
    });

    // 画面にリストを追加する関数
    function addItemElement(item) {
        const li = document.createElement('li');
        li.className = 'url-item';

        const link = document.createElement('a');
        link.href = item.url;
        
        // ★★★ ここが重要です！ ★★★
        // item.name を代入することで「サイト名」が表示されます。
        // もし item.url にすると、URLが表示されてしまいます。
        link.textContent = item.name; 
        
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '削除';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = () => {
            li.remove();
            removeItemFromStorage(item);
        };

        li.appendChild(link);
        li.appendChild(deleteBtn);
        urlList.appendChild(li);
    }

    // ローカルストレージに保存
    function saveItemToStorage(item) {
        let items = getItemsFromStorage();
        items.push(item);
        localStorage.setItem('myLinks', JSON.stringify(items));
    }

    // ローカルストレージから削除
    function removeItemFromStorage(itemToRemove) {
        let items = getItemsFromStorage();
        items = items.filter(item => item.url !== itemToRemove.url || item.name !== itemToRemove.name);
        localStorage.setItem('myLinks', JSON.stringify(items));
    }

    // ローカルストレージから取得
    function getItemsFromStorage() {
        const items = localStorage.getItem('myLinks');
        return items ? JSON.parse(items) : [];
    }

    // 読み込み
    function loadItems() {
        const items = getItemsFromStorage();
        items.forEach(item => addItemElement(item));
    }
});