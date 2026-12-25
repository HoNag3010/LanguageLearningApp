const extraWords=`
Con người|私 わたし tôi;私たち わたしたち chúng tôi;僕 ぼく tôi (nam);あなた bạn;彼 かれ anh ấy;彼女 かのじょ cô ấy;皆さん みなさん mọi người;誰 だれ ai;人 ひと người;男 おとこ nam giới;女 おんな nữ giới;男の子 おとこのこ bé trai;女の子 おんなのこ bé gái;大人 おとな người lớn;子供 こども trẻ em;赤ちゃん あかちゃん em bé;方 かた vị (kính ngữ);外国人 がいこくじん người nước ngoài;日本人 にほんじん người Nhật;友人 ゆうじん bạn hữu
Gia đình|家族 かぞく gia đình;両親 りょうしん cha mẹ;父 ちち bố tôi;母 はは mẹ tôi;お父さん おとうさん bố;お母さん おかあさん mẹ;兄 あに anh trai tôi;姉 あね chị gái tôi;弟 おとうと em trai;妹 いもうと em gái;兄弟 きょうだい anh chị em;お兄さん おにいさん anh trai;お姉さん おねえさん chị gái;祖父 そふ ông tôi;祖母 そぼ bà tôi;おじいさん ông;おばあさん bà;おじさん chú;おばさん cô;夫 おっと chồng tôi;妻 つま vợ tôi;奥さん おくさん vợ người khác;息子 むすこ con trai;娘 むすめ con gái
Số đếm|零 れい số không;一 いち một;二 に hai;三 さん ba;四 よん bốn;五 ご năm;六 ろく sáu;七 なな bảy;八 はち tám;九 きゅう chín;十 じゅう mười;百 ひゃく trăm;千 せん nghìn;万 まん vạn;円 えん yên;一つ ひとつ một cái;二つ ふたつ hai cái;三つ みっつ ba cái;四つ よっつ bốn cái;五つ いつつ năm cái;六つ むっつ sáu cái;七つ ななつ bảy cái;八つ やっつ tám cái;九つ ここのつ chín cái;とお mười cái;いくつ bao nhiêu cái;いくら giá bao nhiêu
Lịch|月曜日 げつようび thứ hai;火曜日 かようび thứ ba;水曜日 すいようび thứ tư;木曜日 もくようび thứ năm;金曜日 きんようび thứ sáu;土曜日 どようび thứ bảy;日曜日 にちようび chủ nhật;何曜日 なんようび thứ mấy;三日 みっか mùng ba;五日 いつか mùng năm;六日 むいか mùng sáu;八日 ようか mùng tám;九日 ここのか mùng chín;十四日 じゅうよっか ngày mười bốn;二十四日 にじゅうよっか ngày hai mươi tư;何日 なんにち ngày mấy;何月 なんがつ tháng mấy;今月 こんげつ tháng này;先月 せんげつ tháng trước;来月 らいげつ tháng tới;誕生日 たんじょうび sinh nhật;休み やすみ ngày nghỉ;週末 しゅうまつ cuối tuần
Thời điểm|今 いま bây giờ;今朝 けさ sáng nay;今晩 こんばん tối nay;夕方 ゆうがた chiều tối;晩 ばん buổi tối;毎朝 まいあさ mỗi sáng;毎晩 まいばん mỗi tối;毎週 まいしゅう hằng tuần;毎月 まいつき hằng tháng;毎年 まいとし hằng năm;おととい hôm kia;あさって ngày kia;ゆうべ tối qua;再来週 さらいしゅう tuần sau nữa;再来年 さらいねん năm sau nữa;先 さき trước tiên;後 あと sau đó;時 とき lúc;何時 なんじ mấy giờ;何分 なんぷん mấy phút;一時間 いちじかん một giờ đồng hồ;半 はん rưỡi;春 はる mùa xuân;夏 なつ mùa hè;秋 あき mùa thu;冬 ふゆ mùa đông;夏休み なつやすみ nghỉ hè;冬休み ふゆやすみ nghỉ đông
Chỉ định|これ cái này;それ cái đó;あれ cái kia;どれ cái nào;この này (trước danh từ);その đó (trước danh từ);あの kia (trước danh từ);どの nào (trước danh từ);ここ nơi này;そこ nơi đó;あそこ đằng kia;どこ ở đâu;こちら phía này;そちら phía đó;あちら phía kia;どちら phía nào;こっち bên này;そっち bên đó;あっち bên kia;どっち bên nào;こんな như thế này;そんな như thế đó;どんな loại nào;何 なに cái gì;いつ khi nào;どう thế nào;どうして tại sao;どうやって bằng cách nào;どのくらい bao lâu;どなた vị nào
Trường lớp|小学校 しょうがっこう trường tiểu học;中学校 ちゅうがっこう trường cấp hai;高校 こうこう trường cấp ba;大学生 だいがくせい sinh viên;生徒 せいと học trò;留学生 りゅうがくせい du học sinh;授業 じゅぎょう giờ học;宿題 しゅくだい bài tập về nhà;試験 しけん kỳ thi;問題 もんだい câu hỏi;答え こたえ đáp án;質問 しつもん câu hỏi cần giải đáp;勉強 べんきょう việc học;練習 れんしゅう luyện tập;漢字 かんじ chữ Hán;平仮名 ひらがな chữ Hiragana;片仮名 かたかな chữ Katakana;字 じ chữ;言葉 ことば từ ngữ;文章 ぶんしょう đoạn văn;意味 いみ ý nghĩa;作文 さくぶん bài văn;教科書 きょうかしょ sách giáo khoa;紙 かみ giấy;鉛筆 えんぴつ bút chì;消しゴム けしごむ tẩy;万年筆 まんねんひつ bút máy;雑誌 ざっし tạp chí;地図 ちず bản đồ;絵 え tranh
Trong nhà|玄関 げんかん lối vào nhà;台所 だいどころ bếp;庭 にわ sân vườn;階段 かいだん cầu thang;お風呂 おふろ bồn tắm;お手洗い おてあらい nhà vệ sinh;居間 いま phòng khách;建物 たてもの tòa nhà;門 もん cổng;戸 と cánh cửa;椅子 いす ghế;布団 ふとん chăn đệm;本棚 ほんだな giá sách;冷蔵庫 れいぞうこ tủ lạnh;洗濯機 せんたくき máy giặt;鍵 かぎ chìa khóa;箱 はこ hộp;袋 ふくろ túi đựng;傘 かさ ô;石鹸 せっけん xà phòng;歯ブラシ はぶらし bàn chải răng;鏡 かがみ gương;花瓶 かびん bình hoa;灰皿 はいざら gạt tàn;物 もの đồ vật;荷物 にもつ hành lý
Phố xá|町 まち thị trấn;村 むら làng;国 くに quốc gia;日本 にほん Nhật Bản;東京 とうきょう Tokyo;京都 きょうと Kyoto;大阪 おおさか Osaka;交差点 こうさてん giao lộ;信号 しんごう đèn giao thông;橋 はし cầu;角 かど góc đường;通り とおり phố;近く ちかく vùng gần;向こう むこう phía đối diện;横 よこ bên hông;間 あいだ khoảng giữa;側 そば bên cạnh;地下 ちか dưới đất;地下鉄 ちかてつ tàu điện ngầm;空港 くうこう sân bay;飛行機 ひこうき máy bay;船 ふね thuyền;自動車 じどうしゃ xe hơi;切符 きっぷ vé;駅前 えきまえ trước ga;交番 こうばん đồn cảnh sát nhỏ;警官 けいかん cảnh sát;大使館 たいしかん đại sứ quán;映画館 えいがかん rạp phim;食堂 しょくどう nhà ăn;喫茶店 きっさてん quán cà phê;本屋 ほんや hiệu sách;八百屋 やおや hàng rau;花屋 はなや tiệm hoa;会社員 かいしゃいん nhân viên công ty
Ăn uống|ご飯 ごはん cơm;朝ご飯 あさごはん bữa sáng;昼ご飯 ひるごはん bữa trưa;晩ご飯 ばんごはん bữa tối;食べ物 たべもの thức ăn;飲み物 のみもの đồ uống;果物 くだもの trái cây;牛肉 ぎゅうにく thịt bò;豚肉 ぶたにく thịt lợn;鶏肉 とりにく thịt gà;米 こめ gạo;砂糖 さとう đường ăn;塩 しお muối;醤油 しょうゆ nước tương;料理 りょうり món ăn;お弁当 おべんとう cơm hộp;お菓子 おかし bánh kẹo;紅茶 こうちゃ trà đen;お酒 おさけ rượu;お湯 おゆ nước nóng;皿 さら đĩa;茶碗 ちゃわん bát cơm;箸 はし đũa;瓶 びん chai;寿司 すし sushi;刺身 さしみ cá sống thái lát;そば mì kiều mạch;うどん mì udon;おにぎり cơm nắm;りんご táo;みかん quýt;いちご dâu tây;すいか dưa hấu;たまねぎ hành tây;じゃがいも khoai tây
Cơ thể|体 からだ cơ thể;頭 あたま đầu;顔 かお mặt;髪 かみ tóc;目 め mắt;耳 みみ tai;鼻 はな mũi;口 くち miệng;歯 は răng;首 くび cổ;手 て tay;足 あし chân;指 ゆび ngón tay;背 せ chiều cao;お腹 おなか bụng;声 こえ giọng nói;病気 びょうき bệnh;風邪 かぜ cảm lạnh;熱 ねつ cơn sốt;痛い いたい đau;元気 げんき khỏe;大丈夫 だいじょうぶ ổn;丈夫 じょうぶ bền chắc;疲れる つかれる mệt;眠い ねむい buồn ngủ;歯医者 はいしゃ nha sĩ
Mua sắm|お金 おかね tiền;財布 さいふ ví;買い物 かいもの mua sắm;値段 ねだん giá tiền;お釣り おつり tiền thừa;切手 きって tem;葉書 はがき bưu thiếp;封筒 ふうとう phong bì;服 ふく quần áo;洋服 ようふく quần áo kiểu Tây;着物 きもの kimono;上着 うわぎ áo khoác ngoài;靴 くつ giày;靴下 くつした tất;帽子 ぼうし mũ;眼鏡 めがね kính;鞄 かばん cặp;色 いろ màu sắc;赤 あか màu đỏ;青 あお màu xanh lam;白 しろ màu trắng;黒 くろ màu đen;黄色 きいろ màu vàng;緑 みどり xanh lá;茶色 ちゃいろ màu nâu
Thiên nhiên|晴れ はれ trời nắng;曇り くもり trời nhiều mây;雲 くも mây;池 いけ ao;湖 みずうみ hồ;石 いし đá;土 つち đất;火 ひ lửa;月 つき mặt trăng;星 ほし sao;日 ひ ngày;動物 どうぶつ động vật;牛 うし bò;馬 うま ngựa;豚 ぶた lợn;桜 さくら hoa anh đào;公園前 こうえんまえ trước công viên;景色 けしき phong cảnh;散歩 さんぽ đi dạo;音 おと âm thanh;歌 うた bài hát;趣味 しゅみ sở thích;映画好き えいがずき người mê phim
Tính từ|良い いい tốt;悪い わるい xấu;低い ひくい thấp;太い ふとい to dày;細い ほそい mảnh;広い ひろい rộng;狭い せまい hẹp;重い おもい nặng;軽い かるい nhẹ;厚い あつい dày;薄い うすい mỏng;熱い あつい nóng (vật);冷たい つめたい lạnh (vật);暖かい あたたかい ấm áp;涼しい すずしい mát mẻ;明るい あかるい sáng;暗い くらい tối;早い はやい sớm;速い はやい nhanh;遅い おそい chậm;強い つよい mạnh;弱い よわい yếu;丸い まるい tròn;黄色い きいろい vàng;甘い あまい ngọt;辛い からい cay;おいしい ngon;まずい dở;汚い きたない bẩn;かわいい dễ thương;うるさい ồn ào;危ない あぶない nguy hiểm;忙しい いそがしい bận;面白い おもしろい thú vị;楽しい たのしい vui;つまらない nhàm chán;欲しい ほしい mong có;優しい やさしい dịu dàng;難しさ むずかしさ độ khó;うれしい vui mừng;悲しい かなしい buồn;怖い こわい đáng sợ;若い わかい trẻ;すごい tuyệt;ない không có
Tính chất|好き すき thích;大好き だいすき rất thích;嫌い きらい ghét;上手 じょうず giỏi;下手 へた kém;親切 しんせつ tốt bụng;静か しずか yên tĩnh;にぎやか nhộn nhịp;きれい đẹp và sạch;有名 ゆうめい nổi tiếng;便利 べんり tiện lợi;不便 ふべん bất tiện;簡単 かんたん đơn giản;暇 ひま rảnh;大切 たいせつ quan trọng;大変 たいへん vất vả;同じ おなじ giống nhau;いろいろ nhiều loại;立派 りっぱ tuyệt vời;結構 けっこう đủ rồi;残念 ざんねん đáng tiếc;本当 ほんとう sự thật;一緒 いっしょ cùng nhau;全部 ぜんぶ toàn bộ
Động từ sinh hoạt|ある tồn tại (vật);いる tồn tại (người);する làm;なる trở thành;できる có thể;浴びる あびる tắm vòi sen;磨く みがく đánh bóng;脱ぐ ぬぐ cởi;履く はく mang giày;かぶる đội mũ;かける đeo kính;着替える きがえる thay đồ;出かける でかける ra ngoài;掃除する そうじする dọn dẹp;洗濯する せんたくする giặt đồ;入れる いれる cho vào;出す だす lấy ra;置く おく đặt;取る とる lấy;撮る とる chụp ảnh;つける bật;消す けす tắt;開く あく mở ra;閉まる しまる đóng lại;始まる はじまる bắt đầu;終わる おわる kết thúc;住む すむ cư trú;要る いる cần;遊ぶ あそぶ chơi;歌う うたう hát;弾く ひく chơi nhạc cụ dây;踊る おどる nhảy múa;作り方 つくりかた cách làm;並べる ならべる xếp đồ;並ぶ ならぶ xếp hàng;押す おす đẩy;引く ひく kéo;消える きえる biến mất;咲く さく nở hoa;降る ふる rơi (mưa tuyết);吹く ふく thổi
Động từ giao tiếp|言う いう nói ra;呼ぶ よぶ gọi;答える こたえる trả lời;見せる みせる cho xem;頼む たのむ nhờ;送る おくる gửi;渡す わたす trao;返す かえす trả lại;あげる cho;もらう nhận;くれる cho mình;知る しる biết;思う おもう nghĩ;考える かんがえる suy nghĩ;探す さがす tìm;見つける みつける tìm thấy;違う ちがう khác;困る こまる gặp khó;手伝う てつだう giúp;結婚する けっこんする kết hôn;コピーする sao chép;読む人 よむひと người đọc;勤める つとめる làm tại;乗る のる lên xe;降りる おりる xuống xe;曲がる まがる rẽ;渡る わたる băng qua;止まる とまる dừng;着く つく đến nơi;上る のぼる đi lên;飛ぶ とぶ bay;通る とおる đi qua;急ぐ いそぐ vội;持って行く もっていく mang đi;持って来る もってくる mang tới;掛かる かかる tốn thời gian;晴れる はれる trời quang;曇る くもる trời chuyển mây;太る ふとる béo lên;やせる gầy đi
Trạng từ|とても rất;もっと hơn nữa;少し すこし một ít;ちょっと một chút;たくさん nhiều lắm;あまり không mấy;全然 ぜんぜん hoàn toàn không;よく thường xuyên;いつも luôn luôn;時々 ときどき thỉnh thoảng;たいてい thường thì;たぶん có lẽ;もう đã rồi;まだ vẫn chưa;すぐ ngay;ゆっくり chậm rãi;だんだん dần dần;はじめて lần đầu;初めに はじめに đầu tiên;次 つぎ tiếp theo;最後 さいご cuối cùng;もう一度 もういちど thêm một lần;一番 いちばん nhất;ちょうど vừa đúng;まっすぐ thẳng;また lần nữa;もちろん tất nhiên;どうぞ xin mời;どうも cảm ơn;なぜ tại sao;こう như thế này;そう như thế;そして và rồi;それから sau đó;でも nhưng;しかし tuy nhiên;だから vì vậy;じゃあ vậy thì;それでは thế thì;ほか cái khác;何か なにか thứ gì đó;誰か だれか ai đó;どこか nơi nào đó;何も なにも không gì;みんな tất cả
Chào hỏi|はい vâng;いいえ không;おはよう chào buổi sáng;こんにちは xin chào;こんばんは chào buổi tối;おやすみ chúc ngủ ngon;さようなら tạm biệt;ありがとう cảm ơn;すみません xin lỗi;ごめんなさい xin lỗi vì sai sót;お願いします おねがいします làm ơn;いただきます xin mời dùng bữa;ごちそうさまでした cảm ơn sau bữa ăn;いってきます tôi đi đây;いってらっしゃい đi nhé;ただいま tôi về rồi;おかえりなさい mừng về nhà;はじめまして rất vui làm quen;よろしくお願いします よろしくおねがいします mong được giúp đỡ;どういたしまして không có chi;いらっしゃいませ chào quý khách;もしもし a lô;失礼します しつれいします xin phép;お元気ですか おげんきですか bạn khỏe không
Katakana|アパート căn hộ;エレベーター thang máy;エアコン điều hòa;テレビ tivi;ラジオ đài;カメラ máy ảnh;パソコン máy tính cá nhân;コンピューター máy tính;テーブル bàn ăn;ベッド giường;ドア cửa ra vào;シャワー vòi sen;トイレ phòng vệ sinh;ストーブ lò sưởi;カレンダー lịch;マッチ diêm;ペン bút;ボールペン bút bi;ノート vở;テスト bài kiểm tra;クラス lớp;ページ trang;ニュース tin tức;テープ băng ghi âm;レコード đĩa nhạc;ギター đàn ghi ta;ピアノ đàn piano;スポーツ thể thao;テニス quần vợt;サッカー bóng đá;プール bể bơi;バス xe buýt;タクシー taxi;ホテル khách sạn;デパート bách hóa;スーパー siêu thị;コンビニ cửa hàng tiện lợi;レストラン nhà hàng;ポスト hòm thư;チケット vé vào cửa;パーティー bữa tiệc;プレゼント quà tặng;シャツ áo sơ mi;ズボン quần dài;スカート váy;セーター áo len;コート áo khoác;ネクタイ cà vạt;ハンカチ khăn tay;スリッパ dép đi trong nhà;ボタン nút;ポケット túi áo;バッグ túi xách;パン bánh mì;バター bơ;チーズ phô mai;カレー cà ri;スープ súp;サラダ rau trộn;ケーキ bánh kem;コーヒー cà phê;ジュース nước ép;ビール bia;ミルク sữa;コップ cốc;カップ tách;スプーン thìa;フォーク nĩa;ナイフ dao;バナナ chuối;アイスクリーム kem;チョコレート sô cô la;ラーメン mì ramen;サンドイッチ bánh mì kẹp;ペット thú cưng;メール thư điện tử;インターネット mạng internet;スマホ điện thoại thông minh
`.trim().split('\n').map(line=>{
  const [name,words]=line.split('|')
  return [name,words.split(';').map(entry=>{
    const [jp,...parts]=entry.split(' ')
    const kana=/[一-龯]/.test(jp)?parts.shift():jp
    return [jp,kana,parts.join(' ')]
  })]
})
function extendN5(){
items(4,`
わたしはベトナムじん（　）。|です/あります/います/します|Danh từ + です tạo câu khẳng định lịch sự.
あのひとはせんせい（　）。がくせいです。|ではありません/くないです/しません/いません|Danh từ + ではありません để phủ định.
きのうはにちようび（　）。|でした/ました/かったです/ですか|Quá khứ khẳng định danh từ dùng でした.
あのひとはだれです（　）。|か/を/が/に|か cuối câu tạo câu hỏi.
わたしはパン（　）たまごをたべました。|と/が/に/で|と nối hai danh từ trong danh sách đầy đủ.
つくえのうえにほん（　）ノートなどがあります。|や/を/へ/の|や…など liệt kê một vài ví dụ.
きょうしつ（　）つくえがよっつあります。|に/で/へ/を|に chỉ nơi đồ vật tồn tại. で dùng cho hành động.
こうえん（　）テニスをしました。|で/に/を/が|で chỉ nơi diễn ra hoạt động.
あしたともだち（　）てがみをおくります。|に/を/で/が|に đánh dấu người nhận.
まいあさ、はし（　）わたります。|を/が/の/と|を cũng đánh dấu nơi di chuyển qua.
がっこう（　）べんきょうしにいきます。|へ/を/で/が|へ đọc là e, chỉ hướng đến.
このかばんは（　）ですか。５００えんです。|いくら/いくつ/どこ/いつ|いくら hỏi giá tiền.
きょうはどこ（　）いきません。|へも/にだけ/までの/からの|どこへも + phủ định nghĩa là không đi đâu cả.
かばんのなかに（　）ありますか。|なにか/だれも/どこも/いつもに|何か là một thứ gì đó. あります dùng cho đồ vật.
これはわたしのペンです。（　）もわたしのです。|それ/その/どの/どんな|それ đứng độc lập. その phải đi kèm danh từ.
このくつは（　）たかいです。|とても/あまり/ぜんぜん/しか|とても nhấn mạnh mức độ trong câu khẳng định.
このへやはひろく（　）、あかるいです。|て/で/に/の|Tính từ い đổi thành くて khi nối hai đặc điểm.
このまちはしずか（　）、きれいです。|で/くて/な/を|Tính từ な dùng で để nối với đặc điểm tiếp theo.
もうすこし（　）はなしてください。|しずかに/しずかな/しずかの/しずかく|Tính từ な + に bổ nghĩa cho động từ.
きのうのパーティーは（　）。|たのしくなかったです/たのしくないでした/たのしいでした/たのしです|Quá khứ phủ định tính từ い dùng くなかったです.
あたらしいじてんしゃ（　）ほしいです。|が/で/へ/の|Danh từ + がほしい diễn tả muốn có một vật.
いっしょにえいがを（　）か。|みません/みて/みるたい/みましょうに|ませんか là cách mời lịch sự.
さあ、いっしょに（　）。|かえりましょう/かえってたい/かえるます/かえったです|ましょう dùng để rủ cùng làm.
デパートへくつを（　）にいきます。|かい/かう/かって/かった|Bỏ ます rồi thêm に行く để nói mục đích di chuyển.
あさごはんをたべて（　）、はをみがきます。|から/まで/だけ/より|てから nhấn mạnh việc sau xảy ra sau khi việc trước kết thúc.
ごはんを（　）、おちゃをのみました。|たべて/たべます/たべたの/たべるに|Thể て nối các hành động liên tiếp.
きのう、なにも（　）。|たべませんでした/たべます/たべました/たべたいです|何も + phủ định nghĩa là không gì cả.
このへやでくつを（　）ください。|ぬいで/ぬぎて/ぬぐて/ぬって|脱ぐ đổi đuôi ぐ thành いで.
えきまで（　）ください。|いって/いいて/いくて/いきて|行く là ngoại lệ, thể て là 行って.
あした、ここに（　）ください。|きて/くて/こて/きって|来る là động từ bất quy tắc, thể て là 来て.
あしたはがっこうへ（　）つもりです。|いく/いきます/いって/いき|Dạng từ điển + つもりです nói dự định.
おんがくを（　）ながら、そうじをします。|きき/きく/きいて/きいた|Bỏ ます rồi thêm ながら để diễn tả hai việc cùng lúc.
にほんごを（　）ことができます。|はなす/はなして/はなし/はなします|Động từ dạng từ điển + ことができる diễn tả khả năng.
わたしはほんを（　）のがすきです。|よむ/よんで/よみ/よみます|の danh từ hóa hành động trước が好き.
これはきのうわたしが（　）ほんです。|かった/かいました/かって/かい|Thể thông thường đứng trước danh từ để bổ nghĩa. 昨日 gợi quá khứ.
こどもの（　）、よくかわでおよぎました。|とき/まで/より/あとでに|Danh từ + のとき chỉ thời điểm.
ひとつ（　）ください。ふたつはいりません。|だけ/しか/ごろ/までに|だけ giới hạn số lượng. Người nói chỉ muốn một cái.
いぬとねこと（　）がすきですか。|どちら/だれ/いつ/いくら|どちら dùng khi chọn giữa hai đối tượng.
ひとつ１００えんです。ふたつ（　）２００えんです。|で/へ/に/を|で dùng để nói giá cho một nhóm đồ vật.
バスで３０ぷん（　）かかります。|ぐらい/ごろ/しか/に|ぐらい chỉ khoảng thời gian, ごろ chỉ thời điểm.
いっしゅうかん（　）にかいテニスをします。|に/を/での/と|Khoảng thời gian + に + số lần để chỉ tần suất.
きのうのテストはむずかしかったです（　）、おもしろかったです。|が/を/へ/に|が nối hai ý tương phản.
がっこうは９じに（　）。|はじまります/はじめます/はじまりを/はじめてに|始まる là tự động từ. Trường bắt đầu hoạt động lúc chín giờ.
まどが（　）います。|あいて/あけて/あきて/あくて|開いている mô tả trạng thái cửa đang mở.
かぜですから、きょうは（　）ほうがいいです。|やすんだ/やすみます/やすんで/やすみ|Thể た + ほうがいい dùng để khuyên nên làm.
あしたまでにしゅくだいを（　）なりません。|しなければ/しないで/しても/するに|なければなりません diễn tả nghĩa vụ.
きょうはやすみです。はやくおき（　）いいです。|なくても/ないでに/なかった/ませんでに|なくてもいい diễn tả không cần làm gì.
そのあかい（　）をください。|の/に/が/へ|の thay cho danh từ được hiểu trong ngữ cảnh.
`)
items(3,`
さむいですから、まどを（　）ください。|しめて/あいて/きいて/よんで|Trời lạnh nên đóng cửa sổ.
てがみを（　）にいれました。|ふうとう/ぼうし/くつ/さら|Phong bì dùng để đựng thư.
あさ、はを（　）。|みがきます/いれます/はきます/のります|歯を磨く là đánh răng.
あしたはあにのたんじょうびです。（　）をかいます。|プレゼント/しつもん/てんき/じかん|プレゼント là quà tặng.
のどがかわきました。みずを（　）。|のみます/たべます/みます/ききます|Khát nước nên uống nước.
このへやはひろいです。|このへやはせまくないです/このへやはくらいです/このへやはたかいです/このへやはせまいです|広い là rộng. 狭くない là không chật.
きのうはもくようびでした。|きょうはきんようびです/きょうはどようびです/きょうはにちようびです/きょうはすいようびです|Sau thứ năm là thứ sáu.
ちちはははよりせがたかいです。|はははちちよりせがひくいです/ははのほうがたかいです/ふたりはおなじです/ちちはせがひくいです|Bố cao hơn mẹ tức mẹ thấp hơn bố.
`)
items(6,`
本を返す日は金曜日です。金曜日に来られない人は、木曜日までに返してください。土曜日は図書館が休みです。／金曜日に来られません。いつ返しますか。|木曜日まで/土曜日/日曜日/来週の月曜日|木曜日まで là hạn cuối vào thứ năm.
お知らせ　午前のバスは毎時１０分と４０分に出ます。午後は毎時２０分だけです。／午後１時に着きました。次のバスはいつですか。|１３時２０分/１３時１０分/１３時４０分/１４時１０分|Buổi chiều chỉ chạy vào phút 20 mỗi giờ.
先月から、わたしは朝、駅まで歩いています。前は父の車で行きました。車では五分ですが、歩くと二十分かかります。少し早く家を出ますから、電車は前と同じです。歩くとき、川の近くで花を見たり、鳥の声を聞いたりします。朝のさんぽが今はとても楽しみです。／今、前と同じものは何ですか。|乗る電車/駅までの時間/家を出る時間/駅までの行き方|電車は前と同じです cho biết chuyến tàu vẫn như trước.
日曜日に友だちと料理を作ります。わたしの家の台所は小さいので、友だちの家で作ります。友だちは魚と野菜を買います。わたしは飲み物を買って、家から大きいお皿を二枚持って行きます。前に料理を作ったとき、友だちの家には小さいお皿しかありませんでした。／どうしてお皿を持って行きますか。|友だちの家に大きいお皿がないから/野菜がないから/台所が広いから/お皿が安いから|小さいお皿しかありませんでした nghĩa là chỉ có đĩa nhỏ.
`)
}
const cloze=[
 ['わたしは去年、日本に（１）。今は東京（２）住んでいます。毎朝、駅まで（３）、電車に乗ります。学校は遠いです。（４）、毎日楽しいです。',[
 ['来ました/来ます/来ません/来て','去年 cần quá khứ.'],['に/を/へ/が','住む dùng に chỉ nơi cư trú.'],['歩いて/歩きます/歩くに/歩きの','Thể て nối hai hành động.'],['でも/それで/ではない/まで','Xa nhưng vẫn vui.']]],
 ['きのうは日曜日（１）。妹と公園に（２）。公園には花（３）たくさんありました。とてもきれいでした（４）、写真を撮りました。',[
 ['でした/です/ます/します','Danh từ quá khứ dùng でした.'],['行きました/行きます/行くに/行きたい','Đang kể việc hôm qua.'],['が/を/へ/で','が đánh dấu vật tồn tại.'],['から/まで/を/より','Vì đẹp nên chụp ảnh.']]]
]
const soundTasks=`
図書館へ行く前に、銀行でお金をおろしてください。|まずどこへ行きますか。|銀行/図書館/学校/家|Trước khi đến thư viện cần tới ngân hàng.
コーヒーを二つください。あ、すみません。一つは紅茶にしてください。|何を出しますか。|コーヒーと紅茶/コーヒー二つ/紅茶二つ/水と紅茶|Khách đổi một cà phê sang trà.
机の上に本がありますね。それを隣の部屋に持って行ってください。|何を持って行きますか。|本/机/椅子/かばん|それ chỉ quyển sách trên bàn.
今日の宿題は十ページです。十一ページは明日しましょう。|今日は何ページをしますか。|１０/１１/１２/９|Hôm nay trang 10, ngày mai trang 11.
明日は八時に来てください。田中さんだけは七時半に来てください。|田中さんは何時に来ますか。|７時半/８時/８時半/７時|Riêng Tanaka đến sớm nửa tiếng.
ドアを閉めてから、電気を消してください。|最初に何をしますか。|ドアを閉める/電気を消す/窓を開ける/電気をつける|Đóng cửa trước rồi tắt điện.
白いシャツは洗いました。黒いシャツを洗ってください。|どれを洗いますか。|黒いシャツ/白いシャツ/白いズボン/黒いズボン|Áo trắng đã giặt.
次の角を右に曲がってください。左に郵便局があります。|どちらに曲がりますか。|右/左/まっすぐ/後ろ|Rẽ phải, bưu điện ở bên trái.
朝はパンを食べました。昼はうどんを食べます。|昼ご飯は何ですか。|うどん/パン/ご飯/そば|Phân biệt sáng và trưa.
兄は二十歳です。妹は十五歳です。わたしは十八歳です。|話している人は何歳ですか。|１８歳/１５歳/２０歳/１９歳|Người nói 18 tuổi.
月曜日と水曜日は仕事です。火曜日は休みです。|いつ休みますか。|火曜日/月曜日/水曜日/木曜日|Nghỉ thứ ba.
去年は京都に住んでいました。今は大阪です。来年は東京に行きます。|今どこに住んでいますか。|大阪/京都/東京/北海道|Hiện ở Osaka.
青いかばんは三千円です。赤いかばんは二千円です。|赤いかばんはいくらですか。|２０００円/３０００円/１０００円/５０００円|Túi đỏ giá hai nghìn yên.
今日は風が強いです。でも、雨は降っていません。|今日の天気はどうですか。|風が強い/雨が強い/雪が降る/風がない|Gió mạnh, không mưa.
駅まで歩いてじゅっぷんです。バスなら五分です。|歩いて何分ですか。|１０分/５分/１５分/２０分|Đi bộ mất 10 phút.
朝、先生に会いました。何と言いますか。|🌅　先生|おはようございます/おやすみなさい/いただきます|Chào giáo viên vào buổi sáng.
食事が終わりました。何と言いますか。|🍽️　食事の後|ごちそうさまでした/いただきます/ただいま|Cảm ơn sau bữa ăn.
友だちの家に入ります。何と言いますか。|🏠　友だちの家|おじゃまします/いってらっしゃい/おかえりなさい|Xin phép khi vào nhà người khác.
友だちが病気です。何と言いますか。|🤒　友だち|お大事に/おめでとう/いらっしゃいませ|Chúc mau khỏe.
人の足をふみました。何と言いますか。|👟　足|すみません/はじめまして/どういたしまして|Xin lỗi khi giẫm chân người khác.
店で値段を聞きます。何と言いますか。|🛍️　値段|いくらですか/いつですか/どなたですか|Hỏi giá với いくら.
教室で先生の声が聞こえません。何と言いますか。|👂　先生|もう一度お願いします/おかえりなさい/いただきます|Nhờ giáo viên nhắc lại.
友だちにペンを借りたいです。何と言いますか。|🖊️　友だち|ペンを貸してください/ペンを返します/ペンを売ります|Xin mượn bằng cách nhờ người khác cho mượn.
`.trim().split('\n').map(row=>{
  const [audio,prompt,answers,why]=row.split('|')
  const [correct,...others]=answers.split('/')
  return {audio,prompt,correct,others,why}
})
