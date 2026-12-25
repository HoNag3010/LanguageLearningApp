// Keep the original N5 item IDs so answers from standalone practice count too.
const grammarOrder=[
  32,35,36,7,10,43,47,28,46,34,
  37,39,45,30,29,54,31,25,24,68,
  0,33,79,3,70,9,1,4,42,2,
  14,5,38,12,11,6,53,15,16,19,
  67,8,60,41,27,57,40,69,64,71,
  26,23,48,75,76,17,18,65,72,62,
  49,21,56,55,61,44,50,59,20,66,
  58,74,77,22,51,63,52,78,73,13
]
const dailyWords=`
あっち こっち おはよう こんにちは ありがとう はい いいえ あそこ あれ あの
顔 池 ここ これ この どこ どれ どの いくら いくつ
寿司 傘 そこ それ その そう そちら そば さようなら 二十日
下 靴 手 父 口 土 月 とても ちょっと 多い
犬 猫 何 いつ どんな どう 誰 みんな どなた 少ない
花 船 母 鼻 歯 星 火 日 人 本
雨 耳 目 水 山 海 空 川 木 風
休み 雪 夜 指 夕方 ゆっくり 難しい 易しい 切る おじさん
車 鳥 りんご 料理 緑 白 黒 赤 青 色
切手 すみません ごめんなさい ただいま おかえりなさい どうぞ どうも こんばんは おやすみ はじめまして
アイスクリーム エアコン エレベーター インターネット アパート おばさん 奥さん 零 十四日 二十四日
ケーキ カレー カメラ コーヒー カップ コップ ギター カレンダー クラス 何日
スープ サラダ スポーツ サッカー シャツ スカート セーター ズボン スリッパ スマホ
テスト テーブル テレビ ドア タクシー チケット チーズ チョコレート トイレ テープ
テニス ナイフ ノート ニュース ネクタイ 何月 ゆうべ 再来週 再来年 そっち
ホテル フォーク ハンカチ シャワー デパート レストラン ストーブ どっち こんな そんな
ミルク マッチ メール ポケット パソコン ペン ボールペン どうして 平仮名 片仮名
ジュース バナナ サンドイッチ バター ビール ピアノ 万年筆 絵 お手洗い 袋
ラジオ レコード ラーメン プール スーパー コンビニ 歯ブラシ 花瓶 灰皿 物
パン バッグ ベッド バス パーティー プレゼント ペット ボタン ポスト 地下
私 僕 あなた 学生 日本人 外国人 日本 国 名前 留学生 交番
先生 大学生 生徒 医者 会社員 警官 彼 彼女 私たち 皆さん 大使館
時計 鞄 鍵 財布 眼鏡 辞書 新聞 紙 雑誌 消しゴム 本屋
友達 兄 姉 弟 妹 祖父 祖母 両親 家族 兄弟 八百屋
一 二 三 四 五 六 七 八 九 十 瓶
今 何時 何分 午前 午後 半 時間 一時間 時 半分 うどん
毎日 毎朝 毎晩 朝 昼 晩 起きる 寝る 働く 仕事 みかん
食べる 飲む 読む 見る 朝ご飯 昼ご飯 晩ご飯 牛乳 お茶 ご飯 すいか
行く 来る 帰る 家 学校 会社 駅 前 後ろ 道 たまねぎ
自転車 電車 飛行機 図書館 公園 教室 書く 鉛筆 食堂 走る
する ある いる 休む 話す 聞く 昨日 今日 明日 おととい
椅子 机 本棚 箱 庭 部屋 台所 窓 冷蔵庫 玄関
上 中 外 横 隣 間 向こう 近く 側 建物
高い 安い おいしい 大きい 小さい 新しい 古い 長い 短い 低い
静か きれい にぎやか 便利 不便 有名 簡単 親切 元気 暇
好き 嫌い 大好き 音楽 映画 魚 歌 趣味 上手 下手
一緒 遊ぶ 会う 散歩 映画館 あさって また もちろん じゃあ じゃがいも
待つ 入る 出る 開ける 閉める 教える 立つ 座る 言う お願いします
歩く 泳ぐ 歌う 洗う 着る 使う 弾く 踊る 作る 持つ
旅行 買う 欲しい 買い物 食べ物 飲み物 大阪 京都 東京 髪
一日 二日 三日 四日 五日 六日 七日 八日 九日 十日
月曜日 火曜日 水曜日 木曜日 金曜日 土曜日 日曜日 何曜日 週末 今週
右 左 入口 出口 北 南 東 西 交差点 曲がる
切符 自動車 駅前 地下鉄 乗る 降りる 着く 止まる 渡る 空港
店 お金 円 百 千 万 値段 お釣り 売る 少し
肉 野菜 果物 卵 箸 皿 茶碗 お酒 刺身 おにぎり
お父さん お母さん お兄さん お姉さん おじいさん おばあさん 夫 妻 息子 娘
一人 二人 大人 子供 男 女 男の子 女の子 赤ちゃん 方
日本語 英語 漢字 教科書 授業 勉強 練習 宿題 試験 質問
今朝 今晩 来週 先週 来月 来年 時々 次 遅い 首
天気 晴れ 曇り 雲 降る 晴れる 曇る 吹く 強い 弱い
春 夏 秋 冬 暖かい 暑い 涼しい 寒い 夏休み 冬休み
赤い 青い 白い 黒い 黄色い 茶色 服 帽子 靴下 洋服
階段 居間 戸 門 電気 布団 鏡 お風呂 石鹸 洗濯機
頭 痛い 熱 風邪 薬 病院 病気 体 大丈夫 お腹
写真 撮る 借りる 貸す 返す 入れる 置く 取る 見せる どうやって
危ない うるさい 困る 消す つける 脱ぐ 履く 押す 引く 並ぶ
手紙 送る 渡す 呼ぶ 頼む 手伝う もらう あげる くれる 友人
いつも よく たいてい あまり 全然 毎週 毎月 毎年 まだ もう
先月 今月 今年 去年 出かける 掃除する 洗濯する 足 背 丈夫
お元気ですか よろしくお願いします どちら こちら あちら 疲れる 眠い 歯医者 黄色 湖
早い 急ぐ ちょうど すぐ 先 後 石 桜 公園前 音
米 砂糖 塩 醤油 お湯 紅茶 映画好き 良い 悪い 広い
小学校 中学校 高校 大学 遠い 近い 狭い 重い 軽い 厚い
まっすぐ 橋 角 信号 通り 地図 薄い 熱い 明るい 暗い
一つ 二つ 三つ 四つ 五つ 六つ 七つ 八つ 九つ とお
着物 上着 着替える 太い 細い 速い 丸い まずい 汚い かわいい
喫茶店 いらっしゃいませ いただきます ごちそうさまでした 忙しい つまらない 優しい 難しさ 悲しい 怖い
電話 もしもし 声 もう一度 分かる 若い すごい ない 大切 大変
探す 見つける 忘れる 違う 覚える 同じ いろいろ 立派 結構 残念
葉書 封筒 文章 それから そして でも 本当 全部 なる 浴びる
開く 閉まる 始まる 終わる 銀行 郵便局 磨く かぶる かける 出す
問題 答え 意味 言葉 字 作文 要る 作り方 並べる 消える
初めに 最後 楽しい 面白い 咲く 答える 結婚する コピーする 読む人 勤める
住む 町 村 外国 景色 上る 飛ぶ 通る 掛かる 太る
誕生日 うれしい お菓子 いちご 花屋 やせる もっと たくさん たぶん だんだん
牛肉 豚肉 鶏肉 甘い 辛い 冷たい はじめて 一番 なぜ こう
動物 牛 馬 豚 しかし だから それでは ほか 何か 誰か
お弁当 荷物 持って行く 持って来る どのくらい どこか 何も いってきます いってらっしゃい どういたしまして
習う 知る 考える 思う できる 失礼します コンピューター ページ コート スプーン
`.trim().split("\n")
const wordIndex=new Map(lexicon.map(([jp],i)=>[jp,i]))
const dayPlans=dailyWords.map((row,i)=>({
  words:row.split(" ").map(w=>wordIndex.get(w)),
  rules:[bank[4][grammarOrder[i]]]
}))
for(let i=0;i<10;i++){
  const block=dayPlans.slice(i*8,i*8+8)
  dayPlans.push({review:true,words:block.flatMap(p=>p.words),rules:block.flatMap(p=>p.rules)})
}
function dailySet(n){
  const plan=dayPlans[n-1]
  const words=plan.words.map(i=>bank[2][i])
  if(plan.review){
    const rank=t=>state.n5?.[t.id]===false?0:state.n5?.[t.id]?2:1
    words.sort((a,b)=>rank(a)-rank(b))
  }
  return [...words.slice(0,plan.review?10:words.length),...plan.rules]
}
function dailyPanel(){
  const plan=dayPlans[day.day-1]
  const all=[...plan.words.map(i=>bank[2][i]),...plan.rules]
  const correct=all.filter(t=>state.n5?.[t.id]).length
  return `<section class="daily"><h2>${plan.review?'Ôn tập':'N5 hôm nay'} · ${plan.words.length} từ và ${plan.rules.length} câu ngữ pháp</h2>
  ${dailyStatus()}
  <p>Kho luyện tập · Đã trả lời đúng ${correct}/${all.length} · ${plan.review?'Luyện 10 từ ưu tiên câu sai và 8 câu ngữ pháp.':'Học từ, xem ví dụ rồi tự kiểm tra.'}</p>
  <details class="memory"><summary>Từ vựng ngày ${day.day}</summary>
  ${plan.words.map(i=>{
    const [jp,kana,vi]=lexicon[i]
    return `<div class="entry row">${audioBtn(kana)}<b lang="ja">${jp===kana?jp:'<ruby>'+jp+'<rt>'+kana+'</rt></ruby>'}${roma(kana)}</b><span>${vi} ${state.n5?.['2-'+i]?'✓':''}</span></div>`
  }).join('')}</details>
  <details class="memory"><summary>Ngữ pháp và ví dụ</summary>${plan.rules.map(t=>`<div class="reviewItem"><b lang="ja">${t.prompt.replace('（　）',t.correct)}</b><p>${t.why}</p></div>`).join('')}</details>
  <button class="secondary" onclick="startDaily()">Luyện N5 ngày ${day.day} · ${dailySet(day.day).length} câu</button></section>`
}
let dailyRun=false
function startDaily(){
  dailyRun=true
  launchN5(shuffle(dailySet(day.day)))
}
function resumeDaily(){
  dailyRun=false
  mode=3
  go('study')
}

function checkDailyUnlock(){
  const p=state.path
  while(p.done<course.length){
    const n=p.done+1
    if(!partDone(n,'main')||!partDone(n,'n5'))break
    p.done=n
  }
}
function partDone(n,part){
  const p=state.path
  return !!p.skips?.[n]?.[part] || (part==='main'?p.best[n]:p.dailyBest?.[n])>=80
}
function dailyGrade(){
  return Math.floor(100*runN5.filter(t=>t.answer===t.correct).length/runN5.length)
}
function dailyStatus(){
  const n=day.day,p=state.path
  const format=(part,score)=>score>=80?score+'% ✓':p.skips?.[n]?.[part]?'Đã học ✓':score==null?'chưa thi':score+'%'
  const skip=(part,title)=>partDone(n,part)?'':`<button class="secondary learned" onclick="markLearned(false,'${part}')">Đã học ${title}</button>`
  return `<p><b>Bài chính</b> · ${format('main',p.best[n])}　<b>N5</b> · ${format('n5',p.dailyBest?.[n])}</p>
  ${p.done>=n?'<p>Ngày này đã hoàn thành.</p>':`<p>Mỗi phần cần đạt 80% hoặc được đánh dấu đã học.</p>
  <div class="actions">${skip('main','bài chính')}${skip('n5','N5')}</div>`}`
}
function dailyResult(){
  const n=day.day,unlocked=state.path.done>=n
  return `<h2>Luyện N5 ngày ${n} · ${dailyGrade()}%</h2>${dailyStatus()}
  ${unlocked?'<button class="primary" onclick="dailyRun=false;mode=3;'+(n<90?'openDay(day.day+1)':'go(\'home\')')+'">'+(n<90?'Ngày tiếp theo':'Về lộ trình')+'</button>':''}
  ${dailyGrade()<80?'<button class="primary" onclick="startDaily()">Luyện lại N5</button>':''}
  <button class="secondary" onclick="resumeDaily()">Tiếp tục bài ngày ${n}</button>
  `
}
