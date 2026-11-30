import type { Article } from '../wiki'

/**
 * Thư của Beethoven — dịch trọn từng bức. Thứ tự và số thư theo bản Anh của Lady Wallace (1866, gộp tuyển tập Nohl
 * và các thư gửi Đại công tước Rudolph của Köchel); lời thư dịch từ nguyên văn Đức của Nohl (1865) / Köchel (1865).
 */
export const NOHL_SRC: [string, string] = ['L. Nohl (biên tập), Briefe Beethovens (Stuttgart: Cotta, 1865) — bản quét Internet Archive', 'https://archive.org/details/briefebeethovens00beet']
export const KOECHEL_SRC: [string, string] = ['L. von Köchel (biên tập), Drei und achtzig neu aufgefundene Original-Briefe Ludwig van Beethoven’s an den Erzherzog Rudolph (Wien: Beck, 1865) — bản quét Internet Archive', 'https://archive.org/details/10598247bsb']
export const WALLACE_SRC: [string, string] = ['Lady Wallace (dịch), Beethoven’s Letters (1790 – 1826), 2 tập (London: Longmans, Green, 1866) — bản Project Gutenberg trên Internet Archive', 'https://archive.org/details/beethovensletter13065gut']

export const beethovenThu1: Article[] = [
  {
    slug: 'thu-beethoven-loi-tua',
    title: 'Thư của Beethoven: lời tựa của người dịch Anh và của Ludwig Nohl',
    category: 'composers',
    also: ['musicology'],
    aliases: ['Thư Beethoven', 'Beethoven’s Letters', 'Briefe Beethovens', 'Nohl 1865', 'Lady Wallace', 'thư từ Beethoven'],
    summary: 'Phần mở đầu của cuốn thư Beethoven trong tủ sách: cách dịch (lời thư dịch từ nguyên văn Đức, thứ tự theo bản Wallace 1866), lời tựa của Lady Wallace (1866) và "Lời dẫn" của Ludwig Nohl cho lần in đầu tiên tuyển tập thư Beethoven (1865).',
    refs: [NOHL_SRC, WALLACE_SRC, KOECHEL_SRC],
    body: `
## Về bản dịch này
- Cuốn sách dịch theo bộ *Beethoven’s Letters (1790 – 1826)* của **Lady Grace Wallace** (London, 1866), gồm **476 bức thư** chia hai tập. Bộ này gộp tuyển tập *Briefe Beethovens* của **Ludwig Nohl** (Stuttgart, 1865) với các thư Beethoven gửi học trò là **Đại công tước Rudolph**, do **Ludwig Ritter von Köchel** công bố cùng năm 1865. Số thư và thứ tự trong sách là của Wallace.
- **Lời thư dịch thẳng từ nguyên văn tiếng Đức** in trong Nohl và Köchel, không dịch lại qua tiếng Anh. Bản Wallace chỉ dùng để đối chiếu. Chỗ Beethoven viết bằng tiếng Pháp, tiếng Ý hay chen chữ Latin, bản dịch ghi rõ.
- Dịch trọn từng bức, không tóm tắt, không lược. Chỗ nguyên bản bị rách hay bị bỏ, sách ghi bằng dấu chấm hay gạch ngang; bản dịch giữ nguyên các dấu đó. Lời trong ngoặc vuông [ ] là lời Nohl hay Köchel chen vào.
- Lối viết của Beethoven thường vấp váp, câu dài nối nhau bằng gạch ngang, chơi chữ, xen nhiều thứ tiếng. Bản dịch giữ nhịp câu và gạch ngang ấy, không làm cho "trơn" hơn nguyên văn.
- Mỗi bức có tiêu đề, ghi số trong bộ Wallace, số trong tuyển tập Nohl hay Köchel. Chú thích dưới thư là của Nohl hay Köchel, dịch đầy đủ. **Ghi chú của người biên soạn** là phần thêm vào, dựa trên nghiên cứu về sau, và luôn ghi nguồn.
- Cách xưng hô: Beethoven gọi bạn thân là *Du* (thân mật), người khác là *Sie* (trang trọng). Bản dịch giữ khác biệt ấy: với bạn thân là "cậu", "mình" hoặc "tôi"; với người ngoài là "ông", "bà", "cô"; với Đại công tước là "Điện hạ". Tiền tệ giữ tên gốc: gulden (fl.), ducat (Duc.), tal (Rtlr.), đồng carolin.
- Thuật ngữ âm nhạc theo cách dùng thời ấy: *Akademie* là buổi hoà nhạc công cộng do nhạc sĩ tự tổ chức để lấy tiền; *Kapellmeister* là nhạc trưởng kiêm người phụ trách âm nhạc ở một triều đình hay nhà hát; *Stich*, *stechen* là khắc bản in nhạc.

## Lời tựa của người dịch (Lady Wallace, 1866)
Từ khi tôi bắt tay dịch ấn bản quý giá của Tiến sĩ Ludwig Nohl về "Thư Beethoven", một tập thư khác đã được Tiến sĩ Ludwig Ritter von Köchel công bố, gồm nhiều bức thư thú vị Beethoven gửi người học trò lừng lẫy của ông, Đại công tước Rudolph, Hồng y Tổng giám mục Olmütz. Tôi đã chèn các bức thư ấy vào theo thứ tự thời gian và đánh dấu bằng chữ K., để phân biệt với thư từ do Tiến sĩ Nohl biên tập. Tôi chỉ bỏ đi vài mẩu thư ngắn, chỉ gồm những lời xin lỗi vì không đến hầu Đại công tước được.

Giá trị nghệ thuật của những báu vật mới tìm thấy này chắc chắn sẽ được đánh giá cao ở xứ sở này như ở quê cha đất tổ của vị *maestro* vĩ đại.

Tôi cũng xin cảm ơn Tiến sĩ Th. G. v. Karajan đã cho phép khắc riêng cho cuốn sách này một bức chân dung Beethoven nguyên bản thuộc sở hữu của ông, nay lần đầu tiên công bố. Gương mặt lớn lao, trầm tư ấy là một lời mở đầu xứng hợp cho những bức thư phản chiếu chân thật thiên tài rực rỡ mà thất thường của vị thầy cao cả, cùng nỗi buồn và sự u uất thấm suốt đời ông, một cuộc đời chỉ có lòng tận hiến cho Nghệ thuật soi sáng qua bao thử thách cay đắng và lo âu dày vò.

Tình yêu với âm nhạc Beethoven nay đã phổ biến khắp nước Anh, nên tôi không nghi ngờ gì rằng những bức thư của ông sẽ được đón nhận nồng hậu bởi tất cả những ai từng được thiên tài của con người lừng lẫy ấy nâng đỡ và an ủi tâm hồn.

~ GRACE WALLACE.
~ Ainderby Hall, ngày 28 tháng 3 năm 1866.

## Lời dẫn của Ludwig Nohl (1865)
*Đề tặng: "Kính tặng bậc Thầy Richard Wagner."*

Khi đi kèm ấn bản toàn tập đầu tiên này của "Thư Beethoven" bằng đôi lời dẫn, trước hết tôi chẳng cần chối rằng việc gom góp tuyển tập đã tốn không ít hy sinh. Nhưng tôi cũng không được giấu rằng một món quà Giáng sinh bất ngờ, được ban cho một cách ân cần để giúp các nỗ lực nghiên cứu âm nhạc của tôi, đã cho tôi làm thêm một trong những chuyến đi tìm tư liệu cần thiết, rồi trong sự yên tĩnh của một kỳ nghỉ ở miền quê khí hậu ôn hoà, điều mà người ta đã dặn tôi từ lâu để phục hồi sức khoẻ hao mòn vì làm việc quá sức, tôi đã hoàn tất việc biên tập các bức thư và lo việc soát bản in. Riêng việc soát bản in, xin nói ngay ở đây, có lẽ ở vài chỗ chưa đạt tới đòi hỏi khắt khe nhất, và người đọc hãy quy điều đó cho việc tôi ở xa mọi phương tiện cần cho công việc như thế. Song tôi hy vọng về căn bản không thiếu gì, còn ở những điểm phụ thì chỉ thiếu những gì người trong nghề dễ dàng tự bổ sung.¹

Nếu dù vậy tôi vẫn không xem được bản gốc của từng bức thư, thậm chí không tìm ra nơi nó đang nằm, thì xét cách thư Beethoven tản mát khắp thế giới một cách lạ lùng, mong người đọc rộng lượng với sức lực nhỏ bé của một người nghiên cứu đơn độc. Nhưng sẽ thấy ngay rằng không chỉ di sản Beethoven của Anton Schindler, vốn trước nay không ai tiếp cận được, mà nhờ may mắn và lòng sẵn sàng đáng mến của những người sưu tầm thủ bút, nhiều nguồn riêng phần lớn còn giấu kín cũng đã đến tay tôi. Dẫu vậy, tôi biết rõ hơn nhiều người khác, vì tôi có điều kiện để biết, rằng tuyển tập này không thể nói là đầy đủ, dù chỉ gần đủ. Bậc thầy ham viết, người hay tự trách mình lười thư từ một cách buồn cười, có thể đã gửi đi gấp đôi số thư in ở đây, và chắc chắn số lớn hơn nhiều vẫn còn nguyên bản đến ngày nay. Thế nhưng chỉ một lần xuất bản đầu tiên như thế mới là cách để ít nhất đưa ra ánh sáng những gì đang có ở nước Đức; và số thư tôi dần gom được, đem in ở đây trừ vài mẩu thư vặt vô nghĩa, đã đủ nhiều và đủ giá trị để vừa khiến công chúng quan tâm, vừa làm một cái lõi vững chắc cho những gì tìm thấy về sau dễ dàng nối vào. Mặt khác, vì nhiều thư Beethoven đang ngủ ở nước ngoài, nhất là trong những tủ đồ hiếm không ai đến gần được của vài kẻ sưu tập keo kiệt người Anh, nên muốn bổ sung đáng kể cho tuyển tập thì phải tốn thời gian và tiền bạc không cân xứng.

Khi biên tập lời thư, trước hết tôi thấy không nên liên tục làm phiền người đọc bằng cách giữ lại các lỗi chính tả. Nhưng tôi đã giữ đủ lối viết của thời ấy để người đọc không mất hẳn nét duyên riêng của nó. Còn về ngữ pháp, hay đúng hơn là cú pháp, dẫu cách diễn đạt của Beethoven đôi khi rối rắm và thiếu chính xác đến tuyệt vọng, tôi không dám sửa dù chỉ một chút. Ai dám làm thế với một cá tính mà ngay trong sự vụng về đáng sợ nhất của văn phong vẫn bộc lộ sức mạnh tinh thần bẩm sinh, sức mạnh đã bao lần dùng bạo lực với ngôn ngữ cũng như với con người? Những tảng đá khổng lồ được ném đi ở đây bằng sức của người khổng lồ, và dẫu chúng có va vào tai ta đủ nặng nề, thì kẻ nào không thấy những mảnh vỡ tưởng như văng ngẫu nhiên của một tâm hồn vĩ đại ấy chạm thẳng vào tim như sao băng rực sáng, khiến ta quên hẳn rằng ngôn ngữ thường bị đối xử tàn nhẫn đến đâu, kẻ ấy chẳng đáng ghen tị. Bởi đó chính là nét riêng của phương tiện biểu đạt riêng nhất của tinh thần: dù được dùng vụng về nhất, nó vẫn truyền trọn bản chất của tinh thần ấy, miễn người nói mang chiều sâu tiên tri và sức mạnh anh hùng. Mà ai, đã biết đôi chút về sự sáng tạo của ông, lại muốn phủ nhận điều đó ở một Beethoven!

Chính phẩm giá cổ điển thấm suốt con người ấy, chính thế giới quan đạo đức cao cả làm nền cho bản chất của ông, cũng khiến tôi không hề nghĩ tới việc gạch đi một chữ nào trong những lời lẽ nhiều khi gay gắt đến khó nghe, sát bờ của cái thiếu thẩm mỹ và thậm chí đáng ghê, mà cơn giận trước sự hèn hạ của đời khiến ông thốt ra. Người đọc sẽ biết qua những văn bản không thể nghi ngờ này, với nỗi buồn, nhất là ở phần cuối của tuyển tập là với một cảm giác bi kịch, rằng giá trị đạo đức của những người gần gũi nhất quanh bậc thầy thấp kém đến đâu, hay đúng hơn là sự bất xứng của họ lớn đến đâu, và ông đã phải vất vả thế nào chỉ để giữ gìn phần cao quý của mình. Dĩ nhiên cách ông xoay xở, bị ném qua lại giữa sự thô bạo bộc phát và sự nhân nhượng gần như yếu đuối, cố làm chủ lối nghĩ và lối làm hèn kém của những người ấy mà chẳng bao giờ làm được trọn, thường là một cảnh tượng buồn cười hơn là gây khó chịu. Dù sao, theo tôi, ngay mặt không đẹp này của các bức thư cũng không được làm dịu đi chút nào, như những quan niệm sai về sự đứng đắn và đạo đức đã làm từ trước đến nay. Vì cái hiện ra ở đây không phải là sự xấu xí về đạo đức. Phải, bậc thầy dữ dội có lúc rơi vào những lời lẽ hoàn toàn trái với cảm giác về phép lịch sự của ta, đôi khi phải gọi là thô ráp, thô lỗ; nhưng đó thực là một cơn phẫn nộ đạo đức chính đáng đôi khi chiếm lấy người anh hùng này, và người ta cứ để nguyên đó, như trong thiên nhiên, nơi sự vĩ đại luôn nâng ta lên trên lớp bụi trần không tránh được của nó. Còn sự hèn hạ và thô tục bên trong muốn dựa vào những chỗ gồ ghề ấy của con người vĩ đại để biện hộ cho lối sống đáng ghét của chính nó, thì hãy coi chừng: nó dễ gãy cổ khi va vào tảng đá vững chãi của đạo đức chân chính, trên đó bản chất Beethoven, cả với khuyết điểm và lỗi lầm, được đặt nền. Quả thật, khi chìm hẳn vào những biểu hiện sống chân thật nhất, xa mọi chủ ý, của con người vĩ đại, người ta thường thấy rõ đến mức sự tất yếu tự nhiên của ngay cả những tính riêng và thói xấu ấy, đến nỗi sẵn lòng tán thành nghịch lý mà một người hóm hỉnh đã dùng để chỉ cái bản chất lạ lùng của con người: "Lỗi lầm của con người là ban đêm, khi anh ta nghỉ ngơi khỏi các đức hạnh của mình!"

Phải, tôi cho rằng đạo đức cao cả của những bản tính như thế chỉ hiện rõ khi ta, với nỗi đau, phải nhìn nhận rằng cả những con người vĩ đại cũng phải nộp thuế cho thân phận làm người, và, đó là chỗ khác với những bản tính nhỏ nhen hèn hạ, họ đã thực sự nộp nó mà chưa bao giờ rơi hẳn khỏi bệ đá phẩm giá và đức hạnh của mình. Tâm hồn sẽ được nâng lên nếu ai nắm được tinh thần dù chỉ của những tờ giấy rời mà sự may mắn đã giữ lại cho ta. Nếu không có thiên hướng riêng giữ anh ta lại ở những chuyện nhỏ, người đọc sẽ sớm thấy mình vượt qua mọi chỗ vấp váp, chập chững mà lúc đầu việc đọc thư có thể gây ra, và chóng thấy mình bị cuốn vào một mạch, một dòng chảy, một tiếng ào ào, réo réo lạ lùng, từ đó vang tới một âm thanh cao hơn làm bừng cháy tâm hồn một cách kỳ diệu. Bởi trong những mảnh giấy này có một sự sống riêng, xuyên qua nội dung tưởng như rời rạc của chúng là một dòng chảy khẽ nối chúng lại như dòng điện, bằng một sợi dây bền hơn bất cứ mối liên hệ thuần nội dung nào. Chính tôi đã cảm thấy điều đó gần như bất ngờ ngay lúc lần đầu thử sắp xếp hàng trăm tờ thư rời, phần lớn không có địa chỉ lẫn năm tháng, theo thời gian và nội dung; và tôi sớm tin rằng một lời dẫn nối liền như trong "Thư Mozart" (vốn có và phải có) ở đây hoàn toàn thừa, và ngay một bình chú tiểu sử tốt nhất cũng chỉ bị cảm thấy như một sản phẩm khô khan, cắt ngang dòng điện của cái toàn thể và làm hỏng tác dụng thật của nó.

Vậy tinh thần ấy là gì, tinh thần đối với người hiểu được đã nối cả những mảnh vụn này thành một toàn thể, và với sức mạnh nào? — Tôi không nói ra được. Nhưng hôm nay tôi cảm thấy, như tôi đã cảm thấy đến tận đáy sâu rung động nhất trong những năm tuổi trẻ khi lần đầu nghe một bản giao hưởng của Beethoven, rằng nơi đây thổi một tinh thần nâng ta bằng sức mạnh nguyên sơ ra khỏi sự ngột ngạt u mê của cái cảm tính, chạm vào chỗ sâu thẳm nhất của con người và đưa người ta tới sự ý thức trọn vẹn về phần cao hơn, phần vĩnh cửu trong chính mình. Và rõ hơn cái thời mà chỉ có cảm xúc tuổi trẻ được mở ra trước một thế giới mới, người đàn ông nay ý thức được rằng thế giới ấy không chỉ mới với riêng mình, mà là một thế giới cảm xúc mới nói chung, và nó đã mở cho tinh thần, chứ không chỉ cho phần vô thức, những mặt của bản chất con người mà trước Beethoven chưa ai biết tới ở chiều sâu ấy. Gọi nó là gì cũng được, khi một trong những tác phẩm khổng lồ của bậc thầy cao cả vang lên, gọi là ý thức về mình kiêu hãnh nhất, là tự do, mùa xuân, tình yêu, giông bão và chiến đấu, điều đã nắm lấy tâm hồn trong niềm khoái cảm lạ lùng và làm lồng ngực căng ra hít thở sâu tưởng như muốn vỡ, dù người ấy hiểu nhạc hay không, ai mang trong ngực một trái tim đang đập cũng sẽ cảm thấy, với niềm say mê, rằng ở đây đã được giữ trọn điều tốt đẹp nhất mà những nhà thơ lý tưởng nhất của chúng ta từng hứa cho những giấc mơ đẹp về hạnh phúc và tự do; phải, ngay cả những điều mới mẻ vô giá thuộc cõi trần mà người anh hùng của hành động duy nhất ngang tầm, người đứng bên bậc thầy vĩ đại của âm thanh trong những ngày mãi đáng ghi nhớ ấy, đã đem rải khắp loài người, cũng là nhỏ bé so với những của báu thiêng liêng của một cảm thức được thanh lọc và đào sâu, của một thế giới quan tự do, rộng lớn, cao cả, thế giới quan dần vươn lên thành điều ai cũng hiểu ngay từ trò chơi thuần tuý của một nghệ thuật không lời và in dấu ấn lên tinh thần thời đại. Và chính việc đưa chiến thắng đẹp nhất ấy của tinh thần Đức chân chính vào ý thức của cả những người mà nghệ thuật âm thanh dịu dàng là một cuốn sách niêm bảy dấu ấn; việc mở cho những ai đã có một linh cảm về tầm vóc tinh thần của bậc thầy qua những âm thanh họ say sưa đón nhận, và nay ngày càng chăm chú lắng nghe những chuỗi âm đan quyện đầy ý nghĩa và nói lên rõ ràng, một sự hiểu sâu hơn về bản chất Beethoven, để sớm đạt tới sự thấu hiểu trọn vẹn, sung sướng những chiến công lớn ấy của tinh thần; và sau cùng, việc đem thêm một niềm vui đẹp cho những ai đã biết và yêu Beethoven, — đó là điều xin coi là mục đích của việc xuất bản những bức thư này; và xin để lại cho tôi, như phần thưởng tốt nhất cho công việc, cái ý thức khiêm tốn rằng có lẽ nhờ đó đã đánh thức lại sống động trong nhiều người ký ức về nhiệm vụ lớn lao mà thời đại chúng ta phải giải quyết cho sự phát triển của cả loài người, ngay trong nghệ thuật thuần tuý của âm thanh, nhất là trên quê hương chúng ta.

~ La Tour de Peilz bên hồ Genève, tháng 3 năm 1865.
~ Ludwig Nohl.

- *Chú thích của Nohl (1):* Cuốn "Chronologisches Verzeichniß der Werke Ludwig van Beethovens" (Danh mục tác phẩm Beethoven theo thời gian) rất có giá trị của nhà nghiên cứu Beethoven người Mỹ A. W. Thayer (Berlin: F. Schneider), vừa ra và chỉ đến tay tôi sau khi đã in xong toàn bộ thư, có ít dữ liệu mới quan trọng cho các bức thư. Nhưng xin sửa ngay ở đây một nhầm lẫn: thư số 111 không thuộc mùa xuân năm 1814, cũng không gửi bá tước Lichnowsky như tôi có đủ lý do để đoán, mà theo một thủ bút Beethoven của ông Thayer (tôi chưa được thấy), là gửi ông von Zmeskall, vào mùa thu năm 1802. Còn chính cuốn "danh mục" rất xuất sắc ấy hẳn cũng sẽ được công trình này bổ sung và đính chính ở nhiều chỗ.
- *Ghi chú của người biên soạn:* "người anh hùng của hành động" đứng bên Beethoven trong lời Nohl ám chỉ Napoléon. Nohl viết với tinh thần dân tộc Đức của thập niên 1860; bản dịch giữ nguyên giọng ấy.
`,
  },
  {
    slug: 'thu-beethoven-1783-1802',
    title: 'Thư của Beethoven, số 1 – 26: Bonn và những năm đầu ở Vienna (1783 – 1802)',
    category: 'composers',
    also: ['musicology'],
    aliases: ['thư Beethoven Bonn', 'thư gửi Wegeler', 'thư gửi Amenda', 'Di chúc Heiligenstadt', 'Heiligenstädter Testament', 'thư gửi Hofmeister', 'Người tình bất tử', 'Unsterbliche Geliebte', 'thư gửi Eleonore von Breuning'],
    summary: 'Thư 1 – 26, dịch trọn từ nguyên văn Đức: lời đề tặng ba sonata năm 11 tuổi; thư gửi Schade sau khi mẹ mất; đơn xin Tuyển hầu; thư gửi Eleonore von Breuning, Schenk, Wegeler, Zmeskall, Amenda (lần đầu nói về tai bị điếc); bức thư gửi "Người tình bất tử"; thư gửi Matthisson về Adelaide, gửi Frau Frank về buổi hoà nhạc; các thư gửi nhà xuất bản Hofmeister (Septet, Giao hưởng số 1, ý định in Bach); lời đề tặng Dr. Schmidt; thư gửi Ries; và Di chúc Heiligenstadt (1802).',
    refs: [NOHL_SRC, WALLACE_SRC, ['Wikipedia — Immortal Beloved', 'https://en.wikipedia.org/wiki/Immortal_Beloved'], ['Wikipedia — Heiligenstadt Testament', 'https://en.wikipedia.org/wiki/Heiligenstadt_Testament'], ['Wikipedia — Giovanni Punto', 'https://en.wikipedia.org/wiki/Giovanni_Punto'], ['Wikipedia — Johann Peter Salomon', 'https://en.wikipedia.org/wiki/Johann_Peter_Salomon'], ['Wikipedia — Ignaz Schuppanzigh', 'https://en.wikipedia.org/wiki/Ignaz_Schuppanzigh'], ['Wikipedia — Joseph Gelinek', 'https://en.wikipedia.org/wiki/Joseph_Gelinek'], ['A. C. Kalischer (biên tập), J. S. Shedlock (dịch), Beethoven’s Letters, tập I (London: Dent, 1909) — Internet Archive', 'https://archive.org/details/beethovensletter01beet']],
    body: `
## Bonn (1783 – 1792)

### Thư 1. Gửi Tuyển hầu xứ Köln, Maximilian Friedrich
*[Bonn, 1783] — Wallace số 1; Nohl số 1.*

Thưa Đức Ngài cao cả!

Từ năm lên bốn, âm nhạc bắt đầu thành công việc đầu tiên của tuổi thơ tôi. Sớm được làm quen với nàng Thơ dịu hiền, người đã lên dây tâm hồn tôi theo những hoà âm trong sáng, tôi đem lòng yêu nàng, và như tôi thường ngỡ, nàng cũng yêu lại tôi. Nay tôi đã sang tuổi mười một; và từ đó nàng Thơ thường thì thầm với tôi trong những giờ linh thiêng: "Thử đi, hãy một lần viết ra những hoà âm của tâm hồn con!" Mười một tuổi — tôi nghĩ — thì cái vẻ tác giả hợp với tôi thế nào? và những bậc thầy trong nghệ thuật sẽ nói gì? Tôi gần như rụt rè. Nhưng nàng Thơ muốn thế — tôi vâng lời và viết.

Và giờ đây, thưa Đức Ngài cao quý nhất, tôi có dám đặt những thành quả đầu tay của tuổi thơ mình dưới bậc ngai Ngài chăng? và tôi có dám hy vọng rằng Ngài sẽ ban cho chúng ánh mắt hiền từ như người cha của sự khích lệ? — Ồ, có chứ! vì xưa nay khoa học và nghệ thuật vẫn tìm thấy ở Ngài người che chở sáng suốt, người nâng đỡ rộng lượng, và tài năng vừa nhú mầm vẫn được nảy nở dưới sự chăm nom như cha hiền của Ngài. — Đầy niềm tin khích lệ ấy, tôi mạo muội đến gần Ngài với những thử nghiệm non trẻ này. Xin Ngài nhận chúng như một lễ vật trong trắng của lòng tôn kính trẻ thơ, và xin cúi nhìn với lòng nhân hậu, thưa Đức Ngài cao cả! xuống chúng và tác giả nhỏ tuổi của chúng

~ Ludwig van Beethoven.

- *Chú thích của Nohl:* Lời đề tặng này in trong tác phẩm "Ba sonata cho đàn phím, kính tặng Đức Tổng giám mục kiêm Tuyển hầu xứ Köln Maximilian Friedrich, chủ nhân nhân từ nhất của tôi, do Ludwig van Beethoven, mười một tuổi, soạn" — khó có thể do cậu bé tự viết, nhưng được đặt ở đây như một tương phản vui với cách chính ông về sau nói năng với người quyền quý. — Ông giám đốc Franz Hauser ở München cũng có một bản in gốc của tác phẩm.
- *Ghi chú của người biên soạn:* "Đức Ngài" ở đây dịch đại từ *Du* mà lời đề tặng dùng để gọi Tuyển hầu theo lối văn trang trọng cổ.

### Thư 2. Gửi Dr. Schade ở Augsburg
*Ngày 15 tháng Mùa thu [tháng 9], Bonn 1787 — Wallace số 2; Nohl số 2.*

/ Thưa ông bạn quý tộc,
/ thưa người bạn đặc biệt quý mến!

Ông nghĩ gì về tôi, tôi dễ đoán được; rằng ông có lý do chính đáng để không nghĩ tốt về tôi, tôi không thể cãi lại; nhưng tôi sẽ không xin lỗi trước khi trình bày những nguyên do khiến tôi dám mong lời xin lỗi của mình được chấp nhận. Tôi phải thú thật với ông: từ khi rời Augsburg, niềm vui của tôi, và cùng với nó là sức khoẻ, bắt đầu cạn dần; càng về gần quê nhà, tôi càng nhận nhiều thư cha giục đi nhanh hơn thường lệ, vì sức khoẻ mẹ tôi không được tốt; vì thế tôi gắng hết sức mà đi, dù chính tôi cũng đã khó ở: lòng mong được gặp người mẹ đau ốm thêm một lần đã gạt mọi trở ngại và giúp tôi vượt qua những gian nan lớn nhất. Tôi còn kịp gặp mẹ, nhưng trong tình trạng sức khoẻ khốn khổ nhất; bà mắc bệnh lao, và cuối cùng đã mất, chừng bảy tuần trước, sau bao đau đớn và khổ sở [ngày 17 tháng 7]. Bà là một người mẹ tốt lành, đáng yêu biết bao với tôi, là người bạn tốt nhất của tôi; ôi! ai sung sướng hơn tôi khi còn được gọi cái tên ngọt ngào "mẹ", và tiếng gọi được nghe thấy; còn bây giờ tôi gọi cái tên ấy với ai? Với những hình ảnh câm lặng giống bà mà trí tưởng tượng ghép lại cho tôi? Từ khi về đây tôi chưa có mấy giờ vui; suốt thời gian ấy tôi bị chứng khó thở hành, và tôi phải sợ rằng nó sẽ thành lao phổi; thêm vào đó là nỗi u uất, với tôi gần như là một tai hoạ lớn ngang chính căn bệnh. — Xin ông hãy đặt mình vào cảnh ngộ của tôi, và tôi hy vọng được ông tha thứ cho sự im lặng lâu ngày. Về lòng tốt và tình bạn phi thường mà ông đã dành cho tôi khi cho tôi vay ba đồng carolin ở Augsburg, tôi phải xin ông kiên nhẫn với tôi thêm một thời gian; chuyến đi đã tốn của tôi nhiều, và ở đây tôi chẳng có chút gì, dù nhỏ nhất, để hy vọng bù lại; ở Bonn này số phận không thuận cho tôi. Xin ông thứ lỗi vì tôi đã giữ ông lâu như thế bằng những lời lan man; tất cả đều cần cho việc tôi xin lỗi.

Tôi xin ông đừng khước từ với tôi tình bạn đáng kính của ông, vì tôi không mong gì hơn là được xứng đáng phần nào với tình bạn ấy.

~ Với tất cả lòng kính trọng, tôi là
~ kẻ tôi tớ vâng phục nhất và người bạn của ông
~ L. v. Beethoven,
~ nghệ sĩ organ của triều đình Tuyển hầu xứ Köln.

- *Chú thích của Nohl:* "Từ khi rời Augsburg": trên đường từ Vienna về, nơi Max Franz đã gửi ông đến để học thêm. Tôi không biết bản gốc của bức thư. Thư được in lần đầu trên báo *Vossische Zeitung*, rồi trên *Deutsche Musikalische Zeitung* năm 1845, số 34.
- *Ghi chú của người biên soạn:* Wallace ghi "mùa thu 1787"; nguyên văn Đức ghi "ngày 15 tháng Mùa thu" (*Herbstmonat*, tên cổ của tháng 9). Carolin là đồng tiền vàng của các bang miền nam nước Đức.

### Thư 3. Gửi Tuyển hầu Maximilian Franz
*[Mùa xuân 1793] — Wallace số 3; Nohl số 3.*

/ Thưa Đức Tuyển hầu tôn kính và cao quý nhất!
/ Thưa Chúa thượng nhân từ nhất!

Mấy năm trước, Đức Ngài đã đoái thương cho cha tôi, ca sĩ tenor của triều đình van Beethoven, nghỉ hưu, và bằng một chiếu chỉ nhân từ nhất đã cấp cho tôi 100 tal từ lương của ông, với mục đích để tôi lo cho hai em trai được ăn mặc, nuôi nấng và học hành, đồng thời trả các món nợ do cha để lại.

Tôi định trình chiếu chỉ ấy lên phòng thủ quỹ của Đức Ngài thì cha tôi khẩn khoản xin tôi đừng làm, để khỏi bị thiên hạ coi là không đủ sức tự lo cho gia đình; ông thêm rằng mỗi quý ông sẽ tự trao cho tôi 25 tal, và quả thật cho đến nay việc ấy vẫn đều đặn.

Nhưng khi sau khi ông qua đời (vào tháng 12 năm ngoái) tôi muốn hưởng ân huệ của Đức Ngài bằng cách trình chiếu chỉ nói trên, thì tôi kinh hoàng nhận ra rằng cha tôi đã giấu biệt nó.

Vì vậy, với lòng kính sợ phải đạo nhất, tôi khẩn cầu Đức Tuyển hầu nhân từ nhất ban lại chiếu chỉ ấy, và truyền cho phòng thủ quỹ của Ngài cấp cho tôi khoản trợ cấp nhân từ của quý vừa qua (đến hạn đầu tháng 2).

~ Kẻ bề tôi hèn mọn nhất, trung thành vâng phục nhất của
~ Đức Tuyển hầu
~ Lud. v. Beethoven,
~ nghệ sĩ organ của triều đình.

- *Chú thích của Nohl:* Bản gốc ở Rheinisches Archiv tại Düsseldorf. Chiếu chỉ của Tuyển hầu đáp lại được ban ngày 3 tháng 5 năm 1793.
- *Ghi chú của người biên soạn:* Cha của Beethoven, Johann van Beethoven, mất ngày 18 tháng 12 năm 1792, khi Beethoven đã sang Vienna.

## Những năm đầu ở Vienna (1793 – 1799)

### Thư 4. Gửi Eleonore von Breuning ở Bonn
*Vienna, ngày 2 tháng 11 năm 1793 — Wallace số 4; Nohl số 4.*

/ Eleonore đáng kính!
/ Người bạn gái thân yêu nhất của tôi!

Phải sau khi tôi đã sống ở thủ đô này gần tròn một năm, cô mới nhận được một bức thư của tôi, vậy mà chắc chắn cô luôn sống động trong ký ức tôi. Đã nhiều lần tôi trò chuyện với cô và gia đình thân yêu của cô, chỉ có điều thường không được với sự thanh thản mà tôi mong muốn. Đó là những lúc cuộc cãi cọ đáng tiếc lại hiện ra trước mắt tôi, và cách cư xử của tôi khi ấy trông thật đáng ghê tởm. Nhưng việc đã xảy ra rồi, và tôi sẵn lòng đánh đổi biết bao nếu có thể xoá hẳn khỏi đời mình cách hành xử khi ấy, cách hành xử làm tôi mất thể diện biết bao và vốn trái với tính cách của tôi. Hẳn có nhiều hoàn cảnh cứ đẩy chúng ta xa nhau, và như tôi đoán, chính những lời xì xào thuật lại qua lại những gì hai bên nói về nhau là điều chủ yếu ngăn mọi sự hoà hợp. Mỗi người chúng ta tưởng mình nói với sự tin tưởng thật lòng, mà thật ra chỉ là cơn giận bị khêu lên, và cả hai đều bị lừa. Tính cách tốt và cao quý của cô, người bạn thân của tôi, khiến tôi tin rằng cô đã tha thứ cho tôi từ lâu. Nhưng người ta nói sự ăn năn chân thành nhất là khi chính mình thú nhận lỗi; đó là điều tôi muốn làm. — Và giờ hãy để chúng ta kéo màn lại trước toàn bộ câu chuyện ấy, chỉ rút ra bài học rằng khi bạn bè cãi nhau, tốt hơn hết đừng dùng người trung gian, mà bạn hãy nói thẳng với bạn.

Kèm theo đây cô nhận một tác phẩm tôi đề tặng cô [bộ biến tấu trên "Se vuol ballare"], và tôi chỉ ước tác phẩm lớn hơn và xứng với cô hơn. Ở đây người ta cứ nài tôi cho in tác phẩm nhỏ này, và tôi nhân dịp ấy để gửi cô, Eleonore đáng kính của tôi, một bằng chứng về lòng kính trọng và tình bạn của tôi với cô, và về ký ức không phai về gia đình cô. Xin cô nhận món quà nhỏ này, và hãy nghĩ rằng nó đến từ một người bạn rất kính trọng cô. Ôi, nếu nó làm cô vui, thì mọi mong ước của tôi đã được thoả. Mong nó như một chút gợi lại thời gian khi tôi đã sống bao giờ hạnh phúc trong nhà cô; có lẽ nó sẽ giữ tôi trong ký ức cô cho đến ngày tôi trở lại, điều dĩ nhiên chưa thể sớm. Ôi, khi ấy chúng ta sẽ vui biết bao, người bạn thân của tôi; khi ấy cô sẽ thấy ở người bạn mình một con người vui vẻ hơn, người mà thời gian và số phận tốt đẹp hơn đã san bằng những nếp nhăn của số phận ngang trái trước kia.

Nếu cô gặp B. Koch [về sau là bá tước phu nhân Belderbusch], xin cô nói với cô ấy rằng cô ấy chẳng tử tế chút nào khi không hề viết cho tôi lấy một lần. Tôi đã viết hai lần; viết cho Malchus [về sau là bộ trưởng tài chính của Vương quốc Westfalen!] ba lần — mà không có hồi âm. Xin nói với cô ấy rằng nếu không muốn viết thì ít nhất cũng giục Malchus viết. Để khép thư, tôi còn mạo muội xin một điều; đó là tôi lại rất mong có hạnh phúc được sở hữu một chiếc áo gi-lê đan bằng lông thỏ do chính tay cô, người bạn thân của tôi, đan. Xin tha thứ cho bạn cô về lời xin không khiêm tốn này. Nó xuất phát từ lòng yêu quý mọi thứ do tay cô làm ra, và nói nhỏ với cô thôi, cũng có chút hư vinh trong đó, ấy là để có thể nói rằng tôi có một món đồ của một trong những cô gái tốt nhất, đáng kính nhất ở Bonn. Tôi vẫn còn chiếc đầu tiên cô đã tốt bụng tặng tôi ở Bonn, nhưng thời trang đã khiến nó lỗi mốt đến nỗi tôi chỉ có thể cất trong tủ áo như một vật rất quý của cô.

Cô sẽ làm tôi rất vui nếu sớm gửi tôi một bức thư thân mến. Nếu thư tôi làm cô vui, tôi hứa chắc sẽ sẵn lòng viết hết mức có thể, cũng như mọi dịp cho tôi tỏ ra tôi là thế nào đều được tôi hoan nghênh:

~ người bạn chân thành
~ kính trọng cô
~ L. v. Beethoven.

T. B. Các biến tấu sẽ hơi khó chơi, nhất là những tiếng láy rền ở coda. Nhưng điều đó không được làm cô nản. Tôi đã sắp xếp sao cho cô chỉ cần đánh tiếng láy rền, còn các nốt khác thì bỏ đi, vì chúng cũng có trong bè violin. Tôi chẳng bao giờ viết kiểu như thế; nhưng tôi đã nhiều lần để ý rằng ở Vienna có kẻ này kẻ nọ, thường cứ sau những tối tôi ứng tác, hôm sau lại ghi ra nhiều nét riêng của tôi rồi vênh vang vì chúng [chẳng hạn tu viện trưởng Gelinek]. Vì thấy trước rằng sắp có những thứ như thế ra đời, tôi quyết định đi trước họ. Còn một lý do nữa: làm cho các thầy dạy đàn phím ở đây lúng túng. Ấy là: vài người trong số họ là kẻ thù không đội trời chung của tôi, và tôi muốn trả thù họ theo cách này, vì tôi biết trước rằng thế nào người ta cũng sẽ đặt bộ biến tấu trước mặt họ ở chỗ này chỗ nọ, và các ông ấy sẽ trình diễn kém cỏi.

~ Beethoven.

- *Ghi chú của người biên soạn:* Tu viện trưởng Joseph Gelinek (1758 – 1825), nhà soạn nhạc và nghệ sĩ piano sống ở Vienna, nổi tiếng nhất với các bộ biến tấu cho piano (Wikipedia, *Joseph Gelinek*).

### Thư 5. Gửi Eleonore von Breuning
*[Vienna, khoảng 1794] — Wallace số 5; Nohl số 5.*

Chiếc khăn quàng cổ đẹp do tay cô làm đã khiến tôi hết sức bất ngờ. Nó gợi trong tôi những cảm xúc u buồn, dù bản thân món quà làm tôi vui biết mấy. Tác dụng của nó là ký ức về những ngày đã qua, và cả nỗi hổ thẹn về phía tôi trước cách cư xử rộng lượng của cô. Thật lòng, tôi không nghĩ cô còn coi tôi đáng để cô nhớ đến. Ôi, giá cô được chứng kiến những cảm xúc của tôi hôm qua trước việc này, hẳn cô sẽ không thấy là quá lời điều tôi nói với cô ở đây, rằng nhớ đến cô làm tôi khóc và buồn vô cùng. Tôi xin cô, dù trong mắt cô tôi chẳng đáng tin bao nhiêu, hãy tin tôi, người bạn gái của tôi (xin cho tôi vẫn được gọi cô như thế), rằng tôi đã đau khổ nhiều và vẫn còn đau khổ vì mất tình bạn của cô. Cô và người mẹ thân yêu của cô, tôi sẽ không bao giờ quên. Hai người đã tốt với tôi đến nỗi mất cô thì không gì bù lại được, ít ra là không sớm; tôi biết tôi đã mất gì và cô đã là gì với tôi, nhưng — muốn lấp khoảng trống ấy, tôi phải quay lại những cảnh mà cô không muốn nghe, còn tôi không muốn kể.

Để đáp lại phần nào lòng tốt nhớ đến tôi của cô, tôi xin mạn phép gửi cô bộ biến tấu này và bản rondo có violin. Tôi có rất nhiều việc phải làm, nếu không thì tôi đã chép cho cô bản sonata hứa từ lâu. Trong bản thảo của tôi nó gần như chỉ là bản phác, và ngay cả Paraquin [người chơi contrabass trong dàn nhạc Tuyển hầu] vốn rất khéo cũng khó mà chép được. Cô có thể cho chép bản rondo rồi gửi lại tôi tổng phổ. Đó là thứ duy nhất trong các tác phẩm của tôi mà tôi gửi cô ở đây và gần như dùng được cho cô; và vì nay cô đang đi Kerpen [nơi một người chú của gia đình sống], tôi nghĩ những thứ nhỏ nhặt này có lẽ sẽ làm cô vui đôi chút.

Chào cô, người bạn gái của tôi. Tôi không thể gọi cô khác đi; dẫu tôi có trở nên dửng dưng với cô đến đâu, xin cô tin rằng tôi vẫn kính trọng cô và mẹ cô như xưa. Nếu tôi còn góp được gì cho niềm vui của cô, xin cô đừng bỏ qua tôi; đó là cách duy nhất còn lại để tôi tỏ lòng biết ơn về tình bạn tôi đã được hưởng.

~ Chúc cô đi đường bình an và đưa người mẹ thân yêu trở về hoàn toàn khoẻ mạnh. Thỉnh thoảng hãy nghĩ
~ đến người bạn
~ vẫn mãi kính trọng cô
~ Beethoven.

- *Chú thích của Nohl:* Bản gốc của hai bức thư này, cũng như các thư gửi Dr. Wegeler, thuộc về con trai ông là ông cố vấn y khoa Wegeler ở Koblenz. Tôi đành theo bản in trong *Biographische Notizen über Ludwig van Beethoven* (Ghi chép tiểu sử về Ludwig van Beethoven) của Wegeler và Ries (Koblenz 1838) và phần Bổ sung (Koblenz 1845).

### Thư 6. Gửi Schenk
*[Tháng 6 năm 1794] — Wallace số 6; Nohl số 6.*

Schenk thân mến!

Tôi không biết là ngay hôm nay tôi đã phải đi Eisenstadt. Tôi rất muốn được nói chuyện thêm với ông. Trong khi chờ, xin ông hãy tin vào lòng biết ơn của tôi về những ân huệ ông đã dành cho tôi. Tôi sẽ cố hết sức đền đáp ông mọi điều. Tôi mong sớm gặp lại ông và được hưởng niềm vui gần gũi ông. Chào ông, và đừng quên hẳn
~ Beethoven
~ của ông.

- *Chú thích của Nohl:* Schenk, về sau nổi tiếng là tác giả vở *Der Dorfbarbier* (Anh thợ cạo làng), có một thời là thầy dạy sáng tác của Beethoven. Mẩu thư có lẽ viết tháng 6 năm 1794. Nó được in lần đầu trên tờ *Freischütz* số 183, ít lâu sau năm 1836, khi Schenk qua đời và mối quan hệ của ông với Beethoven được kể lại.

### Thư 7. Gửi Dr. Wegeler ở Vienna
*[Vienna, khoảng 1794 – 1796] — Wallace số 7; Nohl số 7.*

— — Cậu đã cho tớ thấy tớ trong một hình ảnh ghê tởm biết bao! Ôi tớ nhận ra rồi, tớ không đáng có tình bạn của cậu — — — không phải một ác ý cố tình tính toán đã khiến tớ cư xử như vậy với cậu, đó là sự nhẹ dạ không thể tha thứ của tớ — — — —

Nhưng thôi, chính tớ sẽ đến với cậu, sẽ lao vào vòng tay cậu và xin lại người bạn đã mất, và cậu sẽ trao lại mình cho
~ Beethoven
~ đang ăn năn, yêu cậu, không bao giờ quên cậu.

- *Chú thích của Nohl:* Ông cố vấn y khoa Dr. Wegeler, khi tôi xin cho xem toàn văn, đã trả lời rằng "những chỗ bị lược trong bức thư nói trên phần thì là lời khen ngợi cha ông, phần thì là những lời bày tỏ tình bạn quá đà v.v., theo ông không có giá trị gì; nhưng ngoài ra, những lý do khiến cha ông chỉ công bố bức thư dưới dạng trích đoạn vẫn là điều ông phải tôn trọng." Tôi không muốn tranh cãi với ông chủ sở hữu những bức thư này, nhưng xin nói rằng mọi biểu hiện sống, và vì thế cả thư từ, của một con người vĩ đại thuộc về toàn nhân loại, và về căn bản chỉ người viết tiểu sử tận tâm, người cố vẽ trung thực chân dung một con người như thế, mới quyết định được điều gì trong các biểu hiện ấy thuộc về công chúng, điều gì không. Mọi sự nể nang về quan hệ riêng tư đối với tôi đều có vẻ nhỏ nhen. — Wegeler ở Vienna lần thứ hai trong những năm 1794 – 1796.

### Thư 8. Gửi người ấy [Wegeler]
*Vienna, tháng 5 năm 1797 — Wallace số 8; Nohl số 8.*

Chúa phù hộ cậu, bạn thân! —

Tớ nợ cậu một bức thư, cậu sẽ sớm nhận được, cùng các bản nhạc mới nhất của tớ. Tớ khoẻ, và có thể nói: ngày càng khá hơn. Nếu cậu nghĩ có ai đó vui khi nghe tin tớ, thì cho tớ gửi lời chào. Tạm biệt, và đừng quên
~ Ludwig van Beethoven
~ của cậu.

### Thư 9. Viết vào sổ lưu niệm của Lenz von Breuning
*Vienna, ngày 1 tháng 10 năm 1797 — Wallace số 9; Nohl số 9.*

/ Chân lý có đó cho người hiền trí,
/ Cái đẹp có đó cho trái tim biết cảm:
/ Hai điều thuộc về nhau.

Breuning thân mến, tốt bụng!

Tớ sẽ không bao giờ quên thời gian tớ đã sống cùng cậu, cả hồi ở Bonn lẫn ở đây. Hãy giữ tình bạn của cậu với tớ, cũng như cậu sẽ luôn thấy tớ vẫn như xưa.

~ Vienna 1797, ngày 1 tháng 10. Người bạn thật lòng của cậu
~ L. v. Beethoven.


## Năm 1800 và những thư đầu tiên về chứng điếc

### Thư 10. Gửi Nam tước Zmeskall von Domanowecz
*[1800] — Wallace số 10; Nohl số 10.*

*[Đầu thư là một đoạn nhạc ba bè, nhịp chậm (Grave), cho alto, tenor và bass, hát đi hát lại chữ "Ba-ron, Ba-ron".]*

Ngài Nam tước rẻ nhất của tôi! Ông bảo người chơi guitar hôm nay đến chỗ tôi ngay, Amenda thay vì một khoản phạt (*Amende*), [cái mà đôi khi anh ta đáng chịu vì đếm nhịp nghỉ tồi], hãy lo cho tôi [một] người chơi guitar [đức hạnh] này; nếu được thì gã ấy hãy đến chỗ tôi tối nay! lúc 5 giờ, nếu không thì sáng mai! lúc 5 hay 6 giờ, nhưng gã không được đánh thức tôi nếu tôi còn ngủ! — adieu mon ami à bon marché [tạm biệt người bạn giá rẻ của tôi], có lẽ ta gặp nhau ở quán Thiên Nga.

- *Chú thích của Nohl:* Theo bản gốc ở Thư viện Hoàng gia tại Vienna. Vì Amenda, như các thư sau cho thấy, đã về quê vào mùa hè 1800, ngày tháng của mẩu thư suy ra từ đó; thư chắc chắn gửi Nam tước Zmeskall von Domanowecz, viên thư ký triều đình kiêm nghệ sĩ cello giỏi, một trong những người bạn đầu tiên của Beethoven ở Vienna. — Các chỗ trong ngoặc vuông bị rách mất. — "Người chơi guitar" có lẽ là Giuliani lừng danh khi ấy sống ở Vienna.
- *Ghi chú của người biên soạn:* Beethoven chơi chữ giữa *Amenda* (tên người) và *Amende* (tiền phạt).

### Thư 11. Sắc lệnh gửi Zmeskall, Schuppanzigh và Lichnowsky
*[Khoảng 1800] — Wallace số 11; Nohl số 11.*

Bá tước Âm nhạc kể từ hôm nay bị cách chức nhục nhã. Tay violin số một [Schuppanzigh] bị đày khổ sai sang Siberia. Ngài Nam tước [xem số 10] trong trọn một tháng bị cấm hỏi han, cấm hấp tấp, chỉ được làm bạn với cái *ipse miserum* [kẻ khốn khổ là chính mình] của ông ta mà thôi.

- *Chú thích của Nohl:* Theo bản gốc, viết bằng bút chì nét lớn trên một tờ giấy khổ to, thuộc sở hữu của ông Artaria ở Vienna. "Bá tước Âm nhạc" có lẽ là bá tước Moriz Lichnowsky, em trai Thân vương Carl Lichnowsky, ở nhà ông này có những buổi trình diễn âm nhạc nơi tác phẩm Beethoven được chơi lần đầu; ngay hồi ấy ông đã đối xử với các ông nhạc công rất độc đoán khi họ chơi nhạc ông tồi. Vì vậy Haydn mới gọi ông là "Đại Mogul"!
- *Ghi chú của người biên soạn:* Ignaz Schuppanzigh (1776 – 1830), nghệ sĩ violin, bạn của Beethoven, trưởng nhóm tứ tấu đã trình diễn lần đầu nhiều tứ tấu của ông (Wikipedia, *Ignaz Schuppanzigh*). Tên thư dùng chữ "Ukas", sắc lệnh của Nga hoàng, nên Beethoven đùa "đày sang Siberia".

### Thư 12. Gửi Mục sư Amenda ở Kurland
*[Vienna, 1800] — Wallace số 12; Nohl số 12.*

Sao Amenda lại có thể nghi rằng tớ có bao giờ quên cậu — chỉ vì tớ không viết hay đã không viết cho cậu, — cứ như thể người ta chỉ giữ được ký ức về nhau bằng cách ấy!

Nghìn lần người tốt nhất mà tớ từng quen hiện ra trong tâm trí tớ; phải, chắc chắn trong hai người từng có trọn tình yêu của tớ, mà một người vẫn còn sống, cậu là người thứ ba — ký ức về cậu không bao giờ tắt được — cậu sắp nhận được một lá thư dài kể về hoàn cảnh hiện nay của tớ và mọi điều cậu có thể quan tâm.

~ Tạm biệt người bạn thân, tốt bụng, cao quý, hãy luôn giữ cho tớ tình yêu, tình bạn của cậu, cũng như tớ mãi là
~ Beethoven
~ trung thành của cậu.

- *Chú thích của Nohl:* Bức này và bức sau in lần đầu trong *Signale für die musikalische Welt* năm 1852, số 5. Ngày tháng của hai thư suy ra từ sự trùng khớp các sự việc với bức thư kế tiếp gửi Wegeler.

### Thư 13. Gửi người ấy [Amenda]
*[Vienna, 1800] — Wallace số 13; Nohl số 13.*

Amenda thân mến, Amenda tốt bụng của tớ, người bạn chí tình của tớ, tớ đã nhận và đọc bức thư mới nhất của cậu với nỗi xúc động sâu sắc, với nỗi đau và niềm vui lẫn lộn. Biết lấy gì so với lòng chung thuỷ, sự gắn bó của cậu với tớ! Ôi thật đẹp biết bao khi cậu vẫn luôn tốt với tớ như thế, phải, tớ biết cậu là người đã được thử thách và nổi bật hơn hết thảy mọi người với tớ; cậu không phải một người bạn Vienna, không, cậu là một trong những người mà đất quê tớ thường sinh ra; tớ thường ước cậu ở bên tớ biết bao, vì Beethoven của cậu sống rất bất hạnh; hãy biết rằng phần cao quý nhất của tớ, thính giác của tớ, đã giảm sút nhiều; ngay hồi cậu còn ở với tớ, tớ đã cảm thấy dấu hiệu của nó, và tớ đã giấu; giờ nó ngày càng tệ hơn; liệu có chữa lành được không, còn phải chờ xem; người ta bảo nó do tình trạng bụng dạ của tớ mà ra; về phần ấy thì tớ đã gần khỏi hẳn; còn thính giác có khá hơn không, tớ hy vọng thế, nhưng khó lắm, những bệnh như vậy là thứ khó chữa nhất. Giờ tớ phải sống buồn bã biết bao, phải tránh mọi điều tớ yêu quý, lại còn ở giữa những con người khốn khổ, ích kỷ như . . . . . . v.v. — Có thể nói trong tất cả, [Thân vương Carl] Lichnowsky là người được thử thách nhất với tớ; từ năm ngoái ông đã dành cho tớ 600 fl.: khoản ấy cùng với việc tác phẩm của tớ bán chạy cho tớ sống không phải lo cơm áo; bất cứ thứ gì tớ viết bây giờ, tớ có thể bán ngay năm lần và được trả hậu. — Thời gian qua tớ đã viết khá nhiều; nghe nói cậu đặt mua đàn phím ở chỗ . . . . , vậy tớ sẽ gửi cậu vài thứ trong thùng đóng một cây đàn, để cậu khỏi tốn nhiều.

Giờ đây, như một niềm an ủi cho tớ, lại có một người đến đây mà tớ có thể chia sẻ niềm vui gần gũi và tình bạn vô tư, đó là một trong những người bạn thời thơ ấu của tớ [Stephan von Breuning]. Tớ đã nhiều lần kể về cậu với anh ấy và nói rằng từ khi tớ rời quê, cậu là một trong những người mà trái tim tớ đã chọn; — anh ấy cũng không ưa được . . [Zmeskall?], gã ấy vẫn mãi quá yếu để làm bạn, và tớ coi gã cùng . . . . chỉ như những nhạc cụ, tớ chơi khi nào tớ thích: nhưng chẳng bao giờ họ có thể thành những chứng nhân cao quý cho hoạt động bên trong và bên ngoài của tớ, cũng chẳng thành những người thực sự chia sẻ với tớ; tớ chỉ cân họ theo những gì họ làm được cho tớ. Ôi giá bây giờ tớ còn thính giác trọn vẹn thì tớ sung sướng biết bao, tớ sẽ vội đến với cậu, nhưng như thế này tớ phải đứng ngoài tất cả, những năm đẹp nhất đời tớ sẽ bay qua mà không làm được những gì tài năng và sức lực của tớ lẽ ra đòi tớ làm. — Một sự cam chịu buồn bã mà tớ đành phải tìm làm nơi trú ẩn; dĩ nhiên tớ đã quyết tâm vượt lên trên tất cả, nhưng làm sao được đây? Phải, Amenda, nếu nửa năm nữa bệnh của tớ không chữa được, thì tớ sẽ cần đến cậu, khi ấy cậu phải bỏ hết mà đến với tớ; tớ sẽ đi chu du (khi chơi đàn và sáng tác thì bệnh tớ gây khó ít nhất, nhiều nhất là khi giao tiếp), và cậu phải là người bạn đồng hành của tớ; tớ tin chắc vận may sẽ không bỏ tớ; bây giờ có gì tớ không đọ sức được! Từ khi cậu đi, tớ đã viết đủ mọi loại trừ opera và nhạc nhà thờ. Phải, cậu sẽ không từ chối tớ, cậu sẽ giúp bạn mình mang nỗi lo, nỗi bệnh của nó. Tớ cũng đã chơi đàn phím hoàn thiện hơn nhiều, và tớ hy vọng chuyến đi này có lẽ cũng sẽ làm nên hạnh phúc cho cậu, rồi sau đó cậu sẽ ở mãi với tớ. — Tớ đã nhận đủ các thư của cậu; dù tớ trả lời cậu ít ỏi đến đâu, cậu vẫn luôn hiện diện với tớ và tim tớ vẫn đập dịu dàng cho cậu như xưa. — Chuyện thính giác của tớ, tớ xin cậu giữ như một bí mật lớn, đừng thổ lộ với ai, dù là ai. — Hãy viết cho tớ thật thường xuyên, thư cậu dù ngắn đến đâu cũng an ủi tớ, làm tớ dễ chịu, và tớ mong sớm lại nhận thư cậu, bạn thân. — Bản tứ tấu của cậu [cung Fa, Op. 18 số 1] đừng đưa cho ai nữa, vì tớ đã sửa nó nhiều, bởi chỉ đến bây giờ tớ mới thật biết viết tứ tấu, điều cậu sẽ thấy khi nhận được chúng. — Giờ thì tạm biệt! bạn thân tốt bụng; nếu cậu nghĩ có điều gì dễ chịu tớ có thể làm cho cậu ở đây, thì dĩ nhiên cậu hãy báo trước hết cho
~ L. v. Beethoven
~ trung thành, thật lòng yêu cậu.

### Thư 14. Gửi Wegeler
*Vienna, ngày 29 tháng 6 năm 1800 — Wallace số 14; Nohl số 14.*

Wegeler tốt bụng, thân mến của tớ!

Cảm ơn cậu biết bao vì đã nhớ đến tớ; tớ đã chẳng xứng đáng chút nào và cũng chẳng cố để xứng với cậu, vậy mà cậu vẫn tốt đến thế, không để điều gì, kể cả sự lơ là không thể tha thứ của tớ, ngăn cản, vẫn mãi là người bạn trung thành, tốt bụng, chân thật. — Rằng tớ có thể quên cậu, và quên tất cả các cậu, những người xưa kia đều thân yêu, quý giá với tớ đến vậy, không, đừng tin thế; có những lúc chính tớ nhớ các cậu, phải, muốn được ở bên các cậu một thời gian. — Quê hương tớ, miền đất đẹp nơi tớ chào đời, vẫn hiện ra trước mắt tớ đẹp đẽ và rõ ràng như khi tớ rời các cậu; tóm lại, tớ sẽ coi lúc tớ được gặp lại các cậu và chào cha Rhein của chúng ta là một trong những điều may mắn nhất đời tớ. Khi nào thì tớ chưa thể nói với cậu. — Chỉ nói với các cậu thế này: các cậu sẽ gặp lại tớ thật sự lớn lao; không chỉ là nghệ sĩ lớn hơn, mà là con người tốt hơn, hoàn thiện hơn, và nếu khi ấy quê hương ta có khá hơn chút ít, thì nghệ thuật của tớ sẽ chỉ hiến mình cho lợi ích của người nghèo. Ôi khoảnh khắc hạnh phúc, tớ thấy mình sung sướng biết bao vì có thể mang mi tới, tự tay tạo ra mi! —

Cậu muốn biết về hoàn cảnh của tớ; ờ, nó cũng không đến nỗi tệ. Từ năm ngoái, Lichnowsky, người mà dù cậu khó tin khi nghe tớ kể, vẫn luôn là người bạn nồng hậu nhất của tớ (cũng có vài chuyện bất hoà nhỏ giữa bọn tớ, mà chẳng phải chính chúng đã làm tình bạn bền thêm sao?), đã dành cho tớ một khoản chắc chắn 600 gulden, tớ được lĩnh chừng nào chưa tìm được một chức vị hợp với mình; các tác phẩm đem lại cho tớ nhiều tiền, và có thể nói tớ có nhiều đơn đặt hàng hơn mức tớ có thể làm kịp. Mỗi tác phẩm tớ có 6, 7 nhà xuất bản, và còn hơn nữa nếu tớ muốn chịu khó: người ta không mặc cả với tớ nữa, tớ đòi và người ta trả. Cậu thấy đấy, thật là một điều hay, chẳng hạn tớ thấy một người bạn túng thiếu mà ví tiền chưa cho phép giúp ngay, thì tớ chỉ cần ngồi xuống viết và chẳng bao lâu đã giúp được. Tớ cũng tằn tiện hơn trước; nếu ở lại đây lâu dài, tớ chắc chắn sẽ thu xếp được mỗi năm có một ngày cho buổi hoà nhạc (*Akademie*) của mình, tớ đã tổ chức vài buổi rồi. Chỉ có điều con quỷ ganh ghét, sức khoẻ tồi tệ của tớ, đã chèn một hòn đá vào bàn cờ của tớ, ấy là: ba năm nay thính giác tớ ngày càng yếu đi, và người ta bảo căn nguyên đầu tiên của tật này là bụng dạ tớ, vốn từ hồi ấy, như cậu biết, đã khốn khổ, nhưng ở đây còn tệ thêm, vì tớ bị tiêu chảy liên miên và vì thế suy nhược khác thường. Frank [giám đốc Bệnh viện Đa khoa] muốn trả lại sức cho cơ thể tớ bằng thuốc bổ, và cho thính giác bằng dầu hạnh nhân, nhưng ăn thua gì! chẳng ra sao cả, thính giác cứ tệ hơn, bụng vẫn y nguyên; cứ thế cho đến mùa thu năm ngoái, khi tớ có lúc tuyệt vọng. Rồi một con lừa y khoa khuyên tớ tắm nước lạnh, một người khôn hơn khuyên tắm nước ấm sông Danube thường; việc ấy làm nên điều kỳ diệu; bụng tớ khá lên, còn thính giác vẫn thế hoặc tệ hơn. Mùa đông này tớ thật sự khốn khổ; tớ bị những cơn đau quặn bụng khủng khiếp và lại rơi hẳn về tình trạng cũ, và cứ thế cho đến chừng bốn tuần trước, khi tớ đến Vering [bác sĩ quân y trưởng], vì nghĩ tình trạng này cũng cần một bác sĩ phẫu thuật, vả lại tớ vẫn luôn tin ông ấy. Ông ấy gần như chặn được hẳn cơn tiêu chảy dữ dội; ông bảo tớ tắm nước ấm sông Danube, mỗi lần phải đổ vào một lọ nhỏ thuốc bổ, không cho tớ uống thuốc gì cho đến chừng bốn ngày trước thì cho thuốc viên chữa dạ dày và một thứ trà cho tai, và sau đó có thể nói tớ thấy khoẻ và khá hơn; chỉ có tai tớ là cứ ù ù vo vo ngày đêm không dứt. Có thể nói tớ sống một cuộc đời khốn khổ; gần hai năm nay tớ tránh mọi cuộc gặp gỡ, vì tớ không thể nói với mọi người: tôi bị điếc. Giá tớ làm nghề khác thì còn đỡ, nhưng trong nghề của tớ đó là một tình cảnh khủng khiếp; lại còn kẻ thù của tớ, mà số ấy không ít, họ sẽ nói gì đây! —

Để cậu hình dung chứng điếc kỳ lạ này, tớ kể cậu nghe rằng ở nhà hát tớ phải tựa sát vào dàn nhạc mới hiểu được diễn viên. Những âm cao của nhạc cụ, giọng hát, nếu tớ ngồi hơi xa là tớ không nghe; khi nói chuyện thì thật lạ là có những người chẳng bao giờ nhận ra; vì tớ hay đãng trí nên người ta tưởng là do thế. Đôi khi tớ cũng hầu như không nghe người nói khẽ, phải, nghe được âm mà không nghe ra chữ; vậy mà hễ ai hét lên thì tớ không chịu nổi. Rồi sẽ ra sao, chỉ có Trời biết. Vering bảo chắc chắn sẽ khá hơn, dù không khỏi hẳn. Tớ đã nhiều lần — nguyền rủa sự tồn tại của mình; Plutarch đã dẫn tớ tới sự cam chịu. Nếu có thể, tớ muốn thách thức số phận, dù sẽ có những lúc trong đời tớ là sinh vật bất hạnh nhất của Chúa.

Tớ xin cậu đừng nói với ai về tình trạng này của tớ, kể cả Lorchen [xem số 4 và 5], tớ chỉ tin cậy cậu như một bí mật; tớ sẽ rất mừng nếu một lúc nào cậu viết thư trao đổi với Vering về chuyện này. Nếu tình trạng tớ kéo dài, mùa xuân tới tớ sẽ đến chỗ cậu; cậu thuê cho tớ một ngôi nhà ở nông thôn tại một vùng đẹp nào đó, rồi tớ sẽ làm nông dân nửa năm. Có lẽ nhờ đó mà khác đi. Cam chịu! thật là một chỗ nương náu khốn khổ, vậy mà với tớ đó là chỗ duy nhất còn lại!

Cậu tha lỗi cho tớ chứ, vì trong cảnh ngộ vốn đã u ám của cậu tớ còn đặt thêm nỗi lo này của bạn bè lên vai cậu. Steffen Breuning giờ ở đây và bọn tớ gặp nhau gần như hằng ngày; thật dễ chịu biết bao khi khơi lại những cảm xúc xưa. Anh ấy thật sự đã thành một chàng trai tốt, tuyệt vời, hiểu biết, và có trái tim đặt đúng chỗ như tất cả chúng ta ít nhiều đều có. [Xem tr. 15.]

Giờ tớ có một căn hộ rất đẹp nhìn ra tường thành (*Bastei*), có giá trị gấp đôi cho sức khoẻ của tớ [ở nhà Nam tước Pasqualati]. Tớ nghĩ tớ sẽ thu xếp được để Breuning đến ở với tớ. Bức *Antiochus* của cậu [một bức tranh] cậu sẽ có, cùng rất nhiều bản nhạc của tớ, trừ phi cậu nghĩ như thế cậu tốn kém quá. Thật lòng, lòng yêu nghệ thuật của cậu vẫn làm tớ rất vui. Chỉ cần viết cho tớ phải làm thế nào, tớ sẽ gửi cậu tất cả tác phẩm của tớ, giờ đã là một con số kha khá và ngày nào cũng tăng. — Thay cho bức chân dung ông nội tớ, mà tớ xin cậu gửi tớ càng sớm càng tốt bằng xe thư, tớ sẽ gửi cậu chân dung cháu ông, Beethoven luôn tốt bụng và chí tình của cậu, đang ra mắt ở Artaria, nơi người ta đã nhiều lần xin tớ cho in, cũng như nhiều nơi khác, cả các cửa hàng nghệ thuật. Stoffel [Christoph von Breuning] tớ sẽ sớm viết thư và lên lớp cho cậu ta một chút về tính khí bướng bỉnh. — Tớ sẽ hét tình bạn xưa vào tai cậu ta, cậu ta phải thề thiêng liêng với tớ là không làm các cậu buồn thêm trong cảnh ngộ vốn đã u ám. Tớ cũng sẽ viết cho Lorchen tốt bụng. Tớ chưa bao giờ quên một ai trong các cậu, những người thân yêu tốt bụng, dù tớ chẳng cho các cậu nghe tin gì: nhưng viết thư, cậu biết đấy, chưa bao giờ là việc của tớ; ngay những người bạn tốt nhất cũng nhiều năm không nhận được thư tớ. Tớ chỉ sống trong các nốt nhạc của mình, và cái này vừa xong thì cái kia đã bắt đầu. Như bây giờ tớ viết, tớ thường làm ba, bốn thứ cùng lúc. — Giờ hãy viết cho tớ thường hơn; tớ sẽ lo sao cho có thời gian thỉnh thoảng viết cho cậu. Cho tớ gửi lời chào mọi người, cả bà cố vấn triều đình [von Breuning] tốt bụng, và nói với bà rằng thỉnh thoảng tớ vẫn còn một "raptus" [cơn bốc đồng]. — Về chuyện K., tớ chẳng lạ gì sự thay đổi của họ. Hạnh phúc tròn như quả cầu, nên lẽ tự nhiên là nó không phải lúc nào cũng rơi vào kẻ cao quý nhất, tốt nhất. — Về Ries [nhạc công triều đình ở Bonn], cho tớ gửi lời chào nồng hậu, một lời; còn về con trai ông [Ferdinand], tớ sẽ viết cậu kỹ hơn, dù tớ nghĩ muốn làm nên thì Paris tốt hơn Vienna; Vienna ngập người, và vì thế ngay người tài giỏi nhất cũng khó trụ được. Đến mùa thu hay mùa đông, tớ sẽ xem có thể làm gì cho cậu ta, vì khi ấy mọi người lại đổ về thành phố. — Tạm biệt, Wegeler tốt bụng, trung thành! Hãy tin chắc vào tình yêu và tình bạn của
~ Beethoven
~ của cậu.


### Thư 15. Gửi "Người tình bất tử"
*Sáng ngày 6 tháng 7 — Wallace số 15 (Wallace và Nohl ghi "gửi bá tước tiểu thư Giulietta Guicciardi"); Nohl số 15.*

Thiên thần của anh, tất cả của anh, chính anh — hôm nay chỉ vài lời thôi, và lại bằng bút chì (bằng bút chì của em) — phải đến mai chỗ ở của anh mới chắc chắn, thật là phí thời gian vô ích trong những chuyện thế này — sao lại nỗi buồn sâu thẳm này, khi sự tất yếu đã lên tiếng — tình yêu của chúng ta có thể tồn tại khác đi được chăng, nếu không phải bằng hy sinh, bằng không đòi hỏi tất cả, em có thể thay đổi được việc em không hoàn toàn là của anh, anh không hoàn toàn là của em chăng — Trời ơi, hãy nhìn thiên nhiên đẹp đẽ và làm lòng em yên lại trước điều phải đến — tình yêu đòi tất cả, và hoàn toàn đúng thế, anh với em là thế, em với anh cũng thế — chỉ có điều em hay quên rằng anh phải sống cho anh và cho em — nếu chúng ta hoàn toàn kết hợp, em sẽ chẳng cảm thấy điều đau đớn này, cũng như anh. — Chuyến đi của anh thật khủng khiếp — mãi 4 giờ sáng hôm qua anh mới tới đây, vì thiếu ngựa, nhà trạm chọn một tuyến đường khác, nhưng đường gì mà khủng khiếp, ở trạm cuối người ta khuyên anh đừng đi đêm, — làm anh sợ một khu rừng, nhưng điều đó chỉ khiến anh thêm hăng và anh đã sai, chiếc xe phải gãy trên con đường khủng khiếp, lầy không đáy, chỉ là đường đất, giá không có những người đánh xe như anh có, anh đã phải nằm lại dọc đường — Esterházy trên con đường thường kia đến đây cũng gặp cùng số phận với 8 con ngựa, như anh với 4 — nhưng anh cũng phần nào thấy vui, như mọi lần khi anh vượt qua được điều gì may mắn. — Giờ nhanh từ bên ngoài vào bên trong. Chắc chúng ta sẽ sớm gặp nhau, cả hôm nay anh cũng không thể kể với em những điều anh đã nghĩ về đời mình trong mấy ngày này — nếu tim chúng ta luôn sát bên nhau, hẳn anh chẳng nghĩ những điều ấy. Lòng anh đầy những điều muốn nói với em — ôi — có những khoảnh khắc anh thấy ngôn ngữ chẳng là gì cả — hãy vui lên — hãy mãi là báu vật duy nhất, trung thành của anh, tất cả của anh, như anh với em; phần còn lại các vị thần phải gửi đến, điều gì phải và nên đến với chúng ta. —

~ Ludwig
~ trung thành của em. —

*Tối thứ Hai, ngày 6 tháng 7.*

Em đau khổ, em, người thân yêu nhất của anh — chỉ đến giờ anh mới biết rằng thư phải gửi từ sáng sớm. Thứ Hai — thứ Năm — những ngày duy nhất có thư từ đây đi K. — Em đau khổ — Ôi, anh ở đâu thì em cũng ở đó với anh, với anh và em, anh sẽ làm sao để anh được sống với em, cuộc sống gì đây!!!! thế này!!!! thiếu em — bị lòng tốt của người ta chỗ này chỗ kia đeo đuổi, thứ lòng tốt mà anh nghĩ — anh chẳng muốn được hưởng, cũng như chẳng đáng được hưởng — sự hạ mình của con người trước con người — nó làm anh đau — và khi anh nhìn mình trong mối liên hệ của vũ trụ, anh là gì và người ta gọi là vĩ đại nhất — là gì — vậy mà — chính ở đó lại là phần thiêng liêng của con người — anh khóc khi nghĩ rằng có lẽ phải đến thứ Bảy em mới nhận được tin đầu tiên của anh — dù em yêu anh đến đâu — anh vẫn yêu em hơn — nhưng đừng bao giờ giấu mình với anh — chúc ngủ ngon — là người đang chữa bệnh bằng tắm suối, anh phải đi ngủ [ở đây có ba, bốn chữ bị chính Beethoven làm cho hoàn toàn không đọc được]. Trời ơi — gần đến thế! xa đến thế! tình yêu của chúng ta chẳng phải là một toà nhà trên trời sao — nhưng cũng vững chắc như vòm trời. —

*Chào buổi sáng, ngày 7 tháng 7 —*

ngay khi còn nằm trên giường, những ý nghĩ đã dồn về em, người tình bất tử của anh, lúc vui, rồi lại buồn, chờ đợi số phận, xem nó có nghe lời chúng ta không — anh chỉ có thể sống hoàn toàn với em, hoặc không sống, phải, anh đã quyết lang thang ở nơi xa [xem tr. 16] cho đến khi anh có thể bay vào vòng tay em, và gọi chốn bên em là quê nhà trọn vẹn, có thể gửi linh hồn anh, được em bao bọc, vào cõi các tinh thần — phải, tiếc thay đành phải thế — em sẽ bình tâm lại, nhất là khi em biết lòng chung thuỷ của anh với em, không bao giờ một người khác có thể chiếm trái tim anh, không bao giờ — không bao giờ — ôi Trời ơi, sao phải xa nhau khi người ta yêu nhau đến thế, vậy mà cuộc sống của anh ở V. bây giờ là một cuộc sống khốn khổ — tình yêu của em làm anh vừa hạnh phúc nhất vừa bất hạnh nhất — ở tuổi anh bây giờ anh cần đôi chút đều đặn, ổn định trong cuộc sống — điều ấy có tồn tại được trong quan hệ của chúng ta không? — Thiên thần, anh vừa biết rằng ngày nào cũng có thư đi — vậy anh phải dừng bút để em nhận được thư ngay — hãy bình tâm, chỉ bằng cách bình tâm nhìn vào sự tồn tại của chúng ta, chúng ta mới đạt được mục đích sống bên nhau — hãy bình tâm — hãy yêu anh — hôm nay — hôm qua — bao nỗi khát khao trong nước mắt hướng về em — em — em — cuộc sống của anh — tất cả của anh — tạm biệt — ôi hãy mãi yêu anh — đừng bao giờ hiểu lầm trái tim chung thuỷ nhất của
~ người yêu của em
~ L.

/ mãi mãi của em
/ mãi mãi của anh
/ mãi mãi của chúng ta.

- *Chú thích của Nohl:* Những bức thư gửi "người tình bất tử", người được đề tặng sonata cung Đô thăng thứ, lần đầu xuất hiện ở đây trong một bản sao chép chính xác từng chữ theo bản gốc viết bằng bút chì trên giấy viết thư mỏng, nằm trong di sản Beethoven của Schindler (Gr. M. Nr. 6). Ngày tháng của thư đã bị tranh cãi nhiều. Trước hết, theo sổ nhà thờ mà Alex. Thayer đã xem ở Vienna, chắc chắn Giulietta đã lấy bá tước Gallenberg năm 1801. Thêm nữa, ngày 6 tháng 7 rơi vào thứ Hai vào năm 1800. Những lý do khác khiến tôi giữ năm 1800 làm ngày tháng của thư, tôi sẽ trình bày trong tập 2 cuốn tiểu sử. Cũng cần nói thêm rằng khi ấy Beethoven đang ở một nơi tắm suối ở Hungary. Tôi không biết K. trong thư thứ hai có phải là Komorn không.
- *Ghi chú của người biên soạn:* Giả thuyết của Nohl (năm 1800, gửi Giulietta Guicciardi) nay đã bị bác. Phân tích hình mờ của giấy vào những năm 1950 xác định bức thư viết ngày 6 – 7 tháng 7 năm **1812** ở **Teplitz**; người nhận vẫn chưa xác định, hai giả thuyết được nhiều học giả ủng hộ nhất là Antonie Brentano và Josephine Brunsvik. Thư không được gửi đi và được tìm thấy trong di vật của Beethoven, nay ở Thư viện Quốc gia Berlin (theo Wikipedia, mục *Immortal Beloved*). Kalischer cho biết đã đếm được hơn 70 chỗ sai khác giữa bản in "chính xác từng chữ" của Nohl và bản gốc; bản dịch này theo văn bản Nohl in (Kalischer – Shedlock, *Beethoven's Letters*, 1909, I, tr. 49 – 50).

### Thư 16. Gửi Matthisson
*Vienna, ngày 4 tháng 8 năm 1800 — Wallace số 16; Nohl số 16.*

Thưa ông vô cùng đáng kính!

Kèm theo đây ông nhận một tác phẩm của tôi đã khắc in được vài năm, mà có lẽ, để tôi phải hổ thẹn, ông chưa hề biết đến. Tôi không thể xin lỗi và nói vì sao tôi đã đề tặng ông một điều xuất phát nồng nhiệt từ trái tim mình mà không hề cho ông hay; có lẽ một phần vì lúc đầu tôi không biết ông ở đâu, một phần lại vì sự rụt rè của tôi, khi tôi nghĩ mình đã vội vàng đề tặng ông một thứ mà tôi không biết ông có chấp nhận chăng. Ngay bây giờ tôi cũng gửi ông bài Adelaide với lòng lo âu. Chính ông biết vài năm có thể làm thay đổi đến đâu ở một nghệ sĩ luôn tiến lên; người ta càng tiến xa trong nghệ thuật, các tác phẩm cũ càng ít làm người ta thoả mãn. Ước muốn cháy bỏng nhất của tôi sẽ được thoả nếu phần âm nhạc tôi soạn cho bài Adelaide thiên tiên của ông không làm ông phật ý hẳn, và nếu nhờ đó ông được thúc đẩy để sớm làm thêm một bài thơ tương tự, và nếu ông không thấy lời xin của tôi là thiếu khiêm tốn, thì gửi ngay cho tôi; tôi sẽ dồn hết sức để đến gần thơ đẹp của ông. — Xin ông coi lời đề tặng phần là dấu hiệu niềm vui mà việc phổ nhạc bài A. của ông đã đem lại cho tôi, phần là dấu hiệu lòng biết ơn và kính trọng của tôi đối với niềm vui sướng mà thơ ông xưa nay vẫn đem lại cho tôi và sẽ còn đem lại.

Vienna 1800, ngày 4 tháng 8.

~ Khi chơi bài A., xin ông thỉnh thoảng nhớ
~ đến người thật lòng kính trọng ông
~ Beethoven.

- *Chú thích của Nohl:* Theo bản chụp lại (facsimile) trong di sản Beethoven của Schindler (Gr. M. Nr. 26).
- *Ghi chú của người biên soạn:* *Adelaide* Op. 46, ca khúc trên thơ của Friedrich von Matthisson, in năm 1797.

### Thư 17. Gửi bà Frank ở Vienna
*[Tháng 9 hoặc tháng 10 năm 1800] — Wallace số 17; Nohl số 17.*

Tôi nghĩ tôi phải nhắc bà, thưa bà tốt bụng nhất, rằng trong lần quảng cáo thứ hai cho buổi hoà nhạc (*Akademie*) của chúng ta, bà lại không nên để chồng bà quên rằng những người góp tài năng cho buổi hoà nhạc này cũng phải được giới thiệu với công chúng — ấy là lệ thường; và tôi cũng không hiểu, nếu không làm thế, thì lấy gì để khán giả đông hơn, mà đó lại là mục đích chính của buổi hoà nhạc; — Punto [nghệ sĩ horn lừng danh, người Beethoven viết cho bản Sonata Op. 17] giận không ít về chuyện này, và ông ấy có lý, và tôi đã định, ngay trước khi gặp ông ấy, nhắc bà chuyện này, vì tôi chỉ có thể giải thích việc chưa làm được bằng sự vội vã lớn hoặc đãng trí lớn. Vậy giờ xin bà lo việc ấy, thưa bà tốt bụng nhất, vì nếu không làm thì chắc chắn bà sẽ gặp chuyện phiền lòng. — Vì tôi đã được người khác và chính mình thuyết phục chắc rằng tôi không vô dụng trong buổi hoà nhạc này, nên tôi biết không chỉ tôi, mà cả Punto, Simoni [ca sĩ tenor], Galvani cũng sẽ đòi đúng điều ấy, là công chúng cũng được biết đến lòng nhiệt tình của chúng tôi cho mục đích từ thiện của buổi hoà nhạc, nếu không thì tất cả chúng tôi phải kết luận rằng mình vô dụng —

~ hoàn toàn của bà
~ L. v. Beethoven.

- *Chú thích của Nohl:* Bản gốc của bức thư thuộc ông cố vấn chính phủ Dr. Helm, giám đốc bệnh viện ở Vienna, chồng của con gái nuôi người nhận thư; người nhận là vợ giám đốc Frank (xem tr. 18) và thời ấy nổi tiếng là ca sĩ nghiệp dư. Xem *Vertraute Briefe* (Những lá thư thân tình) của Reichardt I, 448, 466. — Ngày của bức thư phải là tháng 9 hay tháng 10 năm 1800, vì theo *A. M. Z.* III, 48, Punto khi ấy đang biểu diễn ở Vienna. Bản Sonata Op. 17 ra năm 1801 ở Hofmeister und Kühnel tại Leipzig.
- *Ghi chú của người biên soạn:* Giovanni Punto (Jan Václav Stich, 1746 – 1803), nghệ sĩ horn người Bohemia; ông và Beethoven trình diễn lần đầu Sonata Op. 17 ngày 18 tháng 4 năm 1800 ở Nhà hát Kärntnertor (Wikipedia, *Giovanni Punto*). *A. M. Z.* là *Allgemeine Musikalische Zeitung*, tờ báo âm nhạc ở Leipzig.

### Thư 18. Gửi Wegeler
*Vienna, ngày 16 tháng 11 năm 1800 — Wallace số 18; Nohl số 18.*

Wegeler tốt bụng của tớ! Cảm ơn cậu vì bằng chứng mới về sự lo lắng của cậu cho tớ, càng cảm ơn hơn vì tớ chẳng xứng đáng với cậu chút nào. — Cậu muốn biết tớ thế nào, tớ cần gì; dù tớ chẳng thích nói về chuyện ấy chút nào, nhưng nói với cậu thì tớ vẫn sẵn lòng nhất.

Mấy tháng nay Vering cứ cho tớ đắp thuốc giộp (*Vesicatorien*) lên hai cánh tay, như cậu biết là làm bằng một thứ vỏ cây. — Đó là một cách chữa hết sức khó chịu, vì cứ mỗi lần là tớ mất tự do dùng hai cánh tay vài ngày (cho đến khi vỏ cây hút đủ), chưa kể đau đớn; đúng là, tớ không chối được, tiếng ù ù vo vo có yếu hơn trước, nhất là ở tai trái, nơi bệnh tai của tớ thật ra đã bắt đầu, nhưng thính giác chắc chắn chưa khá hơn chút nào; tớ không dám quả quyết là nó không tệ đi. — Bụng tớ thì khá hơn; nhất là khi tắm nước ấm vài ngày, tớ thấy khá khoẻ được 8 đến 10 ngày; rất hiếm khi dùng chút thuốc bổ cho dạ dày; tớ cũng bắt đầu đắp thảo dược lên bụng theo lời khuyên của cậu. — Vering không muốn nghe đến tắm vòi xối; nói chung tớ rất không hài lòng với ông ấy; ông quá ít lo lắng và chăm chút cho một căn bệnh như thế; nếu tớ không đến chỗ ông, mà việc ấy tớ cũng làm rất vất vả, thì tớ chẳng bao giờ thấy mặt ông. — Cậu nghĩ sao về Schmidt [bác sĩ quân y trưởng]? Tớ không thích đổi, nhưng tớ thấy Vering quá thiên về thực hành, nên chẳng mấy khi đọc sách để có ý mới. — Schmidt có vẻ là người khác hẳn về mặt này, và có lẽ cũng không lơ là đến thế. — Người ta nói chuyện kỳ diệu về phép điện Galvani; cậu nghĩ sao? Một thầy thuốc kể với tớ rằng ông đã thấy một đứa trẻ câm điếc lấy lại thính giác (ở Berlin) và một người cũng điếc bảy năm đã nghe lại được. — Tớ vừa nghe nói Schmidt của cậu đang làm thí nghiệm về việc này. —

Giờ tớ sống dễ chịu hơn đôi chút, vì tớ đã ra gặp người ta nhiều hơn. Cậu khó tin được tớ đã sống trơ trọi, buồn bã đến thế nào suốt hai năm qua; thính giác yếu của tớ hiện ra khắp nơi như một bóng ma, và tớ trốn người ta, phải tỏ ra là kẻ ghét đời, mà tớ đâu có thế. — Sự thay đổi này là do một cô gái thân yêu, quyến rũ [hẳn là Giulietta] đem lại, cô ấy yêu tớ và tớ yêu cô ấy; sau hai năm lại có vài khoảnh khắc hạnh phúc, và đây là lần đầu tớ cảm thấy rằng hôn nhân có thể làm người ta hạnh phúc; tiếc thay cô ấy không cùng tầng lớp với tớ, — và bây giờ — dĩ nhiên tớ chưa thể lấy vợ: tớ còn phải xông pha nhiều nữa. Nếu không vì thính giác, tớ đã đi khắp nửa thế giới từ lâu rồi, và tớ phải đi. — Với tớ không có niềm vui nào lớn hơn là theo đuổi và trình bày nghệ thuật của mình. — Đừng nghĩ tớ sẽ hạnh phúc ở chỗ các cậu. Điều gì có thể làm tớ hạnh phúc hơn? Ngay sự chăm lo của các cậu cũng sẽ làm tớ đau, mỗi lúc tớ sẽ đọc thấy sự thương hại trên mặt các cậu và chỉ thấy mình khổ hơn. — Những miền quê đẹp đẽ ấy, ở đó số phận đã dành cho tớ điều gì? Chẳng có gì ngoài hy vọng về một cảnh ngộ tốt hơn; giờ nó đã đến với tớ — giá không có tật này! Ôi, nếu thoát được nó, tớ sẽ ôm trọn thế giới! Tuổi trẻ của tớ, phải, tớ cảm thấy nó, giờ mới bắt đầu; tớ chẳng phải luôn là một kẻ ốm yếu sao? Sức vóc của tớ từ ít lâu nay tăng hơn bao giờ hết, và sức tinh thần cũng thế. Mỗi ngày tớ lại tới gần hơn cái đích mà tớ cảm thấy nhưng không tả được. Chỉ ở đó Beethoven của cậu mới sống được. Đừng nói chuyện nghỉ ngơi! — tớ không biết sự nghỉ ngơi nào khác ngoài giấc ngủ, và tớ đau lòng lắm vì giờ phải dành cho nó nhiều hơn trước. Chỉ cần được giải thoát một nửa khỏi bệnh, thì khi ấy — như một người đàn ông đã trưởng thành, chín chắn, tớ sẽ đến với các cậu, làm mới lại những tình bạn xưa.

Các cậu sẽ thấy tớ hạnh phúc đến mức mà cõi đời này dành cho tớ, không phải bất hạnh. — Không, tớ không chịu nổi điều đó, tớ sẽ nắm lấy họng số phận; chắc chắn nó sẽ không bẻ gục tớ hoàn toàn. — Ôi thật đẹp biết bao, sống cuộc đời gấp nghìn lần! — Một cuộc sống lặng lẽ, không, tớ cảm thấy tớ không còn sinh ra cho nó.

Cậu viết cho tớ càng sớm càng tốt nhé. — Các cậu lo sao cho Steffen [von Breuning] quyết định nhận một chức vụ ở đâu đó trong Dòng Hiệp sĩ Teuton. Cuộc sống ở đây gắn với quá nhiều vất vả cho sức khoẻ của anh ấy. Lại thêm anh ấy sống cô độc đến mức tớ chẳng thấy anh ấy định tiến lên thế nào. Cậu biết ở đây ra sao; tớ không muốn nói rằng gặp gỡ người ta sẽ làm anh ấy bớt mệt mỏi; người ta cũng chẳng thuyết phục được anh ấy đi đâu. — Có lần cách đây ít lâu tớ tổ chức chơi nhạc ở nhà; anh bạn Steffen của chúng ta vẫn không đến. — Cậu khuyên anh ấy bình tâm và điềm tĩnh hơn, tớ cũng đã dùng mọi cách rồi; không có những điều ấy anh ấy chẳng bao giờ hạnh phúc hay khoẻ mạnh được. — Trong thư sau cậu viết cho tớ biết có sao không nếu tớ gửi cậu thật nhiều nhạc của tớ; dĩ nhiên những gì cậu không dùng thì có thể bán đi, như thế là có tiền cước — cả bức chân dung của tớ nữa. Mọi điều tốt đẹp và chân thành gửi Lorchen — cả mẹ — cả Christoph. — Cậu vẫn yêu tớ một chút chứ? hãy tin chắc vào tình yêu này (của tớ) cũng như vào tình bạn
/ của Beethoven
/ của cậu.

- *Chú thích của Nohl:* *Ghi chép tiểu sử* của Wegeler ghi rõ năm 1801 là ngày của bức thư; nhưng vì nhiều lý do thực tế, sẽ được trình bày sau, tôi hoàn toàn không tin rằng thư được viết vào năm nào khác ngoài 1800.
- *Chú thích của Nohl (về câu "giấc ngủ"):* "Ngủ nhiều cũng có hại" là một câu được Beethoven gạch đậm trong cuốn *Odyssey* (XV, 393) nằm trong di sản Beethoven của Schindler.
- *Ghi chú của người biên soạn:* Câu "tớ sẽ nắm lấy họng số phận" dịch sát nguyên văn *ich will dem Schicksal in den Rachen greifen* (nghĩa đen: thò tay vào họng số phận).

## Các thư gửi nhà xuất bản Hofmeister (1800 – 1802)

### Thư 19. Gửi Kapellmeister Hofmeister ở Leipzig
*Vienna, ngày 15 tháng 12 năm 1800 — Wallace số 19; Nohl số 19.*

Ông anh thân yêu nhất!

Tôi đã nhiều lần định trả lời các câu hỏi của ông anh, nhưng tôi lười viết thư khủng khiếp, nên phải lâu lắm tôi mới viết những chữ cái khô khan thay cho nốt nhạc; giờ tôi rốt cuộc đã tự ép mình đáp ứng yêu cầu của ông anh. — Pro primo [thứ nhất], xin biết rằng tôi rất tiếc ông anh, người anh em thân yêu của tôi trong nghệ thuật âm thanh, đã không báo tôi sớm hơn, để tôi có thể đem các bản tứ tấu của mình ra chợ ở chỗ ông, cũng như nhiều thứ khác mà nay tôi đã bán đi rồi. Nhưng nếu ông anh cũng tận tâm như vài người thợ khắc trung thực khác, những kẻ đâm chết chúng tôi, những nhà soạn nhạc nghèo khổ, thì khi chúng ra đời hẳn ông anh cũng biết cách kiếm lời từ chúng. — Vậy tôi xin ghi gọn ở đây những gì ông anh có thể lấy của tôi: 1. một Septet per il violino, viola, violoncello, contra-basso, clarinetto, corno, fagotto; — tutti obligati [cho violin, viola, cello, contrabass, clarinet, horn, bassoon — tất cả đều bắt buộc] (tôi chẳng viết được gì không bắt buộc, vì tôi đã ra đời cùng với một bè đệm bắt buộc). Bản Septet này đã được ưa thích lắm. Để dùng rộng rãi hơn, có thể chuyển ba nhạc cụ hơi, tức là bassoon, clarinet và horn, thành thêm một violin, thêm một viola và thêm một cello — 2. một bản giao hưởng lớn với dàn nhạc đầy đủ [bản số 1]. — 3. một concerto cho đàn phím [Op. 19], mà tôi không cho là một trong những bản tốt nhất của tôi, cũng như một bản khác [Op. 15] sẽ ra ở Mollo tại đây (để báo cho các nhà phê bình Leipzig biết), vì những bản tốt hơn tôi còn giữ cho mình chừng nào tôi chưa tự đi chu du; nhưng khắc in nó cũng chẳng làm ông anh mất mặt. — 4. một bản sonata độc tấu lớn [Op. 22]. — Đó là tất cả những gì tôi có thể đưa ra lúc này; ít lâu nữa ông anh có thể có một bản ngũ tấu cho đàn dây, cũng như có lẽ các bản tứ tấu, và những thứ khác mà lúc này tôi không có bên mình. — Trong thư trả lời, ông anh có thể tự định giá; và vì ông anh chẳng phải người Do Thái hay người Ý, tôi cũng chẳng phải ai trong hai thứ ấy, nên hẳn chúng ta sẽ thoả thuận được. — Ông anh thân yêu nhất, chúc ông anh mạnh khoẻ và hãy tin vào lòng kính trọng
~ của người em
~ L. v. Beethoven.

- *Chú thích của Nohl:* Các thư gửi Hofmeister, người trước kia ở Vienna và đã mở đầu việc thư từ với Beethoven dưới tên hãng "Hofmeister und Kühnel, Bureau de Musique", in ở đây theo lần in đầu năm 1837 trên *Neue Zeitschrift für Musik* số 19 và 21. Khi hỏi chủ hiện nay của hãng ấy, tôi được biết những người đang giữ các bức thư không cho chúng rời tay, và cũng không tìm được người chép nào giải đúng và chép đúng được chúng. — Tôi đã có trong tay số báo mà Schindler điền các chỗ khuyết; nó nằm trong di sản Beethoven của ông, IV, 11. Về Hofmeister xem thêm "Thư Mozart" (Salzburg 1865), tr. 432, 460, 461.
- *Chú thích của Nohl (về câu chuyển nhạc cụ):* Câu cuối này không có trong tờ thư tôi có trước mặt, nhưng có trong bản in của Marx (Tiểu sử I, 24, chú thích), người có vẻ đã thấy bản gốc.
- *Ghi chú của người biên soạn:* Cách xưng "anh em" (*Bruder*) giữa nhà soạn nhạc và nhà xuất bản là lối đùa thân mật của Beethoven, vì Franz Anton Hofmeister cũng là nhà soạn nhạc. "Thợ khắc" (*Stecher*) và "đâm" (*stechen*) là một trò chơi chữ.

### Thư 20. Gửi người ấy [Hofmeister]
*Vienna, ngày 15 (hay đại loại thế) tháng Giêng năm 1801 — Wallace số 20; Nohl số 20.*

Tôi đã đọc thư của ông anh với nhiều niềm vui, người anh em và người bạn thân yêu nhất của tôi. Tôi chân thành cảm ơn ông anh về ý tốt ông anh đã dành cho tôi và cho tác phẩm của tôi, và mong thường được xứng đáng với nó; cũng xin ông anh chuyển lời cảm ơn đúng phận của tôi tới ông K. [Kühnel] về sự lịch thiệp và thân tình ông đã bày tỏ với tôi. — Các dự định của ông anh cũng làm tôi vui, và tôi mong rằng nếu tác phẩm nghệ thuật có thể sinh lời, thì lời ấy thà đến tay những nghệ sĩ chân chính, thực thụ còn hơn đến tay những kẻ chỉ buôn bán.

Việc ông anh muốn xuất bản tác phẩm của **Sebastian Bach** là điều làm trái tim tôi, trái tim đập trọn cho nghệ thuật cao cả, vĩ đại của vị tổ phụ hoà âm ấy, thấy thật dễ chịu, và tôi mong sớm thấy việc ấy chạy hết tốc lực; tôi hy vọng từ đây, ngay khi nghe tuyên bố hoà bình vàng son, chính tôi cũng sẽ góp được nhiều vào đó, ngay khi ông anh nhận đặt mua trước.

Còn về việc làm ăn thực sự của chúng ta, vì ông anh muốn thế, thì xin chiều ông anh như sau. Hiện nay tôi chào ông anh những tác phẩm sau: Septet (tôi đã viết cho ông anh rồi) 20 ducat, giao hưởng 20 ducat, concerto 10 ducat, sonata độc tấu lớn Allegro, Adagio, Minuetto, Rondo 20 ducat. Bản sonata này [Op. 22] thật là ra trò, ông anh thân yêu nhất! Giờ xin giải thích: có lẽ ông anh sẽ ngạc nhiên vì ở đây tôi không phân biệt sonata, septet, giao hưởng; đó là vì tôi thấy một septet hay một giao hưởng không bán được nhiều như một sonata, vì vậy tôi làm thế, dù một bản giao hưởng hẳn nhiên phải đáng giá hơn. (NB: Septet gồm một Adagio mở đầu ngắn, rồi Allegro, Adagio, Minuetto, Andante với các biến tấu, Minuetto, lại một Adagio mở đầu ngắn rồi Presto.) — Concerto tôi chỉ định 10 ducat, vì như đã viết, tôi không cho nó là một trong những bản tốt nhất của tôi. Tôi nghĩ ông anh sẽ không thấy giá này quá đáng, gộp tất cả lại; ít nhất tôi đã cố định giá cho ông anh vừa phải hết mức. — Về lệnh chuyển tiền, vì ông anh để tôi tuỳ ý, ông anh có thể gửi qua Geymüller hay Schüller. Vậy tổng cộng là 70 ducat cho cả 4 tác phẩm; tôi không hiểu thứ tiền nào khác ngoài ducat Vienna, ở chỗ ông anh nó bằng bao nhiêu tal vàng, việc ấy chẳng dính dáng gì đến tôi, vì tôi thật là một kẻ buôn bán và tính toán tồi.

Giờ việc làm ăn chua chát đã xong; tôi gọi nó thế vì tôi mong thế giới có thể khác đi. Đáng lẽ trên đời chỉ nên có một kho nghệ thuật, nơi người nghệ sĩ chỉ việc nộp tác phẩm của mình để lấy những gì mình cần; đằng này người ta còn phải làm nửa con buôn, và làm sao chịu nổi điều ấy — trời đất ơi — đó mới gọi là chua chát. — Còn về lũ bò Leipzig, thì cứ để chúng nói; chúng chắc chắn chẳng làm ai bất tử bằng những lời ba hoa của chúng, cũng như chẳng tước được sự bất tử của ai mà thần Apollo đã định cho.

Giờ xin Trời phù hộ ông anh và người cộng sự của ông anh; tôi không khoẻ đã ít lâu, nên bây giờ ngay viết nốt nhạc cũng hơi khó với tôi, huống chi chữ cái. Tôi hy vọng chúng ta sẽ có nhiều dịp cam đoan với nhau rằng các ông là bạn của tôi đến đâu và tôi là
~ người anh em và bạn của ông anh
~ L. v. Beethoven.

Mong sớm được hồi âm — Adieu.

- *Chú thích của Nohl:* Trong di sản Beethoven của Schindler, hiện đang trong tay tôi, có của ấn bản Bach ấy, đóng thành một tập dày cùng phần 1 cuốn *Wohltemperirtes Clavier* bản Nägeli, 3 tập *Exercices* (Re, Sol và Đô thứ), Toccata Re thứ và hai lần 15 Invention.
- *Chú thích của Nohl (về "lũ bò Leipzig"):* Chỗ khuyết được Schindler điền như thế. Hẳn đó là một ám chỉ tới tờ *Allgemeine Musikalische Zeitung* thành lập khoảng 3 năm trước.

### Thư 21. Gửi người ấy [Hofmeister]
*Vienna, ngày 22 tháng 4 năm 1801 — Wallace số 21; Nohl số 21.*

Ông có lý do để phàn nàn về tôi, và không ít. Lời xin lỗi của tôi là tôi bị ốm, lại thêm rất nhiều việc phải làm, đến nỗi gần như không thể nghĩ đến những gì phải gửi ông; ngoài ra, có lẽ đó là điều duy nhất có vẻ thiên tài ở tôi: đồ đạc của tôi không phải lúc nào cũng ngăn nắp, mà ngoài tôi ra chẳng ai sắp xếp được. Chẳng hạn trong tổng phổ concerto, theo thói quen, tôi chưa viết bè đàn phím, và chỉ bây giờ tôi mới viết, nên để cho nhanh, ông nhận nó bằng chính nét chữ tay chẳng mấy dễ đọc của tôi.

/ Để các tác phẩm ra theo đúng thứ tự hết mức có thể, tôi lưu ý ông cho đề
/ sonata độc tấu . . Op. 22
/ giao hưởng . . Op. 21
/ septet . . Op. 20
/ concerto . . Op. 19.
/ Tên tác phẩm tôi sẽ gửi ông sau.

Xin ghi tên tôi làm người đặt mua trước tác phẩm của Johann Sebastian Bach [xem tr. 30, chú thích], cũng như Thân vương Lichnowsky. Việc chuyển soạn các sonata của Mozart thành tứ tấu sẽ làm ông vẻ vang và chắc chắn cũng có lời; tôi mong chính mình góp được nhiều hơn ở đây vào những dịp như thế, nhưng tôi là con người bừa bãi và dù có thiện ý đến đâu cũng quên hết, dù vậy tôi đã nói về việc ấy chỗ này chỗ nọ và thấy ở đâu cũng sẵn lòng. Sẽ hay lắm nếu ông anh, ngoài việc in Septet như thế, còn soạn nó thành ngũ tấu, chẳng hạn cho flute; như vậy sẽ giúp những người yêu flute, vốn đã nài tôi việc ấy, và họ sẽ bu quanh nó như côn trùng mà ăn. — Còn nói thêm về tôi thì tôi đã làm một vở ballet [*Prometheus*], nhưng ông biên đạo múa làm phần việc của mình không được tốt lắm. — Ông . . . von L. cũng đã tặng chúng ta một sản phẩm chẳng tương xứng với những gì báo chí cho ta hình dung về thiên tài của ông ta; lại thêm một bằng chứng mới về báo chí. Ông . . . có vẻ đã lấy ông M. . . [Wenzel Müller?] ở nhà hát Kasperle làm lý tưởng, mà — ngay ông ấy cũng — chẳng đạt tới. — Đó là những triển vọng đẹp đẽ mà chúng tôi, những kẻ khốn khổ ở đây, phải ngay lập tức vươn lên.

Người anh em thân mến của tôi, giờ xin ông anh hãy gấp rút đưa các tác phẩm ra trước mắt thiên hạ, và sớm viết cho tôi đôi chữ để tôi biết rằng vì sự chậm trễ của mình tôi chưa mất lòng tin của ông anh. Mọi điều tốt đẹp gửi người cộng sự Kühnel của ông anh. Từ nay mọi thứ sẽ đến nhanh và đầy đủ ngay. Và với điều đó, chúc ông anh mạnh khoẻ và hãy giữ lòng quý
~ người bạn và anh em của ông anh
~ Beethoven.


### Thư 22. Gửi người ấy [Hofmeister]
*Vienna, tháng 6 năm 1801 — Wallace số 22; Nohl số 22.*

Tôi thật sự có hơi ngạc nhiên về điều ông đã nhờ người lo việc cho ông ở đây nhắn tôi; gần như tôi thấy bực vì ông cho rằng tôi có thể làm một trò tồi tệ như thế. Nếu tôi chỉ bán đồ của mình cho những con buôn tham lời rồi còn ngấm ngầm làm thêm một vụ đầu cơ khác thì đã đành, nhưng nghệ sĩ với nghệ sĩ thì nghi tôi như thế là hơi quá. Với tôi, cả chuyện này hoặc hoàn toàn bịa ra để thử tôi, hoặc chỉ là phỏng đoán. Dù sao, xin báo ông rằng trước khi ông nhận Septet từ tôi, tôi đã gửi nó cho ông Salomon ở London (để ông trình diễn trong buổi hoà nhạc của ông, việc này chỉ vì tình bạn), nhưng kèm lời dặn phải lo sao để nó không lọt vào tay người lạ, vì tôi định cho khắc in nó ở Đức; nếu ông thấy cần, ông có thể tự hỏi ông ấy.

Nhưng để cho ông thêm một bằng chứng về sự ngay thẳng của tôi, tôi xin cam đoan với ông ở đây **rằng tôi không bán Septet, concerto, giao hưởng và sonata cho ai trên đời ngoài ông, ông Hofmeister và Kühnel, và ông có thể chính thức coi chúng là tài sản riêng của ông, tôi lấy danh dự mà bảo đảm**. Ông có thể dùng lời cam đoan này thế nào tuỳ ông.

Vả lại tôi cũng không tin Salomon có thể làm một trò tồi tệ như cho khắc in Septet, cũng như tôi không bán nó cho ông ấy. Tôi tận tâm đến mức đã từ chối nhiều nhà xuất bản xin tôi bản rút gọn Septet cho đàn phím, dù tôi còn chẳng biết ông có dùng nó theo cách ấy không.

Sau đây là tên các tác phẩm của tôi hứa từ lâu — — —

Ở các tên ấy còn nhiều chỗ phải đổi hay sửa, việc ấy tôi để ông. Tôi mong sớm nhận thư ông, và cũng sớm nhận các tác phẩm mà tôi muốn thấy được khắc in, vì những tác phẩm khác đã ra và đang ra có liên quan đến các số hiệu này. Tôi đã viết cho Salomon, nhưng vì tôi coi lời ông chỉ là tin đồn mà ông hơi cả tin đón nhận, hay thậm chí chỉ là phỏng đoán, có lẽ tự nảy ra khi ông tình cờ nghe tôi đã gửi nó cho Salomon, nên tôi không thể làm gì khác hơn là, với đôi chút lạnh nhạt, tự xưng với những người bạn quá cả tin như vậy là
~ bạn của ông
~ L. v. Beethoven.

- *Ghi chú của người biên soạn:* Johann Peter Salomon (1745 – 1815), nghệ sĩ violin, nhạc trưởng và nhà tổ chức hoà nhạc, người đưa Haydn sang London (Wikipedia, *Johann Peter Salomon*).

### Thư 23. Lời đề tặng Dr. Schmidt
*[1801] — Wallace số 23; Nohl số 23. Nguyên văn tiếng Pháp.*

Thưa ông!

Tôi cảm thấy hoàn toàn rõ rằng danh tiếng của ông cũng như tình bạn ông dành cho tôi đòi hỏi ở tôi việc đề tặng một tác phẩm quan trọng hơn nhiều. Điều duy nhất có thể khiến tôi chọn dâng ông tác phẩm này là vì tôi thấy nó dễ chơi hơn, và vì thế hợp hơn để góp vào niềm vui mà ông được hưởng trong vòng gia đình thân thương. — Nhất là khi tài năng tốt đẹp của một người con gái yêu quý sẽ phát triển thêm, tôi tự hào mong thấy mục đích ấy đạt được. Tôi sẽ sung sướng nếu tôi thành công, và nếu trong dấu hiệu nhỏ nhoi này của lòng kính trọng và biết ơn sâu sắc của tôi, ông nhận ra trọn vẹn sự nồng nhiệt và chân thành của những tình cảm của tôi.

~ Louis van Beethoven.

- *Chú thích của Nohl:* Xem tr. 26 và 39. Tên đầy đủ của tác phẩm ra năm 1801: "Grand Trio cho đàn phím với clarinet hay violin và cello hoà tấu, theo bản Septet cho violin, viola, clarinet, horn, bassoon, cello và contrabass, Op. 20, do Louis van Beethoven soạn và chính tác giả chuyển soạn, kính tặng ông Jean Adam Schmidt, cố vấn của Hoàng đế kiêm Quốc vương, bác sĩ phẫu thuật trưởng của quân đội Ngài, giáo sư công lập tại Học viện Y khoa và Phẫu thuật do cố Hoàng đế Joseph II sáng lập, hội viên nhiều hội khoa học v.v. Op. 38. Vienna, Bureau d'Arts et d'Industrie."

### Thư 24. Gửi học trò Ferdinand Ries
*[Mùa hè 1801] — Wallace số 24; Nohl số 24.*

Đây, Ries thân mến! cậu cầm ngay bốn bè tôi đã sửa và soát các bè khác đã chép theo đó. — — — — — — — — — — Đây là thư gửi bá tước Browne; trong đó có viết rằng ông ấy phải ứng trước cho cậu 50 ducat, vì cậu phải sắm sửa trang phục. Đó là điều cần thiết, chẳng thể làm ông ấy phật ý; vì sau khi việc ấy xong, ngay thứ Hai tuần tới cậu phải cùng ông ấy đi Baden. Nhưng tôi vẫn phải trách cậu sao không tìm đến tôi từ lâu; tôi chẳng phải là người bạn thật của cậu sao? Sao cậu lại giấu tôi cảnh túng thiếu của mình? Không người bạn nào của tôi được phép thiếu thốn chừng nào tôi còn có gì; tôi đã gửi cậu một khoản nhỏ rồi nếu không trông vào Browne; nếu việc ấy không thành, cậu hãy tìm ngay đến người bạn
~ Beethoven
~ của cậu.

- *Chú thích của Nohl:* Các thư gửi Ries cũng phần lớn in theo văn bản trong *Ghi chép tiểu sử* của Wegeler và Ries, vì tôi không biết được bản gốc. — Chính Ries ghi năm 1801 là ngày của bức thư, và hẳn là vào mùa hè, khi bá tước Browne ở Baden. — Cha của Ries đã hết lòng giúp đỡ gia đình Beethoven ở Bonn khi mẹ ông mất. Xem trên, tr. 4 và tr. 20.
- *Ghi chú của người biên soạn:* Beethoven xưng *Sie* với Ries ở đây, nên bản dịch giữ "cậu – tôi" ở mức thân mà không suồng sã.

### Thư 25. Gửi nhà buôn nhạc Hofmeister ở Leipzig
*Vienna, ngày 8 tháng 4 năm 1802 — Wallace số 25; Nohl số 25.*

Quỷ ám hết cả các ông rồi sao, thưa các ông — mà đề nghị tôi viết một bản sonata như thế? — Hồi cơn sốt cách mạng — thì phải, khi ấy còn đáng nói, nhưng bây giờ khi mọi thứ đang cố trở về nếp cũ, Buonaparte đã ký Giáo ước với Đức Giáo hoàng — một bản sonata như thế? — Giá là một Missa pro sancta Maria à tre voci [Lễ kính Đức Mẹ cho ba giọng] hay một bài Kinh Chiều v.v. — thì tôi sẽ cầm ngay bút lông lên và viết bằng những nốt to cỡ một cân một bài Credo in unum [Tôi tin kính một Chúa], — nhưng trời đất ơi, một bản sonata như thế trong thời Kitô giáo mới khởi lại này — hô hô! — tha cho tôi, việc ấy không thành đâu.

Giờ thì câu trả lời của tôi với tempo nhanh nhất. Bà ấy có thể có một bản sonata của tôi, tôi cũng sẽ theo kế hoạch của bà về mặt thẩm mỹ nói chung — nhưng không theo các giọng — giá 5 ducat — với khoản ấy bà có thể giữ nó riêng cho mình thưởng thức một năm, mà cả tôi lẫn bà đều không được cho in. Hết năm ấy sonata chỉ còn là của tôi — tức là tôi có thể và sẽ cho in, còn bà, nếu thấy đó là một vinh dự, thì có thể xin tôi đề tặng bà.

Giờ thì Chúa giữ gìn các ông.

Bản sonata của tôi [Op. 22] được khắc đẹp, nhưng lâu ra phết. Septet của tôi thì xin gửi ra thế gian nhanh hơn chút, vì gã P. . . . đang rình nó — và các ông biết đấy, Hoàng hậu có nó — và . . . . ở thành phố hoàng gia như . . . . tôi không bảo đảm gì cho các ông về chuyện ấy, — vì vậy hãy nhanh lên.

Ông [Mollo?] . . . . lại vừa in các bản tứ tấu của tôi [Op. 18], phải nói là đầy lỗi và đính chính lớn nhỏ, lỗi lúc nhúc như cá dưới nước, tức là vô cùng tận. — Questo è un piacere per un autore [quả là một niềm vui cho tác giả] — đó mới gọi là khắc in, thật lòng mà nói da tôi đầy những vết đâm vết rách vì những ấn bản đẹp đẽ này của các tứ tấu của tôi.

~ Giờ thì chào các ông và hãy nhớ đến tôi như tôi nhớ các ông. Cho đến chết, người trung thành
~ L. v. Beethoven.

- *Chú thích của Nohl:* Câu về "gã P." ám chỉ việc in lậu đang rất thịnh ở Áo hồi ấy. — Marx, *Beethoven*, bản 2, I, 123, ghi ngày bức thư là 8 tháng 11.
- *Ghi chú của người biên soạn:* Theo chính bức thư, một bà khách đã nhờ Hofmeister đặt Beethoven một bản sonata theo chương trình do bà định sẵn, mang tinh thần "cách mạng".

### Thư 26. Gửi các em trai Carl và Johann Beethoven (Di chúc Heiligenstadt)
*Heiligenstadt, ngày 6 và 10 tháng 10 năm 1802 — Wallace số 26; Nohl số 26.*

Hỡi các người, những ai cho rằng hay bảo rằng ta thù ghét, bướng bỉnh hay ghét đời, các người đối xử bất công với ta biết bao, các người không biết nguyên do thầm kín của những gì các người thấy như thế! Từ thuở ấu thơ, trái tim và tâm trí ta đã hướng về tình cảm dịu dàng của lòng thiện. Ngay cả làm những việc lớn, ta cũng luôn sẵn lòng. Nhưng hãy nghĩ xem, đã sáu năm nay một tình trạng vô phương cứu chữa đã giáng xuống ta, bị những thầy thuốc thiếu hiểu biết làm cho tệ hơn, năm này qua năm khác bị đánh lừa bởi hy vọng được khá hơn, rốt cuộc buộc phải nhìn thấy trước một căn bệnh dai dẳng (mà việc chữa trị có lẽ kéo dài nhiều năm hay thậm chí không thể). Sinh ra với một tính khí sôi nổi, hăng hái, thậm chí ưa những thú vui của xã hội, ta đã phải sớm tách mình ra, sống đời cô độc; đôi khi ta muốn vượt lên trên tất cả những điều ấy, ôi, ta lại bị đẩy lùi phũ phàng biết bao bởi trải nghiệm buồn bã gấp đôi về thính giác tồi tệ của mình, mà ta vẫn chưa thể nói với người ta: hãy nói to hơn, hãy hét lên, vì ta bị điếc! Ôi, làm sao ta có thể thú nhận sự suy yếu của một giác quan mà ở ta lẽ ra phải hoàn hảo hơn ở người khác, một giác quan mà có thời ta đã sở hữu ở mức hoàn hảo nhất, một sự hoàn hảo mà chắc chắn ít người trong nghề của ta có hay từng có! — Ôi ta không thể! — Vậy hãy tha thứ khi thấy ta lùi lại ở nơi ta những muốn hoà vào cùng các người. Nỗi bất hạnh này làm ta đau gấp đôi, vì vì nó mà ta bị hiểu lầm. Với ta, không được có sự khuây khoả trong giao du với người, trong những cuộc trò chuyện tinh tế, trong những lần dốc bầu tâm sự với nhau. Gần như hoàn toàn đơn độc, chỉ khi cần thiết nhất ta mới được bước vào xã hội. Ta phải sống như một kẻ bị đày. Hễ đến gần một đám đông, một nỗi lo âu nóng bỏng lại chiếm lấy ta, vì sợ lâm vào nguy cơ để người ta nhận ra tình trạng của mình. — Và nửa năm ta sống ở nông thôn vừa qua cũng như thế. Được người thầy thuốc hiểu biết của ta khuyên giữ gìn thính giác hết mức có thể, ông gần như đáp đúng tâm trạng hiện nay của ta, dù đôi khi bị lòng ham giao du lôi kéo, ta đã để mình sa vào. Nhưng thật nhục nhã biết bao khi có ai đứng cạnh ta nghe thấy tiếng sáo từ xa mà ta không nghe gì, hay có ai nghe người chăn chiên hát mà ta cũng chẳng nghe gì! Những chuyện ấy đẩy ta tới gần tuyệt vọng, chỉ chút nữa là ta đã tự kết liễu đời mình. Chỉ có nó, nghệ thuật, nó đã giữ ta lại! Ôi, ta thấy không thể nào rời bỏ thế gian trước khi làm ra tất cả những gì ta cảm thấy mình được sinh ra để làm. Và thế là ta kéo dài cuộc đời khốn khổ này, khốn khổ thật sự, đến mức một thay đổi hơi nhanh có thể ném ta từ trạng thái tốt nhất xuống tệ nhất. Kiên nhẫn — người ta nói vậy, nay ta phải chọn nó làm người dẫn đường! Ta đã chọn. — Ta mong quyết định của ta sẽ bền vững: chịu đựng cho đến khi các nữ thần Parzen khắc nghiệt bằng lòng cắt đứt sợi chỉ. Có lẽ sẽ khá hơn, có lẽ không. Ta đã sẵn sàng. — Mới 28 tuổi đã buộc phải thành triết gia. Điều đó không dễ, với nghệ sĩ còn khó hơn với bất kỳ ai. — Đấng Thần linh, Ngài nhìn xuống nội tâm ta, Ngài biết nó, Ngài biết rằng lòng yêu người và ý muốn làm điều thiện ngụ ở đó! Hỡi các người, nếu một ngày các người đọc những dòng này, hãy nghĩ rằng các người đã đối xử bất công với ta, và kẻ bất hạnh, hãy tự an ủi vì tìm thấy một người cùng cảnh, kẻ dù mọi trở ngại của tự nhiên vẫn làm tất cả những gì trong khả năng để được nhận vào hàng ngũ những nghệ sĩ và những con người xứng đáng. — Hai em, Carl và Johann — ngay khi ta chết, nếu Giáo sư Schmidt [xem tr. 26 và 35] còn sống, hãy nhân danh ta xin ông mô tả bệnh của ta, và đính tờ giấy viết này vào bệnh án ấy, để ít ra thế gian làm lành với ta hết mức có thể sau khi ta chết. Đồng thời ta tuyên bố cả hai em ở đây là người thừa kế khối tài sản nhỏ (nếu có thể gọi thế) của ta. Hãy chia nó công bằng, hoà thuận và giúp đỡ nhau. Những gì các em đã làm trái ý ta, các em biết đấy, đã được tha thứ từ lâu. Riêng em Carl, ta còn cảm ơn em về sự gắn bó em tỏ ra với ta trong thời gian gần đây. Ta mong các em có một cuộc sống tốt hơn, ít lo âu hơn ta. Hãy dạy con cái các em đức hạnh; chỉ riêng nó mới làm người ta hạnh phúc, không phải tiền bạc. Ta nói từ kinh nghiệm. Chính nó đã nâng ta dậy ngay trong cảnh khốn cùng; nhờ nó, cùng với nghệ thuật, mà ta đã không kết liễu đời mình bằng tự sát. — Vĩnh biệt và hãy thương yêu nhau! — Ta cảm ơn tất cả bạn bè, nhất là Thân vương Lichnowsky và Giáo sư Schmidt. — Các cây đàn của Thân vương L., ta mong chúng được giữ ở một người trong hai em; nhưng đừng vì thế mà cãi nhau. Còn khi chúng có thể giúp các em việc gì hữu ích hơn thì cứ bán đi. Ta vui biết bao nếu ngay cả trong mồ vẫn còn giúp được các em. Thế là xong: — Ta vui mừng vội đón cái chết. Nếu nó đến trước khi ta có dịp phát triển hết các khả năng nghệ thuật của mình, thì dù số phận khắc nghiệt của ta, nó vẫn đến quá sớm, và hẳn ta mong nó đến muộn hơn; nhưng cả khi ấy ta cũng mãn nguyện, chẳng phải nó giải thoát ta khỏi một tình trạng đau khổ không cùng sao? — Hãy đến lúc nào ngươi muốn, ta can đảm đón ngươi. Vĩnh biệt và đừng quên hẳn ta khi ta đã chết, ta đáng được thế với các em, vì trong đời ta đã thường nghĩ đến các em, nghĩ cách làm các em hạnh phúc; hãy hạnh phúc!

~ Heiligenstadt, ngày 6 tháng 10 năm 1802.
~ Ludwig van Beethoven.

(Ở mặt ngoài.) Heiligenstadt, ngày 10 tháng 10 năm 1802.

Vậy là ta từ biệt em — và buồn thay. — Phải, niềm hy vọng thân yêu mà ta mang theo đến đây, rằng ít nhất sẽ được chữa lành đến một mức nào đó, nay phải bỏ ta đi hoàn toàn. Như lá mùa thu rơi rụng, héo úa, nó cũng đã khô cằn với ta. Ta ra đi gần như lúc ta đến; ngay cả lòng can đảm cao cả từng thường thổi hồn ta trong những ngày hè đẹp, nó cũng đã biến mất. Hỡi Thượng đế, hãy cho ta một lần thấy một ngày vui trong trẻo! Đã lâu lắm rồi tiếng vang thầm kín của niềm vui thật xa lạ với ta. Bao giờ, ôi bao giờ, hỡi Thần linh! ta mới lại cảm thấy nó trong đền thờ của thiên nhiên và của con người? — Không bao giờ? — không, như thế thì quá khắc nghiệt! —

[Mặt ngoài:] Gửi các em Carl và Johann, để đọc và thực hiện sau khi ta chết.

- *Chú thích của Nohl:* Văn bản tuyệt đẹp này tiếc thay tôi cũng không xem được bản gốc, vì nó thuộc nghệ sĩ violin bậc thầy Ernst ở London. Vì vậy tôi theo bản in đầu tiên, trên *A. M. Z.* Leipzig XXIX, 705, tháng 10 năm 1827. Ở đó tên thứ hai (Johann) trong địa chỉ bị bỏ trống chỉ vì người em này của Beethoven khi ấy còn sống.
- *Chú thích của Nohl (về "chỉ có nghệ thuật giữ ta lại"):* Xem lời kể của Ries ở Wegeler tr. 98. — Mùa hè ấy Beethoven đã viết nhiều phần của bản Eroica, dù đến tháng 8 năm 1804 mới hoàn thành.
- *Chú thích của Nohl (về "mới 28 tuổi"):* Khi ấy Beethoven không biết năm sinh của mình. Xem dưới, thư ngày 2 tháng 5 năm 1810. Ông đã ở sâu trong năm thứ 33 của đời mình.
- *Chú thích của Nohl (về "các cây đàn"):* Một bộ đàn dây cho tứ tấu giá trị lớn, nay ở Thư viện Hoàng gia Berlin. Xem bài của Aloys Fuchs trên *A. M. Z.* Vienna VI, 146, năm 1846.
- *Ghi chú của người biên soạn:* Ngay trong bản gốc, tên Carl được ghi đủ còn chỗ của tên Johann bị để trống; từ năm 1888 bản gốc nằm ở Thư viện Nhà nước và Đại học Hamburg, quà tặng của Jenny Lind và chồng là Otto Goldschmidt (Wikipedia, *Heiligenstadt Testament*). Beethoven xưng "ta" (*ich*) với "các người" (*ihr Menschen*) và với hai em, nên bản dịch dùng "ta – các người – các em". Các nữ thần Parzen là các nữ thần số mệnh (Parcae).
`,
  },
]
