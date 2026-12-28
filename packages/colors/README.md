# @ikura-hamu/colors

いくら・はむのポートフォリオで使っている配色です。

```sh
npm install @ikura-hamu/colors
```

通常の CSS では以下のように読み込みます。

```css
@import "@ikura-hamu/colors/colors.css";

body {
  color: var(--ikura-hamu-foreground);
  background: var(--ikura-hamu-background);
}
```

Tailwind CSS v4 ではこちらを読み込むと、bg-ikura-hamu-primary や text-ikura-hamu-foreground なども使えます。

```css
@import "tailwindcss";
@import "@ikura-hamu/colors/tailwind.css";
```

既定はライトです。html 要素に data-theme="dark" を設定すると background と foreground が切り替わります。primary、secondary、tertiary、accent、ink は共通です。

```js
import { shared, light, dark } from "@ikura-hamu/colors";
console.log(shared.primary, light.background, dark.foreground);
```

型定義を同梱しています。例えば light.primary の型は文字列リテラル `"#0075c2"` です。

## 更新と公開

このディレクトリで index.js を編集し、npm run build で両方の CSS と型定義を再生成してコミットします。
npm のスコープへの公開権限を持つアカウントで npm login し、バージョンを確認して npm publish --access public を実行します。
