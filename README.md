# アドオンサンプル

このディレクトリには、2 つの異なる形式のサンプルアドオンが含まれています。

## サンプルアドオン一覧

### 1. sample-addon (CommonJS 形式)

- **形式**: CommonJS (CJS)
- **エントリーポイント**: `index.js`
- **特徴**:
  - `exports` を使用してモジュールをエクスポート
  - Node.js の従来の標準形式
  - `require()` でモジュールをインポート

**manifest.json の例:**

```json
{
  "id": "sample-addon",
  "name": "Sample Addon",
  "main": "index.js"
}
```

**index.js の例:**

```javascript
exports.activate = function (context) {
  console.log("Sample Addon Activated!");
};

exports.deactivate = function () {
  console.log("Sample Addon Deactivated!");
};
```

### 2. sample-addon-esm (ES Module 形式)

- **形式**: ES Module (ESM)
- **エントリーポイント**: `index.mjs`
- **特徴**:
  - `export` を使用してモジュールをエクスポート
  - 現代的な JavaScript 標準形式
  - `import` でモジュールをインポート
  - `manifest.json` に `"type": "module"` を指定

**manifest.json の例:**

```json
{
  "id": "sample-addon-esm",
  "name": "Sample Addon (ESM)",
  "main": "index.mjs",
  "type": "module"
}
```

**index.mjs の例:**

```javascript
export function activate(context) {
  console.log("Sample Addon (ESM) Activated!");
}

export function deactivate() {
  console.log("Sample Addon (ESM) Deactivated!");
}
```

## どちらを使用すべきか？

### CommonJS (CJS) を選ぶ場合:

- 既存の Node.js プロジェクトとの互換性が必要
- 多くの npm パッケージが CJS 形式を使用している
- 動的な `require()` が必要

### ES Module (ESM) を選ぶ場合:

- モダンな JavaScript 開発を行いたい
- ブラウザとの互換性を考慮したい
- Tree-shaking によるバンドルサイズの最適化が必要
- 静的解析の恩恵を受けたい

## アドオンの作成方法

1. `addons` ディレクトリに新しいフォルダを作成
2. `manifest.json` を作成し、必要な情報を記述
3. エントリーポイントファイル（`index.js` または `index.mjs`）を作成
4. `activate` と `deactivate` 関数を実装

## 注意事項

- ESM 形式を使用する場合は、必ず `manifest.json` に `"type": "module"` を追加してください
- ESM 形式では `.mjs` 拡張子を使用することを推奨します（または `package.json` で `"type": "module"` を指定）
- アドオンローダーが両方の形式をサポートしていることを確認してください
