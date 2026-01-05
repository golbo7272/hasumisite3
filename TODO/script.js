// 要素を取得
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// ページを開いたときに保存データを読み込む
document.addEventListener("DOMContentLoaded", loadData);

// タスクを追加する関数
function addTask(text = null, isCompleted = false) {
    // 引数でテキストが渡されていない場合は入力欄から取得
    const taskText = text || input.value;

    if (taskText === "") {
        alert("タスクを入力してください！");
        return;
    }

    // liタグを作成
    const li = document.createElement("li");
    li.classList.add("todo-item");
    
    // 完了状態ならクラスを追加
    if (isCompleted) {
        li.classList.add("completed");
    }

    // テキスト部分と削除ボタンを中に入れる
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">削除</button>
    `;

    // クリックで「完了」状態を切り替え
    li.addEventListener("click", function(e) {
        if(e.target.className !== "delete-btn"){
            li.classList.toggle("completed");
            saveData(); // 状態が変わったので保存
        }
    });

    // 削除ボタンの機能
    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function() {
        li.remove();
        saveData(); // 削除したので保存
    });

    // リストに追加
    todoList.appendChild(li);

    // 入力欄をクリア（手動入力の場合のみ）
    if (!text) {
        input.value = "";
        saveData(); // 新しく追加したので保存
    }
}

// データをローカルストレージに保存する関数
function saveData() {
    const todos = [];
    // 現在のリスト内にあるすべてのタスクを取得して配列にする
    document.querySelectorAll(".todo-item").forEach(item => {
        todos.push({
            text: item.querySelector("span").innerText,
            completed: item.classList.contains("completed")
        });
    });
    // JSON形式（文字）に変換してブラウザに保存
    localStorage.setItem("myTodoList", JSON.stringify(todos));
}

// データをローカルストレージから読み込む関数
function loadData() {
    const data = localStorage.getItem("myTodoList");
    if (data) {
        const todos = JSON.parse(data);
        todos.forEach(todo => {
            // 保存されたタスクを一つずつ画面に追加
            addTask(todo.text, todo.completed);
        });
    }
}

// ボタンクリックで追加
addBtn.addEventListener("click", () => addTask());

// Enterキーでも追加できるようにする
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});