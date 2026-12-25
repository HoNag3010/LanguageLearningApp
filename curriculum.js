// Each row contains the focus, practice instruction and contextual examples.
const phases = ['Hiragana','Katakana','Từ vựng và ngữ pháp','Kanji và giao tiếp','Nghe, đọc và phản xạ','Ôn tập và thi thử']
const course = []
function addDay(phase,title,tip,cards,type='study'){
  course.push({day:course.length+1,phase,title,tip,cards,type})
}
const kanaRows = [
 ['あいうえお','a i u e o','Giữ mỗi nguyên âm dài một nhịp. Đọc xuôi rồi đọc ngược.'],
 ['かきくけこ','ka ki ku ke ko','Ghép với nguyên âm hôm qua. Đọc かお (khuôn mặt), いけ (ao).'],
 ['さしすせそ','sa shi su se so','Chú ý し đọc là shi. Đọc すし (sushi), かさ (ô).'],
 ['たちつてと','ta chi tsu te to','Phân biệt ち và つ. Đọc した (phía dưới), くつ (giày).'],
 ['なにぬねの','na ni nu ne no','Đọc いぬ (chó), ねこ (mèo) rồi viết lại từ trí nhớ.'],
 ['はひふへほ','ha hi fu he ho','Thổi nhẹ qua hai môi khi đọc ふ. Luyện はな (hoa), ふね (thuyền).'],
 ['まみむめも','ma mi mu me mo','Phân biệt ぬ và め. Đọc あめ (mưa), みみ (tai).'],
 ['やゆよきゃきゅきょ','ya yu yo kya kyu kyo','Chữ ゃ, ゅ, ょ nhỏ ghép với chữ trước thành một nhịp. So sánh きや và きゃ.'],
 ['らりるれろ','ra ri ru re ro','Chạm nhanh đầu lưỡi vào lợi trên. Luyện そら (bầu trời), くるま (xe).'],
 ['わをんがざだばぱっ','wa wo n ga za da ba pa ngắt_nhịp','を làm trợ từ đọc là o. Dấu ゛ biến k, s, t, h thành g, z, d, b. Dấu ゜ biến h thành p. Chữ っ giữ một nhịp như trong きって (tem).']
]
const katakanaTips=[
 'Luyện アイス (kem). Dấu ー kéo dài nguyên âm trước thêm một nhịp như trong エー.',
 'Đọc ケーキ (bánh kem), ココア (ca cao).',
 'Quan sát hướng nét của シ. Đọc スイス (Thụy Sĩ).',
 'So sánh シ và ツ. Luyện テスト (bài kiểm tra).',
 'Đọc テニス (quần vợt), ナイフ (dao).',
 'Ghép フ với ァ nhỏ trong ファイル (tệp). Đọc ホテル (khách sạn).',
 'Luyện メモ (ghi chú), カメラ (máy ảnh).',
 'Chữ nhỏ ghép với âm trước. Luyện キャベツ (bắp cải), キャンプ (cắm trại).',
 'Đọc ラジオ (radio), レモン (chanh). Phân biệt ル và レ.',
 'Phân biệt ソ và ン. Luyện パン (bánh mì), バッグ (túi), ベッド (giường). ヲ ít gặp trong từ mượn.'
]
for(let script=0;script<2;script++){
  kanaRows.forEach(([chars,sounds,tip],i)=>{
    const glyphs=chars.match(/.[ゃゅょ]?/gu).map(s=>script?[...s].map(c=>String.fromCodePoint(c.codePointAt(0)+96)).join(''):s)
    const cards=glyphs.map((jp,j)=>({jp,vi:sounds.split(' ')[j].replace('_',' ')}))
    addDay(script,'Hàng '+glyphs[0]+' · '+glyphs.join(' '),script?katakanaTips[i]:tip,cards,'kana')
  })
}

// Brackets attach a contextual reading to the preceding kanji group.
const patterns = `
Tự giới thiệu|A は B です giới thiệu A là B. Trợ từ は đọc là wa. Thay tên bằng tên bạn.|わたしはマイです。=Tôi là Mai. l わたしはがくせいです。=Tôi là học sinh. l わたしはベトナムじんです。=Tôi là người Việt Nam. l こちらはリンさんです。=Đây là bạn Linh.
Hỏi và phủ định|Thêm か để hỏi. Dùng じゃありません để phủ định danh từ.|せんせいですか。=Bạn là giáo viên à? l はい、そうです。=Vâng, đúng vậy. l いいえ、ちがいます。=Không, không phải. l がくせいじゃありません。=Tôi không phải học sinh.
Đồ vật quanh bạn|これ gần người nói, それ gần người nghe, あれ xa cả hai. Chỉ vào ba đồ vật và hỏi tên.|これはなんですか。=Đây là gì? l それはかばんです。=Đó là cái cặp. l あれはとけいです。=Kia là đồng hồ. l これはペンです。=Đây là bút.
Sở hữu với の|A の B nghĩa là B của A. Hãy miêu tả đồ dùng của hai người.|わたしのほん=Quyển sách của tôi l ともだちのかさ=Ô của bạn tôi l だれのかぎですか。=Chìa khóa của ai vậy? l あねのくるま=Xe của chị tôi
Số từ 1 đến 10|Đếm đồ vật từ một đến mười rồi đếm ngược. Ghi nhớ cả cách đọc khác của 4, 7 và 9.|いち=1 l に=2 l さん=3 l よん=4 l ご=5 l ろく=6 l なな=7 l はち=8 l きゅう=9 l じゅう=10
Hỏi giờ|Ghép số với じ. Chú ý 4, 7 và 9 giờ. Nói giờ trên đồng hồ của bạn.|いまなんじですか。=Bây giờ là mấy giờ? l よじです。=Bốn giờ. l しちじはんです。=Bảy giờ rưỡi. l くじです。=Chín giờ.
Lịch hằng ngày|Dùng に sau giờ cụ thể để nói thời điểm. Viết lịch một ngày của bạn.|ろくじにおきます。=Tôi dậy lúc sáu giờ. l はちじにはたらきます。=Tôi làm việc lúc tám giờ. l ごごにべんきょうします。=Tôi học vào buổi chiều. l じゅうじにねます。=Tôi ngủ lúc mười giờ.
Tân ngữ với を|Đặt を sau đối tượng của hành động. Đọc を là o. Thay đồ ăn hoặc đồ uống.|パンをたべます。=Tôi ăn bánh mì. l みずをのみます。=Tôi uống nước. l ほんをよみます。=Tôi đọc sách. l えいがをみます。=Tôi xem phim.
Điểm đến với へ|Trợ từ へ đọc là e. Dùng sau nơi muốn đến. Kể hành trình ngày mai.|がっこうへいきます。=Tôi đến trường. l うちへかえります。=Tôi về nhà. l ともだちがきます。=Bạn tôi sẽ đến. l どこへいきますか。=Bạn đi đâu?
Hành động với で|Dùng で để chỉ nơi hành động diễn ra hoặc phương tiện. Đổi địa điểm và phương tiện.|バスでいきます。=Tôi đi bằng xe buýt. l うちでたべます。=Tôi ăn ở nhà. l ペンでかきます。=Tôi viết bằng bút. l こうえんではしります。=Tôi chạy ở công viên.
Hiện tại và quá khứ|Đổi đuôi ます thành ません, ました và ませんでした. Luyện lại với のみます.|たべます。=Ăn / sẽ ăn. l たべません。=Không ăn / sẽ không ăn. l たべました。=Đã ăn. l たべませんでした。=Đã không ăn.
Người và đồ vật|います dùng cho người và động vật. あります dùng cho đồ vật và cây cối. Tả căn phòng.|ねこがいます。=Có mèo. l いすがあります。=Có ghế. l だれもいません。=Không có ai. l なにもありません。=Không có gì.
Vị trí|Dùng danh từ + の + từ chỉ vị trí. Di chuyển một chiếc bút rồi nói vị trí.|つくえのうえ=Trên bàn l いすのした=Dưới ghế l はこのなか=Trong hộp l えきのまえ=Trước nhà ga
Tính từ đuôi い|Bỏ い rồi thêm くない để phủ định hoặc かった để kể quá khứ.|たかいです。=Giá cao. l たかくないです。=Không đắt. l やすかったです。=Đã từng rẻ. l おいしいです。=Ngon.
Tính từ đuôi な|Đặt な giữa tính từ và danh từ. Trước です thì bỏ な. Thử mô tả nơi bạn sống.|しずかなまち=Thị trấn yên tĩnh l きれいなへや=Căn phòng đẹp l にぎやかです。=Rất nhộn nhịp. l べんりじゃありません。=Không tiện lợi.
Sở thích|Dùng が trước すき và きらい. Hỏi một người bạn thích gì.|なにがすきですか。=Bạn thích gì? l ねこがすきです。=Tôi thích mèo. l さかながきらいです。=Tôi ghét cá. l おんがくがだいすきです。=Tôi rất thích âm nhạc.
Lời mời|Dùng ませんか để mời và ましょう để rủ cùng làm. Đóng cả hai vai.|いっしょにいきませんか。=Bạn đi cùng tôi nhé? l いいですね。=Hay đấy. l すこしやすみましょう。=Nghỉ một chút nào. l またこんど。=Để lần sau nhé.
Nhờ vả lịch sự|Thể て + ください dùng để nhờ ai đó. Học cả cụm rồi thử nói không nhìn chữ.|まってください。=Xin hãy đợi. l みてください。=Xin hãy nhìn. l きいてください。=Xin hãy nghe. l もういちどいってください。=Xin hãy nói lại một lần nữa.
Việc đang làm|Thể て + います có thể diễn tả việc đang diễn ra. Kể lại cảnh trước mắt.|いまよんでいます。=Đang đọc. l はなしています。=Đang nói chuyện. l ねています。=Đang ngủ. l あるいています。=Đang đi bộ.
Điều muốn làm|Thay ます bằng たいです để nói mong muốn. Viết ba điều muốn làm cuối tuần.|りょこうしたいです。=Tôi muốn đi du lịch. l すしをたべたいです。=Tôi muốn ăn sushi. l やすみたいです。=Tôi muốn nghỉ. l かえりたくないです。=Tôi không muốn về.
Ngày tháng|日 có nhiều cách đọc. Khoanh phần chỉ ngày và nói ngày sinh của bạn.|今日[きょう]は何日[なんにち]ですか。=Hôm nay là ngày bao nhiêu? l 一日[ついたち]=Ngày mùng một l 二日[ふつか]=Ngày mùng hai l 三月[さんがつ]三日[みっか]=Ngày 3 tháng 3
Lịch trong tuần|Ghi lịch từ thứ hai đến chủ nhật. Nhận diện chữ 曜[よう] trong mỗi thứ.|月曜日[げつようび]=Thứ hai l 火曜日[かようび]=Thứ ba l 水曜日[すいようび]=Thứ tư l 木曜日[もくようび]=Thứ năm l 金曜日[きんようび]=Thứ sáu l 土曜日[どようび]=Thứ bảy l 日曜日[にちようび]=Chủ nhật
Đọc biển chỉ dẫn|Tìm các chữ chỉ phương hướng và vẽ đường đi trên bản đồ.|右[みぎ]にまがってください。=Xin hãy rẽ phải. l 左[ひだり]です。=Ở bên trái. l 入[い]り口[ぐち]=Lối vào l 出口[でぐち]=Lối ra
Ở nhà ga|Nhận diện tên ga và phương tiện. Luyện hỏi và mua vé.|駅[えき]はどこですか。=Ga ở đâu? l 電車[でんしゃ]に乗[の]ります。=Tôi lên tàu điện. l 切符[きっぷ]を一枚[いちまい]ください。=Cho tôi một vé. l 次[つぎ]の駅[えき]で降[お]ります。=Tôi xuống ở ga tiếp theo.
Mua sắm|Đọc giá bằng yên. Thay số tiền trong câu trả lời.|これはいくらですか。=Cái này bao nhiêu tiền? l 百円[ひゃくえん]です。=Một trăm yên. l 千円[せんえん]です。=Một nghìn yên. l 少[すこ]し高[たか]いです。=Hơi đắt.
Gọi món|Dùng ください sau món muốn gọi. Đổi số lượng món.|水[みず]をください。=Cho tôi nước. l お茶[ちゃ]を二[ふた]つください。=Cho tôi hai phần trà. l 魚[さかな]を食[た]べます。=Tôi ăn cá. l お会計[かいけい]をお願[ねが]いします。=Cho tôi thanh toán.
Gia đình mình|Dùng cách gọi khi kể về người nhà mình với người ngoài. Giới thiệu hai người.|父[ちち]は先生[せんせい]です。=Bố tôi là giáo viên. l 母[はは]は元気[げんき]です。=Mẹ tôi khỏe. l 兄[あに]は学生[がくせい]です。=Anh tôi là học sinh. l 姉[あね]は会社員[かいしゃいん]です。=Chị tôi là nhân viên công ty.
Đếm người|Một và hai người có cách đọc riêng. Hỏi và trả lời về số người trong nhà.|何人[なんにん]ですか。=Có mấy người? l 一人[ひとり]です。=Một người. l 二人[ふたり]です。=Hai người. l 四人[よにん]です。=Bốn người.
Ở lớp|Nhận diện các động từ học tập. Thay đối tượng trong mỗi câu.|本[ほん]を読[よ]みます。=Tôi đọc sách. l 名前[なまえ]を書[か]きます。=Tôi viết tên. l 日本語[にほんご]を話[はな]します。=Tôi nói tiếng Nhật. l 先生[せんせい]に聞[き]きます。=Tôi hỏi giáo viên.
Hẹn gặp|から chỉ thời điểm bắt đầu, まで chỉ điểm kết thúc. Hẹn giờ và nơi gặp.|何時[なんじ]に会[あ]いますか。=Mấy giờ gặp nhau? l 九時[くじ]からです。=Bắt đầu lúc chín giờ. l 五時[ごじ]までです。=Đến năm giờ. l 駅前[えきまえ]で会[あ]いましょう。=Hãy gặp trước ga.
Thời tiết|Đọc dự báo rồi nói thời tiết ở chỗ bạn.|今日[きょう]は晴[は]れです。=Hôm nay trời nắng. l 明日[あした]は雨[あめ]です。=Ngày mai trời mưa. l 雪[ゆき]が降[ふ]っています。=Tuyết đang rơi. l 風[かぜ]が強[つよ]いです。=Gió mạnh.
Bốn mùa|Ghép mùa với thời tiết. Nói mùa yêu thích của bạn.|春[はる]は暖[あたた]かいです。=Mùa xuân ấm áp. l 夏[なつ]は暑[あつ]いです。=Mùa hè nóng. l 秋[あき]は涼[すず]しいです。=Mùa thu mát mẻ. l 冬[ふゆ]は寒[さむ]いです。=Mùa đông lạnh.
Màu sắc|Dùng tính từ màu trước danh từ. Tìm bốn vật có những màu này.|赤[あか]い花[はな]=Hoa đỏ l 青[あお]い空[そら]=Bầu trời xanh l 白[しろ]い車[くるま]=Xe màu trắng l 黒[くろ]い猫[ねこ]=Mèo đen
Trong nhà|Dùng に để chỉ nơi tồn tại. Vẽ sơ đồ phòng theo câu mô tả.|家[いえ]にいます。=Tôi ở nhà. l 部屋[へや]に机[つくえ]があります。=Trong phòng có bàn. l 犬[いぬ]は外[そと]にいます。=Con chó ở ngoài. l 鍵[かぎ]は中[なか]にあります。=Chìa khóa ở bên trong.
Sức khỏe|Dùng が trước phần mô tả tình trạng. Luyện hỏi thăm bạn bè.|頭[あたま]が痛[いた]いです。=Tôi đau đầu. l 熱[ねつ]があります。=Tôi bị sốt. l 大丈夫[だいじょうぶ]ですか。=Bạn ổn chứ? l お大事[だいじ]に。=Chúc bạn mau khỏe.
Xin phép|Thể て + もいいですか dùng để xin phép. Đổi vai hỏi và đáp.|入[はい]ってもいいですか。=Tôi vào được không? l 写真[しゃしん]を撮[と]ってもいいですか。=Tôi chụp ảnh được không? l 座[すわ]ってもいいですか。=Tôi ngồi được không? l はい、どうぞ。=Vâng, xin mời.
Nội quy|Thể て + はいけません diễn tả điều bị cấm. Viết nội quy lớp học.|走[はし]ってはいけません。=Không được chạy. l 食[た]べてはいけません。=Không được ăn. l 入[はい]ってはいけません。=Không được vào. l 話[はな]してはいけません。=Không được nói chuyện.
Bạn bè và sở thích|と đi sau người cùng tham gia. Rủ bạn làm một hoạt động.|友達[ともだち]と遊[あそ]びます。=Tôi chơi với bạn. l 映画[えいが]を見[み]ます。=Tôi xem phim. l 音楽[おんがく]を聞[き]きます。=Tôi nghe nhạc. l 一緒[いっしょ]に泳[およ]ぎませんか。=Đi bơi cùng tôi nhé?
Tần suất|あまり và ぜんぜん thường đi cùng dạng phủ định. Kể thói quen của bạn.|毎日[まいにち]歩[ある]きます。=Tôi đi bộ mỗi ngày. l 時々[ときどき]行[い]きます。=Thỉnh thoảng tôi đi. l あまり見[み]ません。=Tôi ít xem. l 全然[ぜんぜん]飲[の]みません。=Tôi hoàn toàn không uống.
Kế hoạch cuối tuần|Dùng thứ và buổi để lập lịch. Kể lại kế hoạch không nhìn thẻ.|土曜日[どようび]に買[か]い物[もの]をします。=Thứ bảy tôi đi mua sắm. l 朝[あさ]は勉強[べんきょう]します。=Buổi sáng tôi học. l 昼[ひる]に会[あ]いましょう。=Hãy gặp vào buổi trưa. l 夜[よる]は家[いえ]で休[やす]みます。=Buổi tối tôi nghỉ ở nhà.
`.trim().split('\n')
function parseCard(raw){
  const [marked,vi]=raw.split('=')
  return {jp:marked.replace(/\[[^\]]+\]/g,''),marked,vi}
}
patterns.forEach((row,i)=>{
  const [name,tip,examples]=row.split('|')
  addDay(i<20?2:3,name,tip,examples.split(' l ').map(parseCard))
})

const scenes = `
Làm quen|はじめまして。=Rất vui được làm quen. l わたしはアンです。=Tôi là An. l お国[くに]はどちらですか。=Bạn đến từ nước nào? l ベトナムです。=Tôi đến từ Việt Nam.|An đến từ đâu?|Việt Nam|Nhật Bản|Trung Quốc
Đổi giờ hẹn|明日[あした]は何時[なんじ]に会[あ]いますか。=Mai mấy giờ gặp nhau? l 八時[はちじ]はどうですか。=Tám giờ được không? l 八時[はちじ]は早[はや]いです。=Tám giờ thì sớm quá. l じゃ、九時[くじ]にしましょう。=Vậy chọn chín giờ nhé.|Giờ hẹn cuối cùng là mấy giờ?|9 giờ|8 giờ|10 giờ
Bữa sáng|朝[あさ]ご飯[はん]は何[なん]ですか。=Bữa sáng có gì? l パンと卵[たまご]です。=Bánh mì và trứng. l コーヒーも飲[の]みますか。=Bạn uống cả cà phê chứ? l いいえ、お茶[ちゃ]を飲[の]みます。=Không, tôi uống trà.|Người trả lời uống gì?|Trà|Cà phê|Nước
Đến trường|学校[がっこう]は遠[とお]いですか。=Trường có xa không? l はい、遠[とお]いです。=Có, xa lắm. l バスで行[い]きますか。=Bạn đi xe buýt à? l いいえ、電車[でんしゃ]で行[い]きます。=Không, tôi đi tàu điện.|Người trả lời đi bằng gì?|Tàu điện|Xe buýt|Xe đạp
Tìm thư viện|すみません、図書館[としょかん]はどこですか。=Xin lỗi, thư viện ở đâu? l まっすぐ行[い]ってください。=Bạn hãy đi thẳng. l それから右[みぎ]ですか。=Sau đó rẽ phải à? l いいえ、左[ひだり]です。=Không, rẽ trái.|Đi thẳng xong cần làm gì?|Rẽ trái|Rẽ phải|Quay lại
Mua táo|りんごは一[ひと]ついくらですか。=Táo bao nhiêu một quả? l 百円[ひゃくえん]です。=Một trăm yên. l 三[みっ]つください。=Cho tôi ba quả. l はい、三百円[さんびゃくえん]です。=Vâng, ba trăm yên.|Tổng tiền là bao nhiêu?|300 yên|100 yên|200 yên
Chọn áo|このシャツはどうですか。=Áo này thế nào? l 少[すこ]し大[おお]きいです。=Hơi rộng. l 小[ちい]さいのもありますよ。=Cũng có cái nhỏ đấy. l じゃ、それをください。=Vậy cho tôi cái đó.|Khách chọn chiếc áo nào?|Cái nhỏ hơn|Cái rộng hơn|Không mua áo
Đặt bàn|何名様[なんめいさま]ですか。=Quý khách có mấy người? l 大人[おとな]が二人[ふたり]です。=Có hai người lớn. l 子供[こども]も一人[ひとり]います。=Còn có một trẻ em. l 三名様[さんめいさま]ですね。=Vậy là ba khách ạ.|Có bao nhiêu trẻ em?|Một|Hai|Ba
Cuộc điện thoại|もしもし、田中[たなか]です。=A lô, tôi là Tanaka. l すずきさんはいますか。=Có anh Suzuki ở đó không? l 今[いま]、外[そと]にいます。=Bây giờ anh ấy ở ngoài. l じゃ、また電話[でんわ]します。=Vậy tôi sẽ gọi lại.|Tanaka sẽ làm gì?|Gọi lại|Chờ tại chỗ|Đến nhà
Chiếc ô thất lạc|わたしの傘[かさ]がありません。=Tôi không thấy ô của mình. l 何色[なにいろ]ですか。=Màu gì vậy? l 青[あお]い傘[かさ]です。=Ô màu xanh lam. l ドアの後[うし]ろにありますよ。=Nó ở sau cửa đấy.|Ô ở đâu?|Sau cửa|Dưới bàn|Trước ga
Tin nhắn đổi lịch|今日[きょう]は雨[あめ]です。=Hôm nay trời mưa. l 公園[こうえん]には行[い]きません。=Tôi không đi công viên. l 家[いえ]で映画[えいが]を見[み]ます。=Tôi xem phim ở nhà. l 一緒[いっしょ]に見[み]ませんか。=Cùng xem nhé?|Người viết rủ bạn làm gì?|Xem phim|Đi công viên|Đi học
Giờ mở cửa|店[みせ]は十時[じゅうじ]に開[あ]きます。=Cửa hàng mở lúc mười giờ. l 午後[ごご]六時[ろくじ]に閉[し]まります。=Đóng cửa lúc sáu giờ chiều. l 月曜日[げつようび]は休[やす]みです。=Thứ hai nghỉ. l 日曜日[にちようび]も開[あ]いています。=Chủ nhật cũng mở cửa.|Cửa hàng nghỉ ngày nào?|Thứ hai|Thứ bảy|Chủ nhật
Thông báo lớp học|明日[あした]はテストです。=Ngày mai có bài kiểm tra. l 九時[くじ]に始[はじ]まります。=Bắt đầu lúc chín giờ. l 鉛筆[えんぴつ]を持[も]ってきてください。=Hãy mang bút chì theo. l 辞書[じしょ]は使[つか]えません。=Không được dùng từ điển.|Cần mang theo gì?|Bút chì|Từ điển|Máy tính
Nhật ký ngày nghỉ|昨日[きのう]は日曜日[にちようび]でした。=Hôm qua là chủ nhật. l 朝[あさ]、掃除[そうじ]をしました。=Buổi sáng tôi dọn dẹp. l 昼[ひる]に友達[ともだち]と会[あ]いました。=Trưa tôi gặp bạn. l 夜[よる]は本[ほん]を読[よ]みました。=Tối tôi đọc sách.|Người viết gặp bạn lúc nào?|Buổi trưa|Buổi sáng|Buổi tối
Lá thư từ Tokyo|今[いま]、東京[とうきょう]にいます。=Hiện tôi ở Tokyo. l 昨日[きのう]は山[やま]に行[い]きました。=Hôm qua tôi đã đi núi. l 今日[きょう]は買[か]い物[もの]をします。=Hôm nay tôi mua sắm. l 明日[あした]、大阪[おおさか]へ行[い]きます。=Mai tôi đi Osaka.|Ngày mai người viết sẽ ở đâu theo kế hoạch?|Osaka|Tokyo|Trên núi
Bữa tiệc sinh nhật|土曜日[どようび]は妹[いもうと]の誕生日[たんじょうび]です。=Thứ bảy là sinh nhật em gái tôi. l 母[はは]はケーキを作[つく]ります。=Mẹ sẽ làm bánh. l 父[ちち]は花[はな]を買[か]います。=Bố sẽ mua hoa. l わたしは歌[うた]を歌[うた]います。=Tôi sẽ hát.|Ai sẽ mua hoa?|Bố|Mẹ|Người viết
Đọc thực đơn|ランチは八百円[はっぴゃくえん]です。=Bữa trưa giá 800 yên. l ご飯[はん]と魚[さかな]とスープです。=Gồm cơm, cá và súp. l お茶[ちゃ]は無料[むりょう]です。=Trà miễn phí. l コーヒーは二百円[にひゃくえん]です。=Cà phê giá 200 yên.|Ăn trưa và uống cà phê hết bao nhiêu?|1.000 yên|800 yên|200 yên
Nhờ chăm mèo|明日[あした]から旅行[りょこう]です。=Từ ngày mai tôi đi du lịch. l 猫[ねこ]は家[いえ]にいます。=Mèo ở nhà. l 朝[あさ]と夜[よる]にご飯[はん]をあげてください。=Hãy cho mèo ăn sáng và tối. l 水[みず]もお願[ねが]いします。=Nhờ bạn cho cả nước nữa.|Mỗi ngày cho mèo ăn mấy lần?|Hai lần|Một lần|Ba lần
Kế hoạch dã ngoại|日曜日[にちようび]に海[うみ]へ行[い]きます。=Chủ nhật chúng tôi đi biển. l 七時[しちじ]に駅[えき]に集[あつ]まります。=Bảy giờ tập trung ở ga. l バスは七時半[しちじはん]に出[で]ます。=Xe buýt chạy lúc bảy rưỡi. l お弁当[べんとう]を忘[わす]れないでください。=Đừng quên cơm hộp.|Phải có mặt ở ga lúc nào?|7 giờ|7 giờ 30|8 giờ
Mục tiêu học tập|毎朝[まいあさ]、日本語[にほんご]を勉強[べんきょう]します。=Sáng nào tôi cũng học tiếng Nhật. l 夜[よる]は日本[にほん]の音楽[おんがく]を聞[き]きます。=Tối tôi nghe nhạc Nhật. l 来年[らいねん]、日本[にほん]へ行[い]きたいです。=Năm sau tôi muốn đi Nhật. l 日本語[にほんご]で友達[ともだち]と話[はな]したいです。=Tôi muốn nói chuyện bằng tiếng Nhật với bạn.|Khi nào người viết muốn đi Nhật?|Năm sau|Tháng sau|Năm nay
`.trim().split('\n')
scenes.forEach((row,i)=>{
  const [name,lines,prompt,...options]=row.split('|')
  addDay(4,name,i<10?'Nghe từng lượt hai lần, nhắc lại rồi đóng vai người trả lời.':'Đọc cả đoạn, tìm thông tin chính rồi kể lại bằng lời của bạn.',lines.split(' l ').map(parseCard),i<10?'listen':'read')
  course.at(-1).detail={prompt,options}
})

const reviews = [
 ['Đọc nhanh Hiragana',1,10,16],['Nhận diện Katakana',11,20,16],
 ['Trợ từ và thời gian',21,30,12],['Chia động từ và tính từ',31,40,12],
 ['Đọc Kanji trong ngữ cảnh',41,50,12],['Giao tiếp hằng ngày',51,60,12],
 ['Nghe hiểu hội thoại',61,70,10],['Đọc hiểu đoạn văn',71,80,10],
 ['Thi thử 1 · Chữ và ngữ pháp',1,60,20],['Thi thử 2 · Tổng hợp',1,80,24]
]
reviews.forEach(([name,start,end,size],i)=>{
  addDay(5,name,`Ôn ngày ${start}–${end}. ${size} câu. `+(i>=8?'Tự làm trước khi xem đáp án. Đây là bài luyện ngắn hướng tới N5.':'Ghi lại câu sai và luyện nói mỗi câu ba lần.'),[],i>=8?'exam':'review')
  Object.assign(course.at(-1),{start,end,size})
})
