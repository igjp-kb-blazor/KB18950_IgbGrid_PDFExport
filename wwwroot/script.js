let notoSansJpFontBase64 = null;

// 日本語フォントの読み込みを開始し、その Promise を覚えておく
// これにより、Blazor がフォントの読み込み完了を待機できる
window.fontsPreloadTask = (async () => {
    const response = await fetch('./fonts/NotoSansJP-Regular.ttf');
    if (!response.ok) throw new Error(`Failed to load the font: ${response.status} ${response.statusText}`);
    const arrayBuffer = await response.arrayBuffer();
    notoSansJpFontBase64 = new Uint8Array(arrayBuffer).toBase64();

})();

// IgbGrid のエクスポート開始時にカスタムフォントを設定する
igRegisterScript("onExportStarted", (event) => {
    const options = event.detail?.options;
    const fileName = options?.fileName ?? '';
    if (fileName.endsWith('.pdf') && notoSansJpFontBase64) {
        options.customFont = {
            name: 'NotoSansJP',
            data: notoSansJpFontBase64,
        };
    }
}, false);