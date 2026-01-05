document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    
    // Enterキーでも検索できるようにする
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchData();
        });
    });

    searchBtn.addEventListener('click', searchData);

    async function searchData() {
        // 入力値の取得
        const name = document.getElementById('dramaName').value.trim();
        const season = document.getElementById('seasonNum').value;
        const episode = document.getElementById('episodeNum').value;
        
        const resultArea = document.getElementById('resultArea');
        const errorMsg = document.getElementById('errorMsg');

        // リセット
        resultArea.classList.add('hidden');
        errorMsg.textContent = '';

        // バリデーション
        if (!name || !season || !episode) {
            errorMsg.textContent = "ドラマ名、シーズン、エピソード番号をすべて入力してください。";
            return;
        }

        searchBtn.textContent = "Searching...";
        searchBtn.disabled = true;

        try {
            // 1. ドラマIDを取得する (Single Search)
            // 英語のタイトル推奨ですが、APIによっては有名な日本語タイトルもヒットします
            const showRes = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${name}`);
            
            if (!showRes.ok) throw new Error("ドラマが見つかりませんでした。英語タイトルで試してみてください。");
            
            const showData = await showRes.json();
            const showId = showData.id;

            // 2. そのIDを使って特定のエピソードを取得する
            const episodeRes = await fetch(`https://api.tvmaze.com/shows/${showId}/episodebynumber?season=${season}&number=${episode}`);
            
            if (!episodeRes.ok) throw new Error("指定されたシーズンまたはエピソードが見つかりませんでした。");
            
            const episodeData = await episodeRes.json();

            // 3. 結果を表示
            displayResult(showData, episodeData);

        } catch (error) {
            errorMsg.textContent = error.message;
        } finally {
            searchBtn.textContent = "Search";
            searchBtn.disabled = false;
        }
    }

    function displayResult(showData, episodeData) {
        const resultArea = document.getElementById('resultArea');
        
        // タイトル
        document.getElementById('episodeTitle').textContent = episodeData.name;
        
        // メタ情報 (ドラマ名 • S1 E1)
        document.getElementById('showNameDisplay').textContent = showData.name;
        document.getElementById('seasonDisplay').textContent = episodeData.season;
        document.getElementById('episodeDisplay').textContent = episodeData.number;

        // 画像 (エピソード画像があればそれ、なければドラマのメイン画像、それもなければ無し)
        const imgElement = document.getElementById('episodeImage');
        if (episodeData.image && episodeData.image.medium) {
            imgElement.src = episodeData.image.medium;
            imgElement.style.display = 'block';
        } else if (showData.image && showData.image.medium) {
            imgElement.src = showData.image.medium;
            imgElement.style.display = 'block';
        } else {
            imgElement.style.display = 'none';
        }

        // 要約 (APIからはHTMLタグ付きで返ってくるため innerHTML を使用)
        const summary = episodeData.summary ? episodeData.summary : "<p>要約情報がありません。</p>";
        document.getElementById('episodeSummary').innerHTML = summary;

        // 表示
        resultArea.classList.remove('hidden');
    }
});