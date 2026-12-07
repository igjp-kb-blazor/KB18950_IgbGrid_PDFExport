# IgbGrid – PDF へエクスポートすると日本語が文字化けする

Ignite UI for Blazor の `IgbGrid` から PDF へエクスポートしたときに、日本語が文字化けする問題を解消するサンプルです。

PDF エクスポートは既定で Helvetica フォントを使うため、日本語が文字化けします。このサンプルでは、日本語フォント (Noto Sans JP) を Base64 文字列にして、エクスポートオプションの `customFont` に設定しています。

詳しい解説は、KB 記事「[IgbGrid – PDF へエクスポートすると日本語が文字化けする](https://kb.jp.infragistics.com/?p=18950)」を参照してください。

[ライブデモ](https://igjp-kb-blazor.github.io/KB18950_IgbGrid_PDFExport/)で、動作を試せます。

## ポイント

- `IgbGridToolbarExporter` の `ExportPDF` を `true` にして、PDF エクスポートを有効にします。
- `IgbGridToolbarExporter` の `ExportStartedScript` に、[wwwroot/script.js](wwwroot/script.js) で登録した JavaScript ハンドラー `onExportStarted` を指定します。
- `onExportStarted` が、PDF エクスポート時に `customFont` を設定します。
- フォントの読み込みが終わるまで、エクスポートボタンは表示されません。
- [wwwroot/index.html](wwwroot/index.html) では、`script.js` を `app.bundle.js` よりあとに読み込みます。

## 実行方法

.NET SDK (バージョン 11 以降) をインストールした環境で、次のコマンドを実行します。

```powershell
dotnet run
```

## フォントについて

`wwwroot/fonts` フォルダーに、[Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) の `NotoSansJP-Regular.ttf` を同梱しています。ライセンスは SIL Open Font License です。詳しくは、同じフォルダーの `OFL.txt` と `README.txt` を参照してください。
