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

## 公開の初期設定

npm の @ikura-hamu/colors の Settings で Trusted Publisher に GitHub Actions を登録します。

- Organization or user: `ikura-hamu`
- Repository: `portfolio2`
- Workflow filename: `release.yaml`
- Environment: 空欄

パッケージが未作成で Trusted Publisher を登録できない場合は、公開権限のあるアカウントで初回のみ以下を実行してから登録します。

```sh
cd packages/colors
npm login
npm publish --access public
```

## リリース

配色を更新する場合は packages/colors で index.js を編集し、npm run build で再生成した CSS と型定義を一緒にコミットします。
main へのマージ後、リポジトリのルートで公開するコミットに未使用のバージョンのタグを付けます。
例えば 0.1.0 が公開済みの場合は次のようにします。

```sh
git switch main
git pull --ff-only
git tag colors-v0.1.1
git push origin colors-v0.1.1
```

GitHub Actions が `colors-vX.Y.Z` からバージョンを取り出し、生成ファイルの差分がなければ npm に公開します。
package.json のバージョン変更は実行環境内だけで行います。通常の push や他のパッケージのタグでは公開されません。
