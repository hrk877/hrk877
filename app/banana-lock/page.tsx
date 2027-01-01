import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Banana Lock サポート・プライバシーポリシー",
  description: "スマホ制限アプリ Banana Lock のお問い合わせ先とプライバシーポリシー。",
  alternates: { canonical: "https://877hand.com/banana-lock" },
}

const policy: [string, string][] = [
  ["開発者が集める情報", "ありません。開発者のサーバー、アカウント登録、広告、利用状況の解析はなく、情報を開発者や第三者に送りません。"],
  ["iPhoneの中だけに保存する情報", "ロックの開始と終了の時刻、前回選んだ長さ、ロックするアプリ・サイトの選択、無料チケットの残り枚数。選んだアプリはiOSが渡す識別子で保存され、開発者はアプリ名を知ることができません。"],
  ["スクリーンタイム", "アプリをブロックするために、Appleのスクリーンタイムの仕組み（Family Controls）を使います。使い方の案内に出る「1日の平均」は、iOSの決まりで、画面に出すだけです。数字はアプリ本体にも開発者にも渡らず、保存もしません。閲覧の履歴は使いません。許可はiPhoneの「設定」でいつでも取り消せます。"],
  ["連絡先", "ロック中に電話をかけるとき、iOSの連絡先の画面を表示します。アプリが受け取るのは選んだ番号だけで、保存しません。"],
  ["購入", "アプリ内の購入はAppleが処理します。開発者はカード番号などの支払い情報を受け取りません。"],
  ["削除", "アプリを削除すると保存内容は消えます。ただし、無料チケットの残り枚数と、進行中のロックの時刻・ロックしたアプリの選択は、入れ直しで回避されないようにiPhoneのキーチェーンに残ります。ロックの分は、ロックが終わると消えます。"],
]

export default function BananaLockPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-12 text-neutral-900">
      <div className="mx-auto max-w-xl leading-8">
        <h1 className="text-3xl font-bold tracking-tight">Banana Lock</h1>
        <p className="mt-3">選んだアプリとウェブサイトを、決めた時間のあいだ使えなくするアプリです。</p>

        <h2 id="support" className="mt-12 text-xl font-bold">サポート・お問い合わせ</h2>
        <p className="mt-3">
          不具合やご質問は、Instagram の{" "}
          <a className="underline" href="https://www.instagram.com/877hand/">@877hand</a>{" "}
          へメッセージを送ってください。
        </p>

        <h2 id="privacy" className="mt-12 text-xl font-bold">プライバシーポリシー</h2>
        <p className="mt-1 text-sm text-neutral-500">最終更新日：2027年1月1日</p>
        {policy.map(([title, text]) => (
          <section key={title} className="mt-6">
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1">{text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
