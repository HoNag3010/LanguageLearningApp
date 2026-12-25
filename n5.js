// Original practice items. Scores are raw practice results.
function dailyN5(n){
  if(n<=40)return [3,4,5][(n-21)%3]
  if(n<=60)return (n-41)%3
  if(n<=70)return n%2?7:8
  if(n<=80)return 6
  return -1
}
const lexicon=`
学校 がっこう trường_học
大学 だいがく đại_học
学生 がくせい học_sinh
先生 せんせい giáo_viên
教室 きょうしつ lớp_học
図書館 としょかん thư_viện
辞書 じしょ từ_điển
本 ほん sách
新聞 しんぶん báo
手紙 てがみ thư
名前 なまえ tên
日本語 にほんご tiếng_Nhật
英語 えいご tiếng_Anh
外国 がいこく nước_ngoài
友達 ともだち bạn_bè
会社 かいしゃ công_ty
仕事 しごと công_việc
銀行 ぎんこう ngân_hàng
郵便局 ゆうびんきょく bưu_điện
病院 びょういん bệnh_viện
医者 いしゃ bác_sĩ
薬 くすり thuốc
店 みせ cửa_hàng
駅 えき nhà_ga
電車 でんしゃ tàu_điện
自転車 じてんしゃ xe_đạp
道 みち đường
車 くるま ô_tô
公園 こうえん công_viên
出口 でぐち lối_ra
入口 いりぐち lối_vào
右 みぎ phải
左 ひだり trái
北 きた bắc
南 みなみ nam
東 ひがし đông
西 にし tây
上 うえ trên
下 した dưới
前 まえ trước
後ろ うしろ phía_sau
中 なか trong
外 そと ngoài
隣 となり bên_cạnh
家 いえ nhà
部屋 へや phòng
窓 まど cửa_sổ
机 つくえ bàn
時計 とけい đồng_hồ
電話 でんわ điện_thoại
電気 でんき điện
写真 しゃしん ảnh
映画 えいが phim
音楽 おんがく âm_nhạc
旅行 りょこう du_lịch
天気 てんき thời_tiết
空 そら bầu_trời
山 やま núi
川 かわ sông
海 うみ biển
雨 あめ mưa
雪 ゆき tuyết
風 かぜ gió
花 はな hoa
木 き cây
犬 いぬ chó
猫 ねこ mèo
鳥 とり chim
魚 さかな cá
肉 にく thịt
野菜 やさい rau
卵 たまご trứng
牛乳 ぎゅうにゅう sữa
水 みず nước
お茶 おちゃ trà
朝 あさ buổi_sáng
昼 ひる buổi_trưa
夜 よる ban_đêm
午前 ごぜん trước_trưa
午後 ごご sau_trưa
今日 きょう hôm_nay
昨日 きのう hôm_qua
明日 あした ngày_mai
毎日 まいにち mỗi_ngày
今週 こんしゅう tuần_này
先週 せんしゅう tuần_trước
来週 らいしゅう tuần_sau
今年 ことし năm_nay
去年 きょねん năm_ngoái
来年 らいねん năm_sau
時間 じかん thời_gian
半分 はんぶん một_nửa
一人 ひとり một_người
二人 ふたり hai_người
一日 ついたち ngày_mùng_một
二日 ふつか ngày_mùng_hai
四日 よっか ngày_mùng_bốn
七日 なのか ngày_mùng_bảy
十日 とおか ngày_mười
二十日 はつか ngày_hai_mươi
大きい おおきい lớn
小さい ちいさい nhỏ
新しい あたらしい mới
古い ふるい cũ
長い ながい dài
短い みじかい ngắn
高い たかい cao_/_đắt
安い やすい rẻ
多い おおい nhiều
少ない すくない ít
近い ちかい gần
遠い とおい xa
暑い あつい nóng_trời
寒い さむい lạnh_trời
難しい むずかしい khó
易しい やさしい dễ
白い しろい trắng
黒い くろい đen
赤い あかい đỏ
青い あおい xanh_lam
行く いく đi
来る くる đến
帰る かえる về
読む よむ đọc
書く かく viết
見る みる xem
聞く きく nghe
話す はなす nói
食べる たべる ăn
飲む のむ uống
買う かう mua
売る うる bán
休む やすむ nghỉ
会う あう gặp
待つ まつ đợi
入る はいる vào
出る でる ra
開ける あける mở
閉める しめる đóng
立つ たつ đứng
座る すわる ngồi
歩く あるく đi_bộ
走る はしる chạy
泳ぐ およぐ bơi
起きる おきる thức_dậy
寝る ねる ngủ
働く はたらく làm_việc
教える おしえる dạy
習う ならう học
貸す かす cho_mượn
借りる かりる mượn
切る きる cắt
着る きる mặc
洗う あらう rửa
使う つかう sử_dụng
作る つくる làm_ra
持つ もつ cầm
分かる わかる hiểu
忘れる わすれる quên
覚える おぼえる ghi_nhớ
`.trim().split('\n').map(row=>row.split(' ').map(s=>s.replaceAll('_',' ')))

lexicon.push(...extraWords.flatMap(group=>group[1]))
const drills=[
 'Đọc Kanji','Chọn cách viết','Nghĩa của từ','Ngữ cảnh và diễn đạt tương đương',
 'Ngữ pháp','Sắp xếp câu','Đọc và tra thông tin','Nghe hiểu','Phản xạ hội thoại'
]
const bank=drills.map(()=>[])
for(const [i,word] of lexicon.entries()){
  const [jp,kana,vi]=word
  for(const [section,column] of [1,0,2].entries()){
    if(section!==2 && jp===kana)continue
    const alternatives=[]
    for(let offset=1;alternatives.length<8&&offset<lexicon.length;offset++){
      const w=lexicon[(i+offset)%lexicon.length]
      if(w[1]!==kana && w[column]!==word[column] && !alternatives.includes(w[column]) && (section===2 || w[0]!==w[1]))alternatives.push(w[column])
    }
    bank[section].push({prompt:section===1?kana+' · '+vi:jp,correct:word[column],others:alternatives,why:jp+'（'+kana+'）· '+vi})
  }
}
function items(section,rows){
  for(const row of rows.trim().split('\n')){
    const [prompt,answers,why]=row.split('|')
    const [correct,...others]=answers.split('/')
    bank[section].push({prompt,correct,others,why})
  }
}
items(3,`
くらいですから、でんきを（　）。|つけます/けします/しめます/あらいます|Trời tối nên bật đèn. つける là bật thiết bị.
あめですから、（　）をさします。|かさ/くつ/ぼうし/めがね|かさをさす nghĩa là che ô.
あしたはテストです。こんやはにほんごの（　）をします。|べんきょう/さんぽ/りょこう/せんたく|Mai kiểm tra nên tối nay học bài.
このスープはとても（　）です。すこしさましてください。|あつい/さむい/つめたい/うすい|さます là để nguội. Súp đang nóng.
きょうはやすみです。|きょうははたらきません/きょうはねません/きょうはいそがしいです/きょうはげつようびです|Hôm nay nghỉ nên không làm việc.
いまはごごさんじです。|いまは１５じです/いまは１３じです/いまは３じはんです/いまは０じです|Ba giờ chiều tương ứng 15 giờ.
たなかさんはわたしのあねです。|わたしはたなかさんよりわかいです/わたしのほうがとしうえです/わたしたちはおなじとしです/たなかさんはおとうとです|あね là chị gái, nên người nói trẻ hơn.
きのうのつぎのひはいつですか。|きょう/あした/おととい/あさって|Ngày sau hôm qua là hôm nay.
このみせはやすくないです。|このみせはたかいです/このみせはちいさいです/このみせはしずかです/このみせはふるいです|やすくない nghĩa là không rẻ. Chọn câu gần nghĩa nhất.
えきまであるいて５ふんです。|えきはちかいです/えきはとおいです/えきはひろいです/えきはくらいです|Chỉ mất năm phút đi bộ nên ga ở gần.
`)
items(4,`
わたし（　）がくせいです。|は/を/へ/で|は nêu chủ đề, đọc là wa.
にちようび（　）ともだちにあいます。|に/を/で/が|に đánh dấu thời điểm hẹn.
バス（　）がっこうへいきます。|で/を/が/と|で chỉ phương tiện.
このほんはだれ（　）ですか。|の/へ/を/に|の thay cho danh từ bị lược khi hỏi sở hữu.
わたしはパン（　）たべます。|を/へ/で/に|を đứng sau đối tượng của hành động.
へやにねこが（　）。|います/あります/します/なります|います dùng cho người và động vật.
にほんご（　）わかりますか。|が/に/へ/と|が đánh dấu đối tượng hiểu được với わかる.
わたしはいきます。あに（　）いきます。ふたりでいきます。|も/を/で/へ|も bổ sung người cùng thực hiện hành động.
あさ９じ（　）ごご５じまではたらきます。|から/まで/だけ/ごろ|から…まで diễn tả từ…đến.
まいばん１１じ（　）ねます。|ごろ/からの/を/で|ごろ diễn tả thời điểm gần đúng.
これは（　）ほんですか。|どんな/どう/だれ/いくら|どんな đứng trước danh từ để hỏi loại hay tính chất.
あそこは（　）まちです。|しずかな/しずかい/しずかに/しずかの|Tính từ な cần な khi bổ nghĩa danh từ.
きのうはあまり（　）。|さむくなかったです/さむいです/さむくないでした/さむかったです|あまり thường đi với phủ định. Quá khứ phủ định của さむい là さむくなかった.
きのうのてんきは（　）です。|よかった/いいかった/よく/いい|いい có dạng quá khứ bất quy tắc よかった.
きのう、がっこうへ（　）。|いきました/いきます/いくでしょう/いきたいです|きのう là hôm qua. Đuôi ました chỉ quá khứ.
ちょっと（　）ください。|まって/まつ/まちます/まった|待つ chuyển thành 待って khi nhờ ai đợi.
いま、ほんを（　）います。|よんで/よみ/よむ/よって|読む có thể て là 読んで. ています diễn tả đang làm.
ここでしゃしんを（　）もいいですか。|とって/とり/とる/とった|て + もいいですか dùng để xin phép.
ここでたばこを（　）はいけません。|すって/すう/すい/すった|てはいけません diễn tả điều bị cấm.
あしたはやく（　）たいです。|かえり/かえって/かえる/かえった|Thay ます bằng たい để nói mong muốn.
ここに（　）ください。|はいらないで/はいらなく/はいらない/はいりない|ないでください là lời đề nghị đừng làm gì.
ねる（　）はをみがきます。|まえに/あとで/だけ/ながら|Động từ dạng từ điển + 前に nghĩa là trước khi.
ごはんを（　）あとで、さんぽします。|たべた/たべる/たべて/たべます|Thể た + 後で diễn tả sau khi làm.
はるに（　）なります。|あたたかく/あたたかい/あたたかいに/あたたかかった|Tính từ い bỏ い, thêm くなる để chỉ thay đổi.
バスよりでんしゃの（　）がはやいです。|ほう/もの/こと/とき|A より B のほうが… có nghĩa B hơn A.
くだもののなかで、なにが（　）すきですか。|いちばん/もう/まだ/ぜんぜん|いちばん dùng để hỏi thích nhất.
あめです（　）、うちにいます。|から/まで/だけ/しか|から sau lý do nghĩa là vì.
おかねが１００えん（　）ありません。|しか/だけで/ごろ/までに|しか kết hợp phủ định để diễn tả chỉ có.
りんごを（　）ください。|みっつ/さんにん/さんぼん/さんまい|Đếm quả với つ. Ba quả là みっつ.
きってを２（　）かいました。|まい/ひき/にん/だい|枚 dùng cho vật mỏng, phẳng như tem.
えんぴつを１（　）ください。|ぽん/ほん/ぼん/ひき|Vật dài dùng 本. 一本 đọc là いっぽん.
もうひるごはんをたべましたか。いいえ、（　）です。|まだ/もう/よく/いつも|まだです nghĩa là vẫn chưa.
`)
const orders=`
わたしは/にほんごの/ほんを/よみます。|Tôi đọc sách tiếng Nhật.
これは/あにが/かった/かばんです。|Đây là cặp anh trai tôi đã mua.
がっこうへ/いく/まえに/あさごはんをたべます。|Tôi ăn sáng trước khi đi học.
にほんごの/じしょを/かいに/いきます。|Tôi đi mua từ điển tiếng Nhật.
つくえの/うえに/ねこが/います。|Có mèo trên bàn.
わたしは/あたらしい/くるまが/ほしいです。|Tôi muốn một chiếc xe mới.
きのう/かった/ほんを/よみました。|Tôi đã đọc cuốn sách mua hôm qua.
ここから/えきまで/どのくらい/かかりますか。|Từ đây đến ga mất bao lâu?
この/あかい/かさは/だれのですか。|Cái ô đỏ này là của ai?
おんがくを/ききながら/てがみを/かきます。|Tôi viết thư trong lúc nghe nhạc.
ともだちと/いっしょに/えいがを/みませんか。|Bạn đi xem phim cùng bạn bè nhé?
わたしは/ひらがなを/かくことが/できます。|Tôi có thể viết Hiragana.
`.trim().split('\n')
for(const row of orders){
  const [parts,meaning]=row.split('|')
  const [first,second,correct,last]=parts.split('/')
  bank[5].push({prompt:'＿　＿　★　＿',correct,others:[first,second,last],why:parts.replaceAll('/',' ')+' · '+meaning})
}
items(6,`
としょかん　月〜金 ９時〜１８時　土 １０時〜１５時　日 お休み。／土曜日に本を借りたいです。いつ行けますか。|１１時/９時/１６時/１８時|Thứ bảy thư viện chỉ mở từ 10 đến 15 giờ.
バスの時間　駅から学校まで２０分。出発は８時、８時２０分、８時４０分、９時です。／８時５０分までに学校に着きたいです。いちばんおそいバスはどれですか。|８時２０分/８時/８時４０分/９時|Chuyến 8 giờ 20 đến lúc 8 giờ 40. Chuyến kế tiếp đến lúc 9 giờ.
メニュー　カレー６００円　サラダ２００円　お茶０円　ジュース１５０円。／８００円あります。カレーとサラダのほかに何が飲めますか。|お茶/ジュース/どちらも/何も飲めません|Hai món hết 800 yên. Trà miễn phí.
プール　大人５００円　子ども２００円。水曜日は子どもは無料です。／水曜日、大人二人と子ども一人でいくらですか。|１０００円/１２００円/７００円/５００円|Thứ tư trẻ em được miễn phí. Hai người lớn hết 1.000 yên.
明日は山に行きます。朝７時に学校の前に来てください。雨のときは山には行きません。学校で映画を見ます。お弁当は雨のときも持ってきてください。／雨の日に何をしますか。|学校で映画を見ます/山へ行きます/家で休みます/学校で料理をします|雨のとき nêu phương án khi mưa. Hoạt động đổi sang xem phim tại trường.
きのう友だちと駅の近くの店に行きました。赤いシャツは安かったですが、小さかったです。青いシャツは少し高かったです。でも、大きさがよかったから、青いのを買いました。／どうして青いシャツを買いましたか。|大きさがよかったから/安かったから/友だちが買ったから/赤いのが高かったから|大きさがよかった nghĩa là kích cỡ vừa. Câu sau でも giải thích quyết định.
わたしは毎日自転車で学校へ行きます。家から学校まで１５分です。雨の日はバスで行きます。バスは３０分かかります。今日は朝から雨でした。／今日、学校まで何分かかりましたか。|３０分/１５分/４５分/５分|Hôm nay mưa nên đi xe buýt, mất 30 phút.
日曜日、わたしは母といっしょにケーキを作りました。父のたんじょうびだったからです。父はくだものが好きです。（　）、ケーキの上にいちごをたくさんのせました。／（　）に何を入れますか。|それで/でも/しかし/それとも|それで nối nguyên nhân với kết quả. Vì bố thích trái cây nên đặt nhiều dâu lên bánh.
ミンさんへ。あしたの日本語のクラスは２階の教室ではありません。３階の３０１に来てください。時間はいつもと同じです。テストは来週ですから、あしたは辞書を持ってきてください。／あした何がかわりますか。|教室/先生/時間/曜日|Lớp đổi phòng từ tầng hai lên tầng ba. Giờ học giữ nguyên.
わたしの家には犬が二匹います。白い犬は大きくて、黒い犬は小さいです。朝は父が二匹とさんぽします。夜はわたしが黒い犬とだけさんぽします。白い犬はもう年をとっていますから、夜は家でねています。／夜、だれがさんぽしますか。|わたしと黒い犬/父と白い犬/父と犬二匹/わたしと白い犬|だけ giới hạn đối tượng. Buổi tối người kể chỉ dắt chó đen.
`)
items(8,`
いってきます。|いってらっしゃい/ただいま/いただきます|Đáp lời người vừa chào để ra ngoài.
ただいま。|おかえりなさい/おやすみなさい/はじめまして|Chào người trở về nhà.
ありがとうございます。|どういたしまして/いただきます/いってきます|Đáp lời cảm ơn.
お先に失礼します。|お疲れさまでした/いただきます/いらっしゃいませ|Đáp lời đồng nghiệp xin phép về trước.
もう一度言ってください。|はい、わかりました/いいえ、まだです/こちらこそ|Người kia nhờ bạn nhắc lại.
すみません、今何時ですか。|三時半です/三時間です/三人です|何時 hỏi giờ trên đồng hồ. 三時間 là khoảng thời gian ba tiếng.
このかばん、いくらですか。|二千円です/二つです/二時です|いくら hỏi giá tiền.
いっしょに昼ごはんを食べませんか。|いいですね/ごちそうさまでした/おかえりなさい|ませんか là lời mời. いいですね thể hiện đồng ý.
どのぐらい日本語を勉強しましたか。|三か月です/三月です/三時です|どのぐらい hỏi khoảng thời gian. 三か月 là ba tháng.
すみません、ここに座ってもいいですか。|ええ、どうぞ/はい、座りました/こちらこそ|Đáp lại lời xin phép ngồi.
このペンはだれのですか。|わたしのです/あそこです/きのうです|だれの hỏi chủ sở hữu.
お元気ですか。|はい、おかげさまで/はい、そうします/はい、おねがいします|おかげさまで là cách đáp lịch sự khi được hỏi thăm.
`)
for(const d of course.slice(60,70)){
  const {prompt,options:[correct,...others]}=d.detail
  bank[7].push({prompt,correct,others,audio:d.cards.map(c=>c.jp).join(' '),why:d.cards.map(c=>c.vi).join(' ')})
}
extendN5()
const n5Items=bank.flatMap((group,s)=>group.map((item,i)=>Object.assign(item,{s,id:s+'-'+i})))
let runN5=[],posN5=0
function beginN5(s){
  dailyRun=false
  n5View=''
  const history=state.n5||{}
  const sample=(group,n)=>shuffle(group).sort((a,b)=>Number(history[a.id]===true)-Number(history[b.id]===true)).slice(0,n)
  const selected=s===-1?bank.flatMap(g=>sample(g,3)):sample(s===-2?n5Items.filter(t=>history[t.id]===false):bank[s],10)
  launchN5(selected)
}
function launchN5(selected){
  n5View=''
  runN5=selected.map(t=>({...t,choices:shuffle([t.correct,...shuffle(t.others).slice(0,3)])}))
  posN5=0
  mode=4
  render()
  window.scrollTo(0,0)
}
function answerN5(i){
  const item=runN5[posN5]
  if(item.answer!==undefined)return
  item.answer=item.choices[i]
  state.n5??={}
  state.n5[item.id]=item.answer===item.correct
  if(dailyRun && runN5.every(t=>t.answer!==undefined)){
    const best=state.path.dailyBest??={}
    best[day.day]=Math.max(best[day.day]??0,dailyGrade())
    checkDailyUnlock()
  }
  render()
}
function renderN5(){
  if(n5View==='exam'){
    app.innerHTML=mockPage()
    if(state.exam.until){
      examTimer=setInterval(tickExam,1000)
      tickExam()
    }
    return
  }
  if(n5View){app.innerHTML=referencePage();return}
  const record=state.n5||{}
  const wrong=n5Items.filter(t=>record[t.id]===false)
  const count=group=>group.filter(t=>record[t.id]===true).length
  if(!runN5.length){
    app.innerHTML=`<h1>Luyện JLPT N5</h1>
    <div class="journey"><h2>${count(n5Items)} / ${n5Items.length} câu đúng</h2>
    <p>Tính theo lần trả lời gần nhất của từng câu.</p>
    <progress value="${count(n5Items)}" max="${n5Items.length}"></progress>
    <div class="actions"><button class="primary" onclick="beginN5(-1)">Luyện tổng hợp · 27 câu</button>
    ${wrong.length?`<button class="secondary" onclick="beginN5(-2)">Ôn câu sai · ${wrong.length}</button>`:''}</div></div>
    ${examMenu()}<section class="days"><h2>Chọn kỹ năng</h2><p>Mỗi lượt tối đa 10 câu, ưu tiên câu chưa làm đúng. Điểm luyện tập không quy đổi sang điểm JLPT.</p>
    ${drills.map((name,i)=>`<button class="lesson" onclick="beginN5(${i})"><span class="tile">${i+1}</span>${name}<small>${count(bank[i])} / ${bank[i].length}</small></button>`).join('')}</section>`
    return
  }
  const t=runN5[posN5]
  const backBtn=dailyRun?'<button class="return" onclick="resumeDaily()">‹ Về bài ngày '+day.day+'</button>':'<button class="return" onclick="show(4)">‹ Luyện N5</button>'
  if(!t){
    app.innerHTML=backBtn+`<section class="panel"><h2>Đúng ${runN5.filter(x=>x.answer===x.correct).length} / ${runN5.length} câu</h2>
    ${bank.map((_,i)=>{const group=runN5.filter(x=>x.s===i);return group.length?`<p>${drills[i]} · ${count(group)} / ${group.length}</p>`:''}).join('')}
    ${dailyRun?dailyResult():wrong.length?'<button class="primary" onclick="beginN5(-2)">Ôn câu sai</button>':''}<button onclick="show(4)">Chọn kỹ năng</button></section>`
    return
  }
  const done=t.answer!==undefined
  const sound=t.audio||(t.s===8?t.prompt:'')
  const word=dailyRun&&t.s===2?lexicon[Number(t.id.split('-')[1])]:null
  const prompt=word&&word[0]!==word[1]?`<ruby>${word[0]}<rt>${word[1]}</rt></ruby>`:t.s===8?'Nghe và chọn lời đáp phù hợp':t.prompt.replace('／','<br><br>')
  app.innerHTML=backBtn+`<h1>${drills[t.s]}</h1><section class="panel">
    <p>Câu ${posN5+1} / ${runN5.length}</p>
    <progress max="${runN5.length}" value="${posN5+1}"></progress>
    ${t.s===5?'<p>Sắp xếp bốn cụm thành câu rồi chọn cụm ở vị trí ★.</p>':''}
    <div class="n5text" lang="ja">${prompt}</div>${word?roma(word[1])+audioBtn(word[1]):''}
    ${sound?audioBtn(sound)+`<details><summary>Xem lời thoại</summary><p lang="ja">${sound}</p></details>`:''}
    <div class="options">${t.choices.map((v,i)=>`<button class="secondary ${done?(v===t.correct?'good':v===t.answer?'bad':''):''}" onclick="answerN5(${i})">${v}</button>`).join('')}</div>
    ${done?`<h2>${t.answer===t.correct?'Chính xác!':'Đáp án đúng là '+t.correct}</h2><p>${t.why}</p>
    <button class="primary" onclick="posN5++;render();window.scrollTo(0,0)">${posN5+1===runN5.length?'Kết quả':'Câu tiếp theo'}</button>`:''}</section>`
}
