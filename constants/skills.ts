// constants/skills.ts

export interface Category {
  id: string;
  title: string;
  icon: string;
}

export interface SkillNode {
  id: string;
  mainCategory: string; // 第一層：皿、劍...
  name: string;         // 第二層：基礎技、大皿...
}

export interface Move {
  id: string;
  nodeId: string;    // 對應到子分類的 ID (如: s1 代表基礎技)
  name: string;      // 中文名
  jpName: string;    // 日文名
  enName: string;    // 英文名
  description: string; // 招式概述
}

// 第一層大分類 (Main Categories)
export const MAIN_CATEGORIES: Category[] = [
  { id: 'm1', title: '皿', icon: 'ellipse-outline' },
  { id: 'm2', title: '劍', icon: 'caret-up-outline' },
  { id: 'm3', title: '飛行球', icon: 'earth-outline' },
  { id: 'm4', title: '飛行機', icon: 'airplane-outline' },
  { id: 'm5', title: '燈月', icon: 'moon-outline' },
  { id: 'm6', title: '靜止', icon: 'pause-outline' },
  { id: 'm7', title: '平衡', icon: 'scale-outline' },
  { id: 'm8', title: '轉拋敲', icon: 'refresh-outline' },
  { id: 'm9', title: '線技', icon: 'git-branch-outline' },
  { id: 'm10', title: '一周', icon: 'reload-outline' },
];

// 第二層子分類結構 (Skill Nodes)
export const SKILLS_DATA: SkillNode[] = [
  // 皿
  { id: 's1', mainCategory: '皿', name: '基礎技' },
  { id: 's2', mainCategory: '皿', name: '大皿' },
  { id: 's3', mainCategory: '皿', name: '茶壺' },
  { id: 's4', mainCategory: '皿', name: '中皿' },
  { id: 's5', mainCategory: '皿', name: '皿上來回' },
  
  // 劍
  { id: 's6', mainCategory: '劍', name: '止劍' },
  { id: 's7', mainCategory: '劍', name: '劍頂' },
  { id: 's8', mainCategory: '劍', name: '劍身' },
  { id: 's9', mainCategory: '劍', name: '地球' },
  
  // 飛行球
  { id: 's10', mainCategory: '飛行球', name: '飛行球' },
  { id: 's11', mainCategory: '飛行球', name: '殺' },
  
  // 飛行機
  { id: 's12', mainCategory: '飛行機', name: '飛行機' },
  { id: 's13', mainCategory: '飛行機', name: '跳劍' },
  { id: 's14', mainCategory: '飛行機', name: '航線' },
  { id: 's15', mainCategory: '飛行機', name: '橫置' },
  { id: 's16', mainCategory: '飛行機', name: '重力機' },
  { id: 's17', mainCategory: '飛行機', name: '換持' },
  
  // 燈月
  { id: 's18', mainCategory: '燈月', name: '燈台' },
  { id: 's19', mainCategory: '燈月', name: '月面' },
  
  // 靜止
  { id: 's20', mainCategory: '靜止', name: '鶯' },
  { id: 's21', mainCategory: '靜止', name: '極意' },
  { id: 's22', mainCategory: '靜止', name: '竹馬' },
  { id: 's23', mainCategory: '靜止', name: '戰斧' },
  
  // 轉拋敲
  { id: 's24', mainCategory: '轉拋敲', name: '離轉' },
  { id: 's25', mainCategory: '轉拋敲', name: '轉劍' },
  { id: 's26', mainCategory: '轉拋敲', name: '雜耍' },
  { id: 's27', mainCategory: '轉拋敲', name: '敲' },
  
  // 線技
  { id: 's28', mainCategory: '線技', name: '滯空' },
  { id: 's29', mainCategory: '線技', name: '提線' },
  { id: 's30', mainCategory: '線技', name: '操線' },

  // 平衡 與 一周 目前留空，待後續擴充
];

export const MOVES_DATA: Move[] = [
  // --- 基礎技 (s1) ---
  { id: 'm1', nodeId: 's1', name: '大皿', jpName: '大皿', enName: 'Big cup', description: '持劍手勢→將球向上拉起→劍指向前→大皿' },
  { id: 'm2', nodeId: 's1', name: '小皿', jpName: '小皿', enName: 'Small cup', description: '持劍手勢→將球向上拉起→劍打橫手腕向內轉→小皿' },
  { id: 'm3', nodeId: 's1', name: '中皿', jpName: '中皿', enName: 'Base(Bottom) cup', description: '持劍手勢→將球向上拉起→劍由前向下指→中皿' },
  { id: 'm4', nodeId: 's1', name: '蠟燭', jpName: 'ろうそく', enName: 'Candlestick', description: '蠟燭手勢(手握劍尖)→將球向上拉起→中皿' },
  { id: 'm5', nodeId: 's1', name: '企鵝中皿', jpName: 'ペンギン', enName: 'Penguin', description: '持劍手勢→將球向上拉起→反手(劍打橫再向下指)→中皿' },

  // --- 大皿 (s2) 完整清單 ---
  { id: 'm6', nodeId: 's2', name: '野球', jpName: '野球けん', enName: 'Baseball bat', description: '大皿→用中皿敲擊球→球繞行一圈→大皿接球' },
  { id: 'm7', nodeId: 's2', name: '蹦級', jpName: 'ボンジー', enName: 'Bungee', description: '將球拋下→在最低處時向上拉→回皿(形似高空彈跳)' },
  { id: 'm8', nodeId: 's2', name: '彈腿大皿', jpName: 'リフティング大皿', enName: 'Knee bounce big cup', description: '用大腿將球向上彈→大皿' },
  { id: 'm9', nodeId: 's2', name: '彈手大皿', jpName: 'アームリフティング大皿', enName: 'Arm bounce big cup', description: '用手臂將球向上彈→大皿' },
  { id: 'm10', nodeId: 's2', name: '彈衣服大皿', jpName: 'フクリフティング大皿', enName: 'Clothe bounce big cup', description: '用手拉衣服將球向上彈→大皿' },
  { id: 'm11', nodeId: 's2', name: '彈珠大皿', jpName: 'けんリフティング大皿', enName: 'Ken bounce big cup', description: '用中皿將球向上彈→大皿' },
  { id: 'm12', nodeId: 's2', name: '離心轉', jpName: '遠心力', enName: 'Centrifuge', description: '靠離心力縱向旋轉一圈(球皿無分離)' },
  { id: 'm13', nodeId: 's2', name: '軌道', jpName: '軌道', enName: 'Orbit', description: '上拋球後繞行一圈(形似行星公轉)' },
  { id: 'm14', nodeId: 's2', name: '燕子歸巢', jpName: 'つばめ返し', enName: 'Swallow Return', description: '上拋球順繞一圈→上拋球逆繞一圈(正逆各一圈，形似燕子振翅)' },
  { id: 'm15', nodeId: 's2', name: '敲回大皿', jpName: 'タッブバック', enName: 'Tap back', description: '大皿→敲中皿→大皿' },
  { id: 'm16', nodeId: 's2', name: '抓大皿', jpName: 'ひっつき虫', enName: 'Catch cup', description: '持球(空出大拇指)→筆直上抽→大皿靠球→用大拇指扣住皿(使其呈現垂直月面的錯覺)' },
  { id: 'm17', nodeId: 's2', name: '大皿滑玉', jpName: '大皿すべり', enName: 'Big cup slide spike', description: '大皿→滑動到止劍' },
  { id: 'm18', nodeId: 's2', name: '撈金魚', jpName: '金魚すくい', enName: 'Goldfish scooping', description: '球放地上→以大皿撈球(形似撈金魚動作)' },
  { id: 'm19', nodeId: 's2', name: '繞大皿', jpName: 'しまい大皿', enName: 'Wrap it up B', description: '抓劍(劍尖向前，皿打橫)→向前往內繞皿數圈→大皿' },
  { id: 'm20', nodeId: 's2', name: '丟球大皿', jpName: 'ず～まスロー大皿', enName: 'Tama grip,Throw to big cup', description: '抓球→側丟→抓劍→球順勢擺到大皿' },
  { id: 'm21', nodeId: 's2', name: '簡單大皿跳', jpName: '手乗せ大皿ジャンプ3回', enName: 'Easy jumping big cup', description: '持皿手勢→以手將球放於大皿→跳3下' },
  { id: 'm22', nodeId: 's2', name: '簡單大皿跳(Base)', jpName: '手のせ大皿けんけんぱ2回', enName: 'Easy base cup, Hopscotch x2', description: '手將球放大皿→跳房子(右、右雙、左、左、雙)' },

  // --- 茶壺 (s3) ---
  { id: 'm23', nodeId: 's3', name: '茶壺', jpName: 'ターンテーブル', enName: 'Turntable', description: '持劍、食指頂於小皿→球上大皿→無名指在止滑由內往外推劍→轉一圈接劍→止劍' },
  { id: 'm24', nodeId: 's3', name: '逆茶壺', jpName: '逆ターンテーブル', enName: 'Inward turntable', description: '持劍、食指頂於小皿→球上大皿→無名指在止滑由外往內推劍→轉一圈接劍→止劍' },
  { id: 'm25', nodeId: 's3', name: '正逆茶壺', jpName: '往復ターンテーブル', enName: 'Two-way turntable', description: '茶壺 + 逆茶壺' },
  { id: 'm26', nodeId: 's3', name: '轉筆', jpName: 'ペンシルまわし', enName: 'Pencil spinning', description: '球放大皿→向上水平旋轉丟一迴(劍球不分離)' },

  // --- 中皿 (s4) ---
  { id: 'm27', nodeId: 's4', name: '抓劍中皿', jpName: 'はやて中皿', enName: 'Grap base cup', description: '持飛行機拋起→抓劍→中皿接球' },
  { id: 'm28', nodeId: 's4', name: '空中飛人', jpName: '空中ブランコ', enName: 'Trapeze', description: '收劍狀態提線向外丟→抓劍→球順慣性盪一圈→中皿接球' },
  { id: 'm29', nodeId: 's4', name: '漩渦中皿', jpName: 'トルネード中皿', enName: 'Swirl base cup', description: '掛線繞行(向劍靠近)→抓劍→中皿接球 (因另有線技叫Tornado故改稱Swirl)' },
  { id: 'm30', nodeId: 's4', name: '劍頂滑中皿', jpName: 'おすべり', enName: 'kenstick slide base cup', description: '極意手勢(手握大小皿劍尖頂掌)起手→滑向中皿' },
  { id: 'm31', nodeId: 's4', name: '神龍擺尾', jpName: '秘竜のぼりけん', enName: 'Rising Dragon', description: '中皿→企鵝中皿(球劍不分離.向內轉手腕)→中皿(繼續旋轉.過頭頂)→止劍' },
  { id: 'm32', nodeId: 's4', name: '正座中皿撈', jpName: '正座中皿金魚すくい', enName: 'Seiza base cup goldfish scooping', description: '正座(跪坐)→球放地上→以中皿撈球上皿' },
  { id: 'm33', nodeId: 's4', name: '簡單燭台10秒', jpName: '手乗せろうそく10秒間', enName: 'Easy candle 10sec', description: '持蠟燭→另一手抓球放於中皿→10秒' },

  // --- 皿上來回 (s5) ---
  { id: 'm33', nodeId: 's5', name: '皿上來回', jpName: 'もしかめ', enName: 'Mosikame', description: '大皿中皿來回' },
  { id: 'm34', nodeId: 's5', name: '皿上來回11回', jpName: 'もしかめ11回', enName: 'Mosikame x11', description: '大皿中皿來回11次' },
  { id: 'm35', nodeId: 's5', name: '皿上來回10回以上收', jpName: 'もしかめ10回以上~けん', enName: 'Mosikame x10 or more, Spike', description: '大皿中皿來回10次以上→止劍' },
  { id: 'm36', nodeId: 's5', name: '皿上敲皿來', jpName: 'かじ屋', enName: 'Tap mosikame', description: '大皿中皿來回 + 過程中敲擊中皿' },
  { id: 'm37', nodeId: 's5', name: '大波小波', jpName: '大波小波', enName: 'oonamikonami', description: '大幅度擺臂版本的皿上來回' },

  // --- 止劍 (s6) ---
  { id: 'm38', nodeId: 's6', name: '止劍', jpName: 'とめけん(スパイク)', enName: 'Spike', description: '持劍手勢→將球向上拉起→止劍' },
  { id: 'm39', nodeId: 's6', name: '轉球止劍', jpName: '手でボールを回す～とめけん', enName: 'Easy spike', description: '用手轉球→將球向上拉起→止劍' },
  { id: 'm40', nodeId: 's6', name: '章魚燒', jpName: 'たこやき', enName: 'Takoyaki', description: '球放地板/桌上→用劍找球洞戳入提起(形似叉章魚燒的動作)' },
  { id: 'm41', nodeId: 's6', name: '竹蜻蜓', jpName: '竹とんぼ', enName: 'Flying top', description: '止劍→一手抓劍一手拍球使其旋轉飛起→止劍' },
  { id: 'm42', nodeId: 's6', name: '簡單止劍,竹蜻蜓', jpName: '手的せけん～竹とんぼ', enName: 'Easy spike, Flying top', description: '一手抓劍一手拍球使其旋轉飛起→止劍' },
  { id: 'm43', nodeId: 's6', name: '陀螺', jpName: 'こま', enName: 'Gyroscope', description: '收劍狀態→用大拇指轉球→上拋下落(保持旋轉,形似陀螺)→向上抽→止劍' },
  { id: 'm44', nodeId: 's6', name: '企鵝止劍', jpName: 'とめけんペンギン持ちバージョン', enName: 'Penguin spike', description: '持劍(劍尖朝下)→將球筆直向上提起→手腕內轉至中皿朝下→止劍' },
  { id: 'm45', nodeId: 's6', name: '瓢蟲止劍', jpName: 'てんとう虫～けん', enName: 'Ladybug spike', description: '持劍→拉飛行機→將球固定在劍尖與手指間→止劍' },
  { id: 'm46', nodeId: 's6', name: '居合止劍', jpName: '居合いとめけん', enName: 'Faster than gravity', description: '劍高舉→瞬間向下置於洞口→止劍' },
  { id: 'm47', nodeId: 's6', name: '合掌居合止劍', jpName: 'ナマステ居合いとめけん', enName: 'Gassho iai spike', description: '雙手合掌夾劍高舉→瞬間向下置於洞口→止劍' },
  { id: 'm48', nodeId: 's6', name: '墜球止劍', jpName: 'おとしだま', enName: 'Drop spike', description: '一手抓劍,一手抓球舉於劍尖上方→放手使球筆直落放於劍' },
  { id: 'm49', nodeId: 's6', name: '燭光止劍', jpName: 'ろうそく持ちとめけん', enName: 'Candlelight spike', description: '抓蠟燭手勢→筆直向上抽線→0.5離轉→止劍' },
  { id: 'm50', nodeId: 's6', name: '掛軸拋劍收', jpName: '掛け軸返しとめけん', enName: 'Scroll trade spike', description: '四指靠攏將大皿掛在手上→向上丟(帶旋轉)→抓劍→止劍' },
  { id: 'm51', nodeId: 's6', name: '平衡拋劍收', jpName: 'やじろべえとめけん', enName: 'Balance trade spike', description: '以小指置於劍身中間(皿劍交接處)平衡→向上丟→抓劍→止劍' },
  { id: 'm52', nodeId: 's6', name: '猛拉止劍', jpName: 'ヤンクスパイク', enName: 'Yank spike', description: '持劍(收劍狀態)→將球筆直向上→最高處時猛拉回來→止劍(運氣招,跟線長有關)' },
  { id: 'm53', nodeId: 's6', name: '丟球大皿止劍', jpName: 'ず～まスロー大皿～けん', enName: 'Tama grip, Throw to big cup, Spike', description: '抓球→側丟→抓劍→球順勢擺到大皿→止劍' },
  { id: 'm54', nodeId: 's6', name: '企鵝中皿止劍', jpName: 'ペンギン中皿～けん', enName: 'Penguin basecup spike', description: '企鵝中皿→止劍 <算是企鵝縣一周?>' },
  { id: 'm55', nodeId: 's6', name: '簡單大皿,止劍', jpName: '手のせ大皿～けん', enName: 'Easy big cup, Spike', description: '手將球放大皿→止劍' },

  // --- 劍頂 (s7) ---
  { id: 'm56', nodeId: 's7', name: '劍頂', jpName: 'けん先(フライパン)', enName: 'Frying pan', description: '筆直向上抽→停於劍頂(手掌朝下,球洞朝下貼著劍)' },
  { id: 'm57', nodeId: 's7', name: '裏劍頂', jpName: '裏けん先', enName: 'Inward frying Pan', description: '筆直向上抽→停於另一個劍頂(手掌旋轉向上)' },
  { id: 'm58', nodeId: 's7', name: '劍頂止劍', jpName: 'フライパン～けん', enName: 'Frying pan spike', description: '劍頂→止劍' },
  { id: 'm59', nodeId: 's7', name: '劍頂滑玉', jpName: 'けん先すべり', enName: 'Slide spike', description: '劍頂→滑動到止劍 <亦稱 Slip-On Stick>' },
  { id: 'm60', nodeId: 's7', name: '裏劍頂滑玉', jpName: '裏けん先すべり', enName: 'Inward slide spike', description: '裏劍頂→滑動到止劍' },
  { id: 'm61', nodeId: 's7', name: '正逆劍頂滑玉', jpName: 'けん先おもてうらすべり', enName: 'Two-way slide spike', description: '劍頂滑玉→裏劍頂滑玉' },

  // --- 劍身 (s8) ---
  { id: 'm62', nodeId: 's8', name: '神轎', jpName: 'おみこし', enName: 'Mikoshi', description: '抓中皿→筆直向上抽球→落於劍皿交接處(類似劍頂的方式)' },
  { id: 'm63', nodeId: 's8', name: '直升機', jpName: 'ヘリコプター', enName: 'Helicopter', description: '神轎→向上丟→水平離轉→神轎' },

  // --- 地球 (s9) ---
  { id: 'm64', nodeId: 's9', name: '地球', jpName: '地球まわし', enName: 'Earth turn', description: '止劍狀態→將球向外向上跳(微微以劍尖擦球洞口)→一迴收' },
  { id: 'm65', nodeId: 's9', name: '逆地球', jpName: '逆地球まわし', enName: 'Inward earth turn', description: '止劍狀態→將球向內向上跳(微微以劍尖擦球洞口)→一迴收' },
  { id: 'm66', nodeId: 's9', name: '招財貓地球', jpName: '招き猫まわし', enName: 'Lucky cat earth turn', description: '手成招財貓手勢→將劍放在手背(收劍狀態,中皿向內)→向內向上拋起→球轉一圈→止劍' },
  { id: 'm67', nodeId: 's9', name: '螺旋丸', jpName: '', enName: 'Flying top', description: '止劍狀態→將球上拋時另一手讓球側向旋轉(球洞維持朝下)→止劍' },
];