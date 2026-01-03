/**
 * アドオンのアクティベーション関数
 * @param {Object} context - アドオンコンテキスト
 */
export function activate(context) {
  console.log("Sample Addon (ESM) Activated!");
  context.showMessage("Hello from Sample Addon (ESM)!");
}

/**
 * アドオンの非アクティベーション関数
 */
export function deactivate() {
  console.log("Sample Addon (ESM) Deactivated!");
}
