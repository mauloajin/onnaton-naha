import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "恩納豚｜沖縄・那覇 辻・店舗案内", "description": "那覇市辻、旭橋駅から徒歩約9分の恩納豚。あぐー豚や沖縄ブランド牛を、熟成させたピリ辛の「紅しゃぶ」スープで味わうコース料理専門店です。前日までの完全予約制、ご予約は電話で承ります。", "alternates": {"canonical": "https://onnaton-naha.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "恩納豚｜沖縄・那覇 辻", "description": "那覇市辻、旭橋駅から徒歩約9分の恩納豚。あぐー豚や沖縄ブランド牛を、熟成させたピリ辛の「紅しゃぶ」スープで味わうコース料理専門店です。前日までの完全予約制、ご予約は電話で承ります。", "url": "https://onnaton-naha.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://onnaton-naha.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "恩納豚", "description": "那覇市辻、旭橋駅から徒歩約9分の恩納豚。あぐー豚や沖縄ブランド牛を、熟成させたピリ辛の「紅しゃぶ」スープで味わうコース料理専門店です。前日までの完全予約制、ご予約は電話で承ります。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"沖縄しゃぶしゃぶ恩納豚 那覇｜あぐー豚×特選石垣牛", openGraph:{...originalMetadata.openGraph,title:"沖縄しゃぶしゃぶ恩納豚 那覇｜あぐー豚×特選石垣牛"},twitter:{...originalMetadata.twitter,title:"沖縄しゃぶしゃぶ恩納豚 那覇｜あぐー豚×特選石垣牛"}};
