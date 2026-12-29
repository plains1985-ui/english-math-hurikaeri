// 学楽塾プレインズ 英語「現在地＆遡り」総合診断 v3.0 問題データ
// ※このファイルだけを更新・追加すれば、本体HTML（english_diagnosis_v3.html）を触らずに問題をいくらでも増やせます。
// ※各問題に `unitId`（G01〜G25 / V01〜 / R01〜）と `quick: true/false`（スピード診断の代表問題）を設定します。
// ※【更新】第1弾：G01〜G09 をサブスキルごとに2問ずつ拡充 ＋ 助動詞①②③に `tags: ['aux']` を付与済み。

window.PLAINS_ENG_TERMS = [
  { id: '0-0', label: '超基礎・土台', grade: 'base' },
  { id: '1-1', label: '中1・1学期', grade: 'g1' },
  { id: '1-2', label: '中1・2学期', grade: 'g1' },
  { id: '1-3', label: '中1・3学期', grade: 'g1' },
  { id: '2-1', label: '中2・1学期', grade: 'g2' },
  { id: '2-2', label: '中2・2学期', grade: 'g2' },
  { id: '2-3', label: '中2・3学期', grade: 'g2' },
  { id: '3-1', label: '中3・1学期', grade: 'g3' },
  { id: '3-2', label: '中3・2学期', grade: 'g3' },
  { id: '3-3', label: '中3・3学期・入試', grade: 'g3' }
];

// 英文法確認マップ.pdf 準拠の全25単元 ＋ 必須英単語・読解の独立した箱
window.PLAINS_ENG_UNITS = [
  // 【英文法 全25単元】
  { id: 'G01', num: 1,  name: 'be動詞（現在）', grade: 'base', term: '0-0', domain: 'grammar', explain: '「存在・状態（〜にいる・〜だ）」（動きなし）。am/is/are の主語判定・疑問/否定・短縮形。' },
  { id: 'G02', num: 2,  name: '一般動詞（現在）', grade: 'base', term: '0-0', domain: 'grammar', explain: '「動作・気持ち（〜する）」。do/does の使い分け、三単現の-s・スペル・頻度の副詞。' },
  { id: 'G03', num: 3,  name: '名詞・代名詞・冠詞', grade: 'g1', term: '1-1', domain: 'grammar', explain: '複数形、a/an/the、代名詞の格変化、指示代名詞、some/any・many/much。' },
  { id: 'G04', num: 4,  name: '命令文・感嘆文', grade: 'g1', term: '1-1', domain: 'grammar', explain: '原形スタート（Don’t / Let’s / Be〜）、What+名詞 / How+形容詞。' },
  { id: 'G05', num: 5,  name: '現在進行形', grade: 'g1', term: '1-2', domain: 'grammar', explain: '「今まさに進行中」。-ingスペル変化、状態動詞（know/live/like）は進行形NG。' },
  { id: 'G06', num: 6,  name: '助動詞①（can）', grade: 'g1', term: '1-2', domain: 'grammar', tags: ['aux'], explain: '「〜できる（能力・可能）」「〜してもよい（許可）」。後ろは原形、be able to言い換え。' },
  { id: 'G07', num: 7,  name: '過去形（一般動詞）', grade: 'g1', term: '1-3', domain: 'grammar', explain: '規則-ed／不規則動詞の変化、didn’t / Did + 原形、過去の時のサイン。' },
  { id: 'G08', num: 8,  name: '過去形（be動詞）', grade: 'g1', term: '1-3', domain: 'grammar', explain: 'was / were の主語判定、did と混ぜない、疑問詞＋was/were。' },
  { id: 'G09', num: 9,  name: '過去進行形', grade: 'g1', term: '1-3', domain: 'grammar', explain: 'was / were + -ing。Did と混同しない。when節との組み合わせ。' },
  { id: 'G10', num: 10, name: '助動詞②（未来表現：will / be going to）', grade: 'g2', term: '2-1', domain: 'grammar', tags: ['aux'], explain: 'will（その場の意志）vs be going to（前からの予定）。be動詞とtoの抜け防止。' },
  { id: 'G11', num: 11, name: '助動詞③（must / have to / should / may / shall）', grade: 'g2', term: '2-1', domain: 'grammar', tags: ['aux'], explain: 'must not（禁止）vs don’t have to（不必要）。should / may / shall。' },
  { id: 'G12', num: 12, name: '5文型（SV / SVC / SVO / SVOO / SVOC）', grade: 'g2', term: '2-1', domain: 'grammar', explain: 'S・V・O・C・Mの役割、1〜3文型の見分け、SVOO（to/for）、SVOC（O=C）。' },
  { id: 'G13', num: 13, name: '接続詞（等位・従属）', grade: 'g2', term: '2-2', domain: 'grammar', explain: 'and/but/or/so、when/if/because/that。時・条件の副詞節内は現在形。' },
  { id: 'G14', num: 14, name: 'There is / are 構文', grade: 'g2', term: '2-2', domain: 'grammar', explain: 'Is/Are there〜?（Do禁止）、後ろの名詞の単数・複数一致。' },
  { id: 'G15', num: 15, name: '動名詞（〜ing）', grade: 'g2', term: '2-2', domain: 'grammar', explain: 'enjoy / finish / stop の後ろは〜ing固定。前置詞＋〜ing。' },
  { id: 'G16', num: 16, name: '不定詞①（名詞的用法）', grade: 'g2', term: '2-2', domain: 'grammar', explain: 'to + 原形で「〜すること」。want to / try to / hope to。' },
  { id: 'G17', num: 17, name: '不定詞②（形容詞・副詞的用法）', grade: 'g2', term: '2-2', domain: 'grammar', explain: '「〜するための」「〜するために（目的）」。something to drink の語順。' },
  { id: 'G18', num: 18, name: '不定詞③（構文・疑問詞＋to）', grade: 'g2', term: '2-3', domain: 'grammar', explain: 'It is 形容詞 for 人 to〜、what to / how to、want/tell/ask 人 to〜。' },
  { id: 'G19', num: 19, name: '比較①（比較級・最上級）', grade: 'g2', term: '2-3', domain: 'grammar', explain: '-er/more 〜 than、the -est/most、不規則変化（good-better-best）。' },
  { id: 'G20', num: 20, name: '比較②（同等比較・疑問詞比較）', grade: 'g2', term: '2-3', domain: 'grammar', explain: 'as 原級 as、not as 〜 as、Which/Who、like ~ better/best。' },
  { id: 'G21', num: 21, name: '受動態（受け身）', grade: 'g2', term: '2-3', domain: 'grammar', explain: 'be動詞＋過去分詞。時制はbe動詞で表し、疑問・否定もbe動詞で操作。' },
  { id: 'G22', num: 22, name: '現在完了①（継続）', grade: 'g3', term: '3-1', domain: 'grammar', explain: 'have/has + 過去分詞。for（期間）vs since（起点）。How long。' },
  { id: 'G23', num: 23, name: '現在完了②（経験・完了）', grade: 'g3', term: '3-1', domain: 'grammar', explain: 'Have you ever〜?、have been to / gone to、already / yet の位置。' },
  { id: 'G24', num: 24, name: '分詞の後置修飾', grade: 'g3', term: '3-2', domain: 'grammar', explain: '〜ing（能動：している）vs 過去分詞（受動：された）。' },
  { id: 'G25', num: 25, name: '関係代名詞・間接疑問文', grade: 'g3', term: '3-2', domain: 'grammar', explain: 'who/which/that の使い分け、接触節、間接疑問文の平叙文語順（疑問詞＋S＋V）。' },
  // 【単語・読解の独立した箱】
  { id: 'V01', num: 26, name: '必須英単語（月・曜日・数字・疑問詞）', grade: 'base', term: '0-0', domain: 'vocab', explain: '月・曜日は最初大文字。forty / twelfth / How often 等。' },
  { id: 'R01', num: 27, name: '読解技術・入試ひっかけ対策', grade: 'g3', term: '3-3', domain: 'reading', explain: '言い換え・指示語itの塊・例外条件・記述の並列要素（andの両側）。' }
];

// 問題バンク
window.PLAINS_ENG_QUESTIONS = [
  // =========================================================================
  // 【第1弾 拡充完了】G01: be動詞（現在） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 主語と am / is / are の一致
  { id: 'G01-1', unitId: 'G01', quick: true, domain: 'grammar', prompt: '「ケンとトムは同じクラスです。」 Ken and Tom (  ) in the same class.',
    options: [{ label: 'are', val: 'A', correct: true }, { label: 'is', val: 'B', note: 'A and B は複数なので are' }, { label: 'am', val: 'C', note: 'am は主語 I のみ' }, { label: 'do', val: 'D', note: '状態・場所の文に do は使わない' }],
    advice: '「Ken and Tom」は2人（複数）なので be動詞は are を使います。' },
  { id: 'G01-2', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「私の兄は医者です。」 My brother (  ) a doctor.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'are', val: 'B', note: 'my に釣られず核の brother（単数）を見る' }, { label: 'am', val: 'C', note: '主語は I ではない' }, { label: 'be', val: 'D', note: '現在形は主語に合わせて変化させる' }],
    advice: '主語の核は「brother」（3人称単数）なので is を選びます。' },
  // ② 肯定・否定・疑問・応答の4点セット
  { id: 'G01-3', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「このカバンはあなたのですか。— はい、そうです。」 Is this bag yours? — Yes, (  ).',
    options: [{ label: 'it is', val: 'A', correct: true }, { label: 'this is', val: 'B', note: '応答では this を it で受ける' }, { label: 'I am', val: 'C', note: '主語は「このカバン」なので it' }, { label: 'it does', val: 'D', note: 'Is で聞かれたら is で答える' }],
    advice: 'Is this 〜? の応答では、名詞・this を代名詞 it に置き換えて Yes, it is. と答えます。' },
  { id: 'G01-4', unitId: 'G01', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたは医者ですか。」を並べ替えよう。',
    words: ['Are', 'you', 'a', 'doctor', '?'], decoys: ['Do', 'is'], correctAns: 'are you a doctor ?', displayAns: 'Are you a doctor?',
    advice: '状態・イコール（you = a doctor）の疑問文は Are you 〜? で始めます。' },
  // ③ 形容詞文・名詞文・場所文での be動詞 選択（be/do混線防止）
  { id: 'G01-5', unitId: 'G01', quick: true, domain: 'grammar', prompt: '「あなたは今、眠いですか。」の英語は？',
    options: [{ label: 'Are you sleepy now?', val: 'A', correct: true }, { label: 'Do you sleepy now?', val: 'B', note: '形容詞文に Do を使用（be/do混線）' }, { label: 'Is you sleepy now?', val: 'C', note: 'you のbe動詞ミス' }, { label: 'Do you be sleepy now?', val: 'D', note: 'do と be の同居' }],
    advice: 'sleepyは形容詞（状態）。動きがない文はbe動詞（Are you 〜?）で作ります。' },
  { id: 'G01-6', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「その犬は大きくありません。」の英語は？',
    options: [{ label: "The dog isn't big.", val: 'A', correct: true }, { label: "The dog doesn't big.", val: 'B', note: '形容詞文に doesn’t を使用' }, { label: "The dog aren't big.", val: 'C', note: '単数主語に aren’t' }, { label: "The dog not big.", val: 'D', note: 'be動詞抜け' }],
    advice: 'bigは形容詞。be動詞の否定は isn’t を使います。' },
  // ④ 疑問詞＋be動詞の語順
  { id: 'G01-7', unitId: 'G01', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたのノートはどこにありますか。」を並べ替えよう。',
    words: ['Where', 'is', 'your', 'notebook', '?'], decoys: ['does', 'are'], correctAns: 'where is your notebook ?', displayAns: 'Where is your notebook?',
    advice: '場所をたずねる疑問文は「Where + be動詞 + 主語?」の語順です。' },
  { id: 'G01-8', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「なぜあなたは遅れたのですか（現在・状態）。」 (  ) late?',
    options: [{ label: 'Why are you', val: 'A', correct: true }, { label: 'Why do you', val: 'B', note: 'lateは形容詞なので be動詞を使う' }, { label: 'Why you are', val: 'C', note: '疑問文は主語とbe動詞を入れ替える' }, { label: 'Why is you', val: 'D', note: 'you のbe動詞は are' }],
    advice: '疑問詞の直後に be動詞（are）を置き、Why are you late? とします。' },
  // ⑤ 短縮形の正しい使い分け
  { id: 'G01-9', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「それは私のペンです。」 (  ) my pen.',
    options: [{ label: "It's", val: 'A', correct: true }, { label: 'Its', val: 'B', note: 'Its は「それの」（所有格）' }, { label: "Is't", val: 'C', note: 'スペル誤り' }, { label: 'It', val: 'D', note: 'be動詞が抜けている' }],
    advice: 'It is の短縮形はアポストロフィつきの It’s です。Its は「それの」です。' },
  { id: 'G01-10', unitId: 'G01', quick: false, domain: 'grammar', prompt: '「あなたはとても親切です。」 (  ) very kind.',
    options: [{ label: "You're", val: 'A', correct: true }, { label: 'Your', val: 'B', note: 'Your は「あなたの」（所有格）' }, { label: "You's", val: 'C', note: 'you のbe動詞は are' }, { label: 'You', val: 'D', note: 'be動詞が抜けている' }],
    advice: 'You are の短縮形は You’re。Your（あなたの）と混同しないようにしましょう。' },

  // =========================================================================
  // 【第1弾 拡充完了】G02: 一般動詞（現在） — 6サブスキル × 各2問 = 12問
  // =========================================================================
  // ① 肯定・否定・疑問・応答の4点セット（be/do混線防止）
  { id: 'G02-1', unitId: 'G02', quick: true, domain: 'grammar', prompt: '「私は日曜日にサッカーをしません。」の英語は？',
    options: [{ label: "I don't play soccer on Sundays.", val: 'A', correct: true }, { label: "I am not play soccer on Sundays.", val: 'B', note: 'be/do混線' }, { label: "I doesn't play soccer on Sundays.", val: 'C', note: '主語 I に doesn’t' }, { label: "I not play soccer on Sundays.", val: 'D', note: 'don’t の抜け' }],
    advice: 'playという動作があるので否定は don’t を使います。' },
  { id: 'G02-2', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「ケンは毎日走りますか。— いいえ、走りません。」 Does Ken run every day? — No, (  ).',
    options: [{ label: "he doesn't", val: 'A', correct: true }, { label: "he isn't", val: 'B', note: 'Does で聞かれたら doesn’t で答える' }, { label: "he don't", val: 'C', note: 'he の否定は doesn’t' }, { label: "he didn't", val: 'D', note: '現在形の質問に過去形で答えている' }],
    advice: 'Does Ken 〜? に対して「いいえ」で答えるときは No, he doesn’t. です。' },
  // ② 三単現の -s（3条件の判定）
  { id: 'G02-3', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「ユミは毎日ピアノを弾きます。」 Yumi (  ) the piano every day.',
    options: [{ label: 'plays', val: 'A', correct: true }, { label: 'play', val: 'B', note: '三単現の s 抜け' }, { label: 'is play', val: 'C', note: 'be動詞の混入' }, { label: 'playing', val: 'D', note: 'ing形のみ' }],
    advice: '3人称単数・現在の肯定文は動詞に s をつけます。' },
  { id: 'G02-4', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「私の妹と私は英語が好きです。」 My sister and I (  ) English.',
    options: [{ label: 'like', val: 'A', correct: true }, { label: 'likes', val: 'B', note: 'A and I は複数なので原形' }, { label: 'are like', val: 'C', note: 'be動詞と一般動詞の同居' }, { label: 'liking', val: 'D', note: 'ing形のみ' }],
    advice: '「My sister and I」は2人（we と同じ複数扱い）なので s は不要です。' },
  // ③ 三単現のスペル変化ルール
  { id: 'G02-5', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「彼は毎朝英語を勉強します。」 He (  ) English every morning.',
    options: [{ label: 'studies', val: 'A', correct: true }, { label: 'studys', val: 'B', note: '子音字+y は yをiにしてes' }, { label: 'study', val: 'C', note: '三単現の s 抜け' }, { label: 'studes', val: 'D', note: 'スペル誤り' }],
    advice: '子音字＋y で終わる動詞（study）は y を i に変えて es をつけます。' },
  { id: 'G02-6', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「彼女は朝食にパンを食べます（has）。」 She (  ) bread for breakfast.',
    options: [{ label: 'has', val: 'A', correct: true }, { label: 'haves', val: 'B', note: 'have の三単現は不規則で has' }, { label: 'have', val: 'C', note: '主語が She なので変化が必要' }, { label: 'is have', val: 'D', note: 'be/do混線' }],
    advice: 'have の3人称単数現在形は不規則変化で has になります。' },
  // ④ 否定文・疑問文での「原形戻し」
  { id: 'G02-7', unitId: 'G02', quick: true, type: 'reorder', domain: 'grammar', prompt: '「あなたの弟は英語を話しますか。」を並べ替えよう。',
    words: ['Does', 'your', 'brother', 'speak', 'English', '?'], decoys: ['Do', 'speaks'], correctAns: 'does your brother speak english ?', displayAns: 'Does your brother speak English?',
    advice: '主語の核は brother（3単数）。Does の後ろは原形 speak です。' },
  { id: 'G02-8', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「トムはテレビを見ません。」 Tom doesn’t (  ) TV.',
    options: [{ label: 'watch', val: 'A', correct: true }, { label: 'watches', val: 'B', note: 'doesn’t の後ろは原形' }, { label: 'watching', val: 'C', note: 'doesn’t の後ろに ing形' }, { label: 'watched', val: 'D', note: '過去形になっている' }],
    advice: 'doesn’t や Does を使ったら、後ろの動詞は必ず原形に戻します。' },
  // ⑤ 頻度の副詞の位置
  { id: 'G02-9', unitId: 'G02', quick: false, type: 'reorder', domain: 'grammar', prompt: '「彼はたいてい駅まで歩きます。」を並べ替えよう。',
    words: ['He', 'usually', 'walks', 'to', 'the', 'station', '.'], decoys: ['walk'], correctAns: 'he usually walks to the station .', displayAns: 'He usually walks to the station.',
    advice: 'usually / often などの頻度の副詞は「一般動詞の前」に置きます。' },
  { id: 'G02-10', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「私はときどき公園で本を読みます。」の語順は？',
    options: [{ label: 'I sometimes read books in the park.', val: 'A', correct: true }, { label: 'I read sometimes books in the park.', val: 'B', note: '副詞の位置が動詞の後ろ' }, { label: 'I books sometimes read in the park.', val: 'C', note: '目的語の位置が誤り' }, { label: 'Sometimes read I books in the park.', val: 'D', note: '主語と動詞が逆' }],
    advice: '頻度の副詞（sometimes）は一般動詞（read）の直前に置きます。' },
  // ⑥ be動詞 vs 一般動詞の混在判定
  { id: 'G02-11', unitId: 'G02', quick: false, domain: 'grammar', prompt: '次のうち、文法的に正しい英文はどれですか？',
    options: [{ label: 'They live in Saitama.', val: 'A', correct: true }, { label: 'They are live in Saitama.', val: 'B', note: 'be動詞と一般動詞の同居' }, { label: 'They do live in not Saitama.', val: 'C', note: '語順ミス' }, { label: 'They lives in Saitama.', val: 'D', note: '複数主語に s' }],
    advice: '1つの文に be動詞（are）と一般動詞の原形（live）を同居させません。' },
  { id: 'G02-12', unitId: 'G02', quick: false, domain: 'grammar', prompt: '「あなたは猫が好きですか。」の英語は？',
    options: [{ label: 'Do you like cats?', val: 'A', correct: true }, { label: 'Are you like cats?', val: 'B', note: 'be/do混線' }, { label: 'Are you likes cats?', val: 'C', note: 'be/do混線＋s' }, { label: 'Do you are like cats?', val: 'D', note: 'do と are の同居' }],
    advice: 'like は一般動詞なので、疑問文は Do you 〜? で始めます。' },

  // =========================================================================
  // 【第1弾 拡充完了】G03: 名詞・代名詞・冠詞 — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 名詞の複数形のスペル変化ルール
  { id: 'G03-1', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「箱」box と「都市」city の正しい複数形の組み合わせは？',
    options: [{ label: 'boxes / cities', val: 'A', correct: true }, { label: 'boxs / citys', val: 'B', note: 'es変化・y→ies忘れ' }, { label: 'boxes / cityes', val: 'C', note: 'yをiに変えていない' }, { label: 'boxies / cities', val: 'D', note: 'boxはesのみ' }],
    advice: '-x は -es、子音字＋y は y を i に変えて -es にします。' },
  { id: 'G03-2', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「子ども」child と「葉」leaf の正しい複数形の組み合わせは？',
    options: [{ label: 'children / leaves', val: 'A', correct: true }, { label: 'childs / leafs', val: 'B', note: '不規則・f→ves忘れ' }, { label: 'childes / leaves', val: 'C', note: 'childは不規則変化' }, { label: 'children / leafes', val: 'D', note: 'fをvに変えてes' }],
    advice: 'child → children（不規則）、leaf → leaves（-f → -ves）は頻出です。' },
  // ② 冠詞（a / an / the）の基本ルール
  { id: 'G03-3', unitId: 'G03', quick: false, domain: 'grammar', prompt: '空欄に入る正しい組み合わせは？  I have (  ) apple and (  ) umbrella.',
    options: [{ label: 'an / an', val: 'A', correct: true }, { label: 'a / a', val: 'B', note: '母音の音の前は an' }, { label: 'an / a', val: 'C', note: 'umbrella は母音[ʌ]で始まる' }, { label: 'a / an', val: 'D', note: 'apple は母音[æ]で始まる' }],
    advice: '母音（ア・イ・ウ・エ・オの音）で始まる単数名詞の前は an にします。' },
  { id: 'G03-4', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「彼は放課後にギターを弾きます。」 He plays (  ) guitar after school.',
    options: [{ label: 'the', val: 'A', correct: true }, { label: 'a', val: 'B', note: '楽器の演奏は the' }, { label: 'an', val: 'C', note: 'anは母音の前' }, { label: '（何も入れない）', val: 'D', note: 'スポーツは無冠詞だが楽器はthe' }],
    advice: 'play＋スポーツは無冠詞、play＋the＋楽器 は the をつけます。' },
  // ③ 人称代名詞の格変化
  { id: 'G03-5', unitId: 'G03', quick: true, domain: 'grammar', prompt: '「私は彼女を知っています。」 I know (  ).',
    options: [{ label: 'her', val: 'A', correct: true }, { label: 'she', val: 'B', note: '主格を使用' }, { label: 'hers', val: 'C', note: '所有代名詞と混同' }, { label: "she's", val: 'D', note: '短縮形と混同' }],
    advice: '一般動詞の後ろ（目的語）には目的格 her を置きます。' },
  { id: 'G03-6', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「このカバンは彼女のものです。」 This bag is (  ).',
    options: [{ label: 'hers', val: 'A', correct: true }, { label: 'her', val: 'B', note: '所有格を使用' }, { label: 'she', val: 'C', note: '主格を使用' }, { label: 'his', val: 'D', note: '彼のと混同' }],
    advice: '後ろに名詞を置かない「彼女のもの」は所有代名詞 hers です。' },
  // ④ 指示代名詞の単複一致
  { id: 'G03-7', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「あれらの箱はとても重いです。」 (  ) boxes are very heavy.',
    options: [{ label: 'Those', val: 'A', correct: true }, { label: 'That', val: 'B', note: 'boxes（複数）に合わせてThose' }, { label: 'This', val: 'C', note: '単数・近いものを指す' }, { label: 'It', val: 'D', note: '後ろに名詞を置けない' }],
    advice: '後ろの名詞が boxes（複数）で be動詞も are なので、Those でそろえます。' },
  { id: 'G03-8', unitId: 'G03', quick: false, type: 'reorder', domain: 'grammar', prompt: '「これらは私の本です。」を並べ替えよう。',
    words: ['These', 'are', 'my', 'books', '.'], decoys: ['This', 'is'], correctAns: 'these are my books .', displayAns: 'These are my books.',
    advice: '「これら（複数）」は These。動詞も are、名詞も books と3点を複数でそろえます。' },
  // ⑤ some / any・many / much
  { id: 'G03-9', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「冷蔵庫に牛乳は少しもありません。」 There isn’t (  ) milk in the fridge.',
    options: [{ label: 'any', val: 'A', correct: true }, { label: 'some', val: 'B', note: '否定文では原則 any' }, { label: 'many', val: 'C', note: 'milk は数えられない名詞' }, { label: 'a few', val: 'D', note: 'a few は数えられる名詞用' }],
    advice: '否定文・疑問文で「少しの・いくつかの」は any を使います。' },
  { id: 'G03-10', unitId: 'G03', quick: false, domain: 'grammar', prompt: '「私にはたくさんの時間があります。」 I have (  ) time.',
    options: [{ label: 'much', val: 'A', correct: true }, { label: 'many', val: 'B', note: 'time（時間）は数えられない名詞' }, { label: 'a few', val: 'C', note: '数えられる名詞用' }, { label: 'few', val: 'D', note: 'ほとんどない（否定）' }],
    advice: '数えられない名詞（time / water / money など）には much を使います。' },

  // =========================================================================
  // 【第1弾 拡充完了】G04: 命令文・感嘆文 — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 肯定の命令文
  { id: 'G04-1', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「静かにしなさい。」の英語は？',
    options: [{ label: 'Be quiet.', val: 'A', correct: true }, { label: 'Are quiet.', val: 'B', note: '命令文は原形の Be で始める' }, { label: 'Quiet.', val: 'C', note: '動詞が抜けている' }, { label: 'You quiet.', val: 'D', note: '主語を省いて動詞の原形で始める' }],
    advice: 'be動詞の命令文は、主語を省いて原形の Be で始めます。' },
  { id: 'G04-2', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「あの窓を開けてください。」 (  ) that window, please.',
    options: [{ label: 'Open', val: 'A', correct: true }, { label: 'Opens', val: 'B', note: '命令文は原形' }, { label: 'Opening', val: 'C', note: 'ing形では始めない' }, { label: 'To open', val: 'D', note: 'toは不要' }],
    advice: '命令文は動詞の原形でスタートします。' },
  // ② 否定の命令文
  { id: 'G04-3', unitId: 'G04', quick: true, domain: 'grammar', prompt: '「ここで走ってはいけません（命令文）。」の英語は？',
    options: [{ label: "Don't run here.", val: 'A', correct: true }, { label: "Not run here.", val: 'B', note: 'Don’t の抜け' }, { label: "Aren't run here.", val: 'C', note: 'be/do混線' }, { label: "No running here.", val: 'D', note: '命令文の型ではない' }],
    advice: '否定の命令文は「Don’t ＋ 動詞の原形」で始めます。' },
  { id: 'G04-4', unitId: 'G04', quick: false, type: 'reorder', domain: 'grammar', prompt: '「遅刻しないでね。」を並べ替えよう。',
    words: ["Don't", 'be', 'late', '.'], decoys: ['Not', 'are'], correctAns: "don't be late .", displayAns: "Don't be late.",
    advice: 'be動詞の否定命令文も「Don’t be 〜.」の形にします。' },
  // ③ 誘い・依頼の命令文
  { id: 'G04-5', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「一緒にテニスをしましょう。— ええ、そうしましょう。」 Let’s play tennis together. — (  ).',
    options: [{ label: "Yes, let's", val: 'A', correct: true }, { label: 'Yes, I do', val: 'B', note: 'Let’s への応答' }, { label: 'Yes, we are', val: 'C', note: 'be動詞で答えない' }, { label: 'No, I don’t', val: 'D', note: '否定なら No, let’s not.' }],
    advice: 'Let’s 〜. への賛成の返事は Yes, let’s.、反対は No, let’s not. です。' },
  { id: 'G04-6', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「その本を見せてくれませんか。」 Please (  ) me the book.',
    options: [{ label: 'show', val: 'A', correct: true }, { label: 'shows', val: 'B', note: 'Pleaseの後ろも原形' }, { label: 'showing', val: 'C', note: 'ing形はNG' }, { label: 'to show', val: 'D', note: 'toは不要' }],
    advice: 'Please をつけた丁寧な命令文も動詞は原形です。' },
  // ④ 感嘆文（What vs How）
  { id: 'G04-7', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「なんてすてきな日なんだろう！」 (  ) a nice day it is!',
    options: [{ label: 'What', val: 'A', correct: true }, { label: 'How', val: 'B', note: '後ろに a + 形容詞 + 名詞 があるので What' }, { label: 'Who', val: 'C', note: '感嘆文ではない' }, { label: 'Which', val: 'D', note: '感嘆文ではない' }],
    advice: '後ろに「a/an ＋ 形容詞 ＋ 名詞」が続く感嘆文は What を使います。' },
  { id: 'G04-8', unitId: 'G04', quick: false, domain: 'grammar', prompt: '「彼はなんて背が高いのだろう！」 (  ) tall he is!',
    options: [{ label: 'How', val: 'A', correct: true }, { label: 'What', val: 'B', note: '名詞がなく形容詞だけなので How' }, { label: 'Very', val: 'C', note: '感嘆文の文頭には使えない' }, { label: 'So', val: 'D', note: '感嘆文の文頭には使えない' }],
    advice: '後ろが形容詞・副詞だけのときは How を使います（How tall he is!）。' },

  // =========================================================================
  // 【第1弾 拡充完了】G05: 現在進行形 — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 基本の形
  { id: 'G05-1', unitId: 'G05', quick: true, domain: 'grammar', prompt: '「私は今、英語を勉強しています。」の英語は？',
    options: [{ label: 'I am studying English now.', val: 'A', correct: true }, { label: 'I studying English now.', val: 'B', note: 'be動詞抜け' }, { label: 'I am study English now.', val: 'C', note: 'ing形抜け' }, { label: 'I study English now.', val: 'D', note: '進行形ではなく現在形' }],
    advice: '現在進行形は「be動詞（am/is/are）＋〜ing」です。' },
  { id: 'G05-2', unitId: 'G05', quick: false, domain: 'grammar', prompt: '「彼らは今、公園で走っています。」 They (  ) in the park now.',
    options: [{ label: 'are running', val: 'A', correct: true }, { label: 'is running', val: 'B', note: '複数主語に is' }, { label: 'are runing', val: 'C', note: 'nを重ねるスペルミス' }, { label: 'running', val: 'D', note: 'be動詞抜け' }],
    advice: 'run は短母音＋子音字なので n を重ねて running にします。' },
  // ② 4点セット（be/do混線防止）
  { id: 'G05-3', unitId: 'G05', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたの妹は今、手紙を書いていますか。」を並べ替えよう。',
    words: ['Is', 'your', 'sister', 'writing', 'a', 'letter', 'now', '?'], decoys: ['Does', 'write'], correctAns: 'is your sister writing a letter now ?', displayAns: 'Is your sister writing a letter now?',
    advice: '現在進行形の疑問文は「Be動詞 + 主語 + 〜ing?」。Does は使いません。' },
  { id: 'G05-4', unitId: 'G05', quick: false, domain: 'grammar', prompt: '「ケンは今、テレビを見ていません。」 Ken (  ) TV now.',
    options: [{ label: "isn't watching", val: 'A', correct: true }, { label: "doesn't watching", val: 'B', note: 'be/do混線' }, { label: "isn't watch", val: 'C', note: 'ing抜け' }, { label: "not watching", val: 'D', note: 'be動詞抜け' }],
    advice: '進行形の否定文は be動詞の後ろに not を置きます（isn’t watching）。' },
  // ③ -ing のスペル変化ルール
  { id: 'G05-5', unitId: 'G05', quick: false, domain: 'grammar', prompt: 'make と swim の正しい -ing 形の組み合わせは？',
    options: [{ label: 'making / swimming', val: 'A', correct: true }, { label: 'makeing / swiming', val: 'B', note: 'e削除・m重ね忘れ' }, { label: 'making / swiming', val: 'C', note: 'm重ね忘れ' }, { label: 'makeing / swimming', val: 'D', note: 'e削除忘れ' }],
    advice: 'eで終わる語は e を取って -ing、短母音＋子音字は子音字を重ねて -ing にします。' },
  { id: 'G05-6', unitId: 'G05', quick: false, domain: 'grammar', prompt: 'sit と write の正しい -ing 形の組み合わせは？',
    options: [{ label: 'sitting / writing', val: 'A', correct: true }, { label: 'siting / writeing', val: 'B', note: 't重ね・e削除忘れ' }, { label: 'sitting / writeing', val: 'C', note: 'e削除忘れ' }, { label: 'siting / writing', val: 'D', note: 't重ね忘れ' }],
    advice: 'sit → sitting、write → writing は定期テスト・入試の定番です。' },
  // ④ 現在進行形と現在形（習慣）の使い分け
  { id: 'G05-7', unitId: 'G05', quick: false, domain: 'grammar', prompt: '「彼女は毎日ピアノを弾きます。」 She (  ) the piano every day.',
    options: [{ label: 'plays', val: 'A', correct: true }, { label: 'is playing', val: 'B', note: 'every day（習慣）なので現在形' }, { label: 'play', val: 'C', note: '三単現の s 抜け' }, { label: 'playing', val: 'D', note: '動詞になっていない' }],
    advice: 'every day（毎日）のような習慣は進行形ではなく現在形（plays）を使います。' },
  { id: 'G05-8', unitId: 'G05', quick: false, domain: 'grammar', prompt: '「見て！ユミが歌っているよ。」 Look! Yumi (  ) a song.',
    options: [{ label: 'is singing', val: 'A', correct: true }, { label: 'sings', val: 'B', note: 'Look! は今進行中のサイン' }, { label: 'sing', val: 'C', note: '進行形になっていない' }, { label: 'singing', val: 'D', note: 'be動詞抜け' }],
    advice: 'Look!（見て！）は今まさに目の前で起きているサインなので現在進行形にします。' },
  // ⑤ 状態動詞は進行形NG
  { id: 'G05-9', unitId: 'G05', quick: false, domain: 'grammar', prompt: '「私は彼をよく知っています。」 I (  ) him very well.',
    options: [{ label: 'know', val: 'A', correct: true }, { label: 'am knowing', val: 'B', note: 'know は状態動詞なので進行形NG' }, { label: 'knows', val: 'C', note: '主語 I に s は不要' }, { label: 'knowing', val: 'D', note: '動詞になっていない' }],
    advice: 'know（知っている）は状態動詞なので、原則として進行形にはしません。' },
  { id: 'G05-10', unitId: 'G05', quick: false, domain: 'grammar', prompt: '次のうち、進行形（be動詞＋〜ing）にしない動詞はどれ？',
    options: [{ label: 'like（好きだ）', val: 'A', correct: true }, { label: 'run（走る）', val: 'B', note: '動作動詞なので進行形OK' }, { label: 'eat（食べる）', val: 'C', note: '動作動詞なので進行形OK' }, { label: 'study（勉強する）', val: 'D', note: '動作動詞なので進行形OK' }],
    advice: 'like・know・live などの「状態」を表す動詞は、自分の意志で5秒後にやめられないので進行形NGです。' },

  // =========================================================================
  // 【第1弾 拡充完了】G06: 助動詞①（can） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 基本の語順
  { id: 'G06-1', unitId: 'G06', quick: true, domain: 'grammar', tags: ['aux'], prompt: '「彼は上手に泳げます。」の英語は？',
    options: [{ label: 'He can swim well.', val: 'A', correct: true }, { label: 'He can swims well.', val: 'B', note: 'canの後ろに s をつけている' }, { label: 'He cans swim well.', val: 'C', note: 'canに s をつけている' }, { label: 'He is can swim well.', val: 'D', note: 'be動詞の混入' }],
    advice: '助動詞 can の後ろは主語が何であっても必ず動詞の原形です。' },
  { id: 'G06-2', unitId: 'G06', quick: false, type: 'reorder', domain: 'grammar', tags: ['aux'], prompt: '「私の妹はピアノを弾けます。」を並べ替えよう。',
    words: ['My', 'sister', 'can', 'play', 'the', 'piano', '.'], decoys: ['plays', 'cans'], correctAns: 'my sister can play the piano .', displayAns: 'My sister can play the piano.',
    advice: '主語が3単数でも、can にも後ろの play にも s はつきません。' },
  // ② 4点セット
  { id: 'G06-3', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「私は明日そこへ行けません。」 I (  ) go there tomorrow.',
    options: [{ label: "can't", val: 'A', correct: true }, { label: "don't can", val: 'B', note: 'can の否定に don’t は使わない' }, { label: "am not can", val: 'C', note: 'be動詞と混線' }, { label: "can't to", val: 'D', note: 'to は不要' }],
    advice: 'can の否定文は cannot / can’t ＋ 動詞の原形 です。' },
  { id: 'G06-4', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「あなたは日本語を話せますか。— はい、話せます。」 Can you speak Japanese? — Yes, (  ).',
    options: [{ label: 'I can', val: 'A', correct: true }, { label: 'I do', val: 'B', note: 'Can で聞かれたら can で答える' }, { label: 'I am', val: 'C', note: 'be動詞で答えない' }, { label: 'you can', val: 'D', note: 'you の質問は I で答える' }],
    advice: 'Can you 〜? への応答は Yes, I can. / No, I can’t. です。' },
  // ③ 許可・依頼
  { id: 'G06-5', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「このペンを使ってもよいですか。（許可）」 (  ) use this pen?',
    options: [{ label: 'Can I', val: 'A', correct: true }, { label: 'Can you', val: 'B', note: 'Can you は「〜してくれますか（依頼）」' }, { label: 'I can', val: 'C', note: '疑問文の語順ではない' }, { label: 'Do I can', val: 'D', note: 'do と can の同居' }],
    advice: '相手に許可を求めるときは Can I 〜?（〜してもよいですか？）を使います。' },
  { id: 'G06-6', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「手伝っていただけませんか。（丁寧な依頼）」 (  ) help me?',
    options: [{ label: 'Could you', val: 'A', correct: true }, { label: 'Are you', val: 'B', note: 'help の原形が後ろに続かない' }, { label: 'Do you can', val: 'C', note: 'do と can の同居' }, { label: 'Could I', val: 'D', note: '「私が手伝いましょうか」の意味になる' }],
    advice: 'Can you 〜? より丁寧な依頼は Could you 〜? を使います。' },
  // ④ be able to との言い換え
  { id: 'G06-7', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「彼はすぐ英語を話せるようになるでしょう。」 He will (  ) speak English soon.',
    options: [{ label: 'be able to', val: 'A', correct: true }, { label: 'can', val: 'B', note: 'will can は助動詞の連続でNG' }, { label: 'able to', val: 'C', note: 'be動詞（be）が抜けている' }, { label: 'is able to', val: 'D', note: 'will の後ろは原形の be' }],
    advice: '助動詞の重ね使い（will can）はNG。代わりに will be able to を使います。' },
  { id: 'G06-8', unitId: 'G06', quick: false, domain: 'grammar', tags: ['aux'], prompt: '次の文と同じ意味になるのは？  She can cook well.',
    options: [{ label: 'She is able to cook well.', val: 'A', correct: true }, { label: 'She are able to cook well.', val: 'B', note: '主語 She に are はNG' }, { label: 'She be able to cook well.', val: 'C', note: 'be動詞を変化させる' }, { label: 'She is able cooking well.', val: 'D', note: 'to＋原形の形' }],
    advice: 'can ＝ be able to。主語が She なので is able to にします。' },

  // =========================================================================
  // 【第1弾 拡充完了】G07: 過去形（一般動詞） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 規則動詞のスペル変化ルール
  { id: 'G07-1', unitId: 'G07', quick: false, domain: 'grammar', prompt: 'study と stop の正しい過去形の組み合わせは？',
    options: [{ label: 'studied / stopped', val: 'A', correct: true }, { label: 'studyed / stoped', val: 'B', note: 'y→ied・p重ね忘れ' }, { label: 'studied / stoped', val: 'C', note: 'p重ね忘れ' }, { label: 'studyed / stopped', val: 'D', note: 'y→ied忘れ' }],
    advice: '子音字＋y は ied、短母音＋子音字は最後を重ねて ed にします。' },
  { id: 'G07-2', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「彼女は昨夜、その映画を楽しみました。」 She (  ) the movie last night.',
    options: [{ label: 'enjoyed', val: 'A', correct: true }, { label: 'enjoied', val: 'B', note: '母音字+y はそのまま ed' }, { label: 'enjoys', val: 'C', note: 'last night があるので過去形' }, { label: 'enjoy', val: 'D', note: '過去形にする' }],
    advice: 'enjoy は母音字（o）＋y なので、y は変えずに ed だけつけます。' },
  // ② 不規則動詞の定着
  { id: 'G07-3', unitId: 'G07', quick: false, domain: 'grammar', prompt: 'go・eat・buy の正しい過去形の組み合わせは？',
    options: [{ label: 'went / ate / bought', val: 'A', correct: true }, { label: 'goed / eated / buyed', val: 'B', note: '規則変化にしてしまっている' }, { label: 'went / eaten / bought', val: 'C', note: 'eaten は過去分詞' }, { label: 'gone / ate / brought', val: 'D', note: 'goneは過去分詞、broughtはbringの過去' }],
    advice: '不規則動詞（go→went, eat→ate, buy→bought）はセットで覚えましょう。' },
  { id: 'G07-4', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「私は昨日、この本を読みました。」 I (  ) this book yesterday.',
    options: [{ label: 'read', val: 'A', correct: true }, { label: 'readed', val: 'B', note: 'read の過去形は同形（発音はレッド）' }, { label: 'reads', val: 'C', note: '現在形' }, { label: 'am reading', val: 'D', note: 'yesterday があるので過去形' }],
    advice: 'read の過去形はスペルは同じ read で、発音が [red] になります。' },
  // ③ 4点セット（原形戻し）
  { id: 'G07-5', unitId: 'G07', quick: true, domain: 'grammar', prompt: '「彼女は先週、京都へ行きませんでした。」の英語は？',
    options: [{ label: "She didn't go to Kyoto last week.", val: 'A', correct: true }, { label: "She didn't went to Kyoto last week.", val: 'B', note: '二重過去ミス' }, { label: "She wasn't go to Kyoto last week.", val: 'C', note: 'be/do混線' }, { label: "She doesn't go to Kyoto last week.", val: 'D', note: '現在形を使用' }],
    advice: '過去否定は didn’t ＋ 動詞の原形（go）です。' },
  { id: 'G07-6', unitId: 'G07', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたは昨日、その手紙を書きましたか。」を並べ替えよう。',
    words: ['Did', 'you', 'write', 'the', 'letter', 'yesterday', '?'], decoys: ['wrote', 'Were'], correctAns: 'did you write the letter yesterday ?', displayAns: 'Did you write the letter yesterday?',
    advice: 'Did を使ったら、後ろの動詞は必ず原形（write）に戻します。' },
  // ④ 過去の時のサイン
  { id: 'G07-7', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「私たちは3日前にここへ来ました。」 We (  ) here three days ago.',
    options: [{ label: 'came', val: 'A', correct: true }, { label: 'come', val: 'B', note: '〜 ago は過去のサイン' }, { label: 'comes', val: 'C', note: '現在形' }, { label: 'comed', val: 'D', note: 'come は不規則動詞' }],
    advice: '〜 ago（〜前）があれば過去形（came）にします。' },
  { id: 'G07-8', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「彼は今朝、早く起きました。」 He (  ) up early this morning.',
    options: [{ label: 'got', val: 'A', correct: true }, { label: 'gets', val: 'B', note: 'this morning は原則過去のサイン' }, { label: 'get', val: 'C', note: '過去形にする' }, { label: 'getted', val: 'D', note: 'get の過去形は got' }],
    advice: 'this morning（今朝）がすでに終わった時間なら過去形（got）を使います。' },
  // ⑤ 主語による変化なし
  { id: 'G07-9', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「私の父は昨夜、夕食を作りました。」 My father (  ) dinner last night.',
    options: [{ label: 'made', val: 'A', correct: true }, { label: 'mades', val: 'B', note: '過去形に三単現の s は不要' }, { label: 'make', val: 'C', note: '過去形にする' }, { label: 'maked', val: 'D', note: 'make は不規則動詞' }],
    advice: '過去形には三単現の -s のような主語による変化はありません。' },
  { id: 'G07-10', unitId: 'G07', quick: false, domain: 'grammar', prompt: '「ケンは昨夜、英語を勉強しましたか。」 (  ) Ken study English last night?',
    options: [{ label: 'Did', val: 'A', correct: true }, { label: 'Does', val: 'B', note: 'last night があるので Did' }, { label: 'Was', val: 'C', note: 'study は一般動詞なので Did' }, { label: 'Dids', val: 'D', note: 'did に s はつかない' }],
    advice: '過去の一般動詞の疑問文は、主語が何であっても Did で始めます。' },

  // =========================================================================
  // 【第1弾 拡充完了】G08: 過去形（be動詞） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① was / were の一致
  { id: 'G08-1', unitId: 'G08', quick: false, domain: 'grammar', prompt: '「ケンとトムは昨日、公園にいました。」 Ken and Tom (  ) in the park yesterday.',
    options: [{ label: 'were', val: 'A', correct: true }, { label: 'was', val: 'B', note: 'A and B は複数なので were' }, { label: 'are', val: 'C', note: 'yesterday があるので過去形' }, { label: 'did', val: 'D', note: '存在の文に did はNG' }],
    advice: '主語が複数（Ken and Tom）で過去なので were を使います。' },
  { id: 'G08-2', unitId: 'G08', quick: true, domain: 'grammar', prompt: '「私の父は昨日、とても忙しかったです。」 My father (  ) very busy yesterday.',
    options: [{ label: 'was', val: 'A', correct: true }, { label: 'did', val: 'B', note: '形容詞文に did を使用' }, { label: 'were', val: 'C', note: '単数主語に were' }, { label: 'is', val: 'D', note: '現在形のまま' }],
    advice: 'busyは形容詞。過去のbe動詞（単数）は was です。' },
  // ② 4点セット（Were you...? → Yes, I was.）
  { id: 'G08-3', unitId: 'G08', quick: false, domain: 'grammar', prompt: '「あなたは昨日、家にいましたか。— はい、いました。」 Were you at home yesterday? — Yes, (  ).',
    options: [{ label: 'I was', val: 'A', correct: true }, { label: 'I were', val: 'B', note: '主語 I の過去のbe動詞は was' }, { label: 'I did', val: 'C', note: 'Were で聞かれたら be動詞で答える' }, { label: 'I am', val: 'D', note: '過去形の質問には過去形で答える' }],
    advice: 'Were you 〜? と聞かれても、主語が I に変わったら Yes, I was. で答えます。' },
  { id: 'G08-4', unitId: 'G08', quick: false, domain: 'grammar', prompt: '「そのテストは難しくありませんでした。」 The test (  ) difficult.',
    options: [{ label: "wasn't", val: 'A', correct: true }, { label: "didn't", val: 'B', note: 'difficult は形容詞なので wasn’t' }, { label: "weren't", val: 'C', note: '単数主語は wasn’t' }, { label: "isn't", val: 'D', note: '過去形にする' }],
    advice: 'difficult は形容詞なので、過去の否定は wasn’t を使います。' },
  // ③ 過去の一般動詞 vs be動詞の混線防止
  { id: 'G08-5', unitId: 'G08', quick: false, domain: 'grammar', prompt: '次のうち、文法的に正しい英文はどれですか？',
    options: [{ label: 'She wasn’t tired yesterday.', val: 'A', correct: true }, { label: 'She didn’t tired yesterday.', val: 'B', note: '形容詞に didn’t はNG' }, { label: 'She wasn’t play tennis.', val: 'C', note: '一般動詞原形に wasn’t はNG' }, { label: 'Did she late for school?', val: 'D', note: 'late は形容詞なので Was' }],
    advice: '形容詞・場所の過去は was / were、動作の過去は did / didn’t を使います。' },
  { id: 'G08-6', unitId: 'G08', quick: false, domain: 'grammar', prompt: '「あなたは昨日、遅刻しましたか。」の英語は？',
    options: [{ label: 'Were you late yesterday?', val: 'A', correct: true }, { label: 'Did you late yesterday?', val: 'B', note: 'late は形容詞なので Were' }, { label: 'Was you late yesterday?', val: 'C', note: 'you は were' }, { label: 'Did you be late yesterday?', val: 'D', note: 'did と be の同居' }],
    advice: '「遅刻している」は be late（形容詞）なので Were you late? にします。' },
  // ④ 疑問詞＋was / were
  { id: 'G08-7', unitId: 'G08', quick: false, type: 'reorder', domain: 'grammar', prompt: '「昨日、あなたはどこにいましたか。」を並べ替えよう。',
    words: ['Where', 'were', 'you', 'yesterday', '?'], decoys: ['did', 'was'], correctAns: 'where were you yesterday ?', displayAns: 'Where were you yesterday?',
    advice: '場所をたずねる過去の疑問文は「Where + were/was + 主語?」です。' },
  { id: 'G08-8', unitId: 'G08', quick: false, domain: 'grammar', prompt: '「なぜ彼は昨夜、悲しかったのですか。」 Why (  ) sad last night?',
    options: [{ label: 'was he', val: 'A', correct: true }, { label: 'did he', val: 'B', note: 'sad は形容詞なので was' }, { label: 'he was', val: 'C', note: '疑問文は語順を入れ替える' }, { label: 'were he', val: 'D', note: 'he の過去be動詞は was' }],
    advice: '疑問詞の直後に was he を置きます。' },

  // =========================================================================
  // 【第1弾 拡充完了】G09: 過去進行形 — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 基本の形
  { id: 'G09-1', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「私はそのとき、本を読んでいました。」 I (  ) a book then.',
    options: [{ label: 'was reading', val: 'A', correct: true }, { label: 'were reading', val: 'B', note: 'I の過去be動詞は was' }, { label: 'am reading', val: 'C', note: 'then（そのとき）は過去のサイン' }, { label: 'reading', val: 'D', note: 'be動詞抜け' }],
    advice: '過去進行形は「was / were ＋ 〜ing」です。then（そのとき）に注目しましょう。' },
  { id: 'G09-2', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「私たちは昨日8時に夕食を食べていました。」 We (  ) dinner at eight yesterday.',
    options: [{ label: 'were having', val: 'A', correct: true }, { label: 'was having', val: 'B', note: 'We は複数なので were' }, { label: 'were haveing', val: 'C', note: 'eを取って ing' }, { label: 'had', val: 'D', note: '「食べていた」は進行形' }],
    advice: 'have の -ing 形は e を取って having にします。' },
  // ② 4点セット
  { id: 'G09-3', unitId: 'G09', quick: true, type: 'reorder', domain: 'grammar', prompt: '「あなたは図書館で勉強していましたか。」を並べ替えよう。',
    words: ['Were', 'you', 'studying', 'at', 'the', 'library', '?'], decoys: ['Did', 'study'], correctAns: 'were you studying at the library ?', displayAns: 'Were you studying at the library?',
    advice: '「〜していましたか」は過去進行形（Were you 〜ing?）です。' },
  { id: 'G09-4', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「彼はあのとき、走っていませんでした。」 He (  ) at that time.',
    options: [{ label: "wasn't running", val: 'A', correct: true }, { label: "didn't running", val: 'B', note: 'be/do混線' }, { label: "weren't running", val: 'C', note: 'He は単数なので wasn’t' }, { label: "wasn't run", val: 'D', note: 'ing形にする' }],
    advice: '過去進行形の否定文は wasn’t / weren’t ＋ 〜ing です。' },
  // ③ Did との混線防止
  { id: 'G09-5', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「彼女はそのとき、音楽を聴いていましたか。」 (  ) to music then?',
    options: [{ label: 'Was she listening', val: 'A', correct: true }, { label: 'Did she listening', val: 'B', note: 'Did と ing の混線' }, { label: 'Did she listen', val: 'C', note: '「聴きましたか」の過去形になってしまう' }, { label: 'Is she listening', val: 'D', note: 'then があるので過去進行形' }],
    advice: '「〜していましたか（進行中）」は Was / Were ＋ 主語 ＋ 〜ing? です。' },
  { id: 'G09-6', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「あなたは昨夜、何をしていましたか。」の英語は？',
    options: [{ label: 'What were you doing last night?', val: 'A', correct: true }, { label: 'What did you doing last night?', val: 'B', note: 'did と doing の混線' }, { label: 'What were you do last night?', val: 'C', note: 'doing にする' }, { label: 'What are you doing last night?', val: 'D', note: 'last night があるので過去' }],
    advice: '過去進行形の疑問詞疑問文は「What were you doing 〜?」です。' },
  // ④ when節との組み合わせ
  { id: 'G09-7', unitId: 'G09', quick: false, domain: 'grammar', prompt: '「私が帰宅したとき、私の母は料理をしていました。」 When I got home, my mother (  ).',
    options: [{ label: 'was cooking', val: 'A', correct: true }, { label: 'is cooking', val: 'B', note: '主節も過去時制にそろえる' }, { label: 'cooked', val: 'C', note: '「料理していた（背景）」なので進行形' }, { label: 'were cooking', val: 'D', note: 'my mother は単数なので was' }],
    advice: '過去の出来事（got home）の瞬間に進行中だったことは過去進行形で表します。' },
  { id: 'G09-8', unitId: 'G09', quick: false, type: 'reorder', domain: 'grammar', prompt: '「私が彼に会ったとき、彼は走っていました。」を並べ替えよう。',
    words: ['When', 'I', 'saw', 'him', ',', 'he', 'was', 'running', '.'], decoys: ['did', 'is'], correctAns: 'when i saw him , he was running .', displayAns: 'When I saw him, he was running.',
    advice: '「〜したとき（過去形）、…していた（過去進行形）」の定番セットです。' },

  // =========================================================================
  // 以下 G10〜G25・V01・R01（第2弾・第3弾で同様に全サブスキルへ拡充予定）
  // =========================================================================
  // =========================================================================
  // 【第2弾 拡充完了】G10: 助動詞②（未来表現：will / be going to） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① will の基本ルールと4点セット
  { id: 'G10-1', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「明日は雨が降らないでしょう。」 It (  ) rain tomorrow.',
    options: [{ label: "won't", val: 'A', correct: true }, { label: "willn't", val: 'B', note: 'will not の短縮形は won’t' }, { label: "want", val: 'C', note: 'want（欲しい）と混同' }, { label: "don't will", val: 'D', note: 'don’t と will の同居' }],
    advice: 'will not の短縮形は won’t（ウォウント）です。' },
  { id: 'G10-2', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「あなたは明日そこへ行きますか。— はい、行きます。」 Will you go there tomorrow? — Yes, (  ).',
    options: [{ label: 'I will', val: 'A', correct: true }, { label: 'I do', val: 'B', note: 'Will で聞かれたら will で答える' }, { label: 'I am', val: 'C', note: 'be動詞で答えない' }, { label: 'you will', val: 'D', note: 'you の質問は I で答える' }],
    advice: 'Will you 〜? への応答は Yes, I will. / No, I won’t. です。' },
  // ② be going to の基本ルールと4点セット
  { id: 'G10-3', unitId: 'G10', quick: true, domain: 'grammar', tags: ['aux'], prompt: '「彼らは明日、野球をするつもりです。」 They (  ) play baseball tomorrow.',
    options: [{ label: 'are going to', val: 'A', correct: true }, { label: 'are going', val: 'B', note: 'to 抜け' }, { label: 'going to', val: 'C', note: 'be動詞抜け' }, { label: 'will to', val: 'D', note: 'will＋to の誤り' }],
    advice: 'be going to は3語セットで覚え、主語に合わせて am/is/are を選びます。' },
  { id: 'G10-4', unitId: 'G10', quick: false, type: 'reorder', domain: 'grammar', tags: ['aux'], prompt: '「ケンは来週、京都を訪れるつもりですか。」を並べ替えよう。',
    words: ['Is', 'Ken', 'going', 'to', 'visit', 'Kyoto', 'next', 'week', '?'], decoys: ['Does', 'will'], correctAns: 'is ken going to visit kyoto next week ?', displayAns: 'Is Ken going to visit Kyoto next week?',
    advice: 'be going to の疑問文は be動詞（Is）を文頭に出します。' },
  // ③ will と be going to の使い分け（ニュアンス）
  { id: 'G10-5', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「（電話が鳴って）あ、私が出ますね！」というその場の意志を表すのに自然な英語は？',
    options: [{ label: "I'll get it.", val: 'A', correct: true }, { label: 'I got it.', val: 'B', note: '過去形になっている' }, { label: 'I get it.', val: 'C', note: '現在形になっている' }, { label: 'I am getting it yesterday.', val: 'D', note: '時制が矛盾' }],
    advice: 'その場でパッと決めた意志や約束には will（I’ll）を使います。' },
  { id: 'G10-6', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「私は夏休みに北海道へ行く予定です（前からの計画）。」 I (  ) Hokkaido this summer.',
    options: [{ label: 'am going to visit', val: 'A', correct: true }, { label: 'am going visit', val: 'B', note: 'to 抜け' }, { label: 'will to visit', val: 'C', note: 'will の後ろに to は不要' }, { label: 'going to visit', val: 'D', note: 'be動詞抜け' }],
    advice: '前もって決めていた予定や計画は be going to ＋ 動詞の原形 で表します。' },
  // ④ 未来の時のサインと「原形ルール」（be動詞の未来形）
  { id: 'G10-7', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「彼は明日、とても忙しいでしょう。」 He will (  ) very busy tomorrow.',
    options: [{ label: 'be', val: 'A', correct: true }, { label: 'is', val: 'B', note: 'will の後ろは原形の be' }, { label: '（何も入れない）', val: 'C', note: 'busy は形容詞なので be が必須' }, { label: 'are', val: 'D', note: 'will の後ろは原形の be' }],
    advice: 'will の後ろに形容詞や名詞が来るときは、原形の be を落とさないようにしましょう。' },
  { id: 'G10-8', unitId: 'G10', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「彼女は来月、14歳になります。」 She is going to (  ) fourteen next month.',
    options: [{ label: 'be', val: 'A', correct: true }, { label: 'is', val: 'B', note: 'to の後ろは原形の be' }, { label: 'becomes', val: 'C', note: '原形にする' }, { label: 'was', val: 'D', note: '過去形になっている' }],
    advice: 'be going to の後ろも必ず動詞の原形（be）です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G11: 助動詞③（must / have to / should / may / shall） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① must と have to の基本ルールと過去形
  { id: 'G11-1', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「ケンは毎日、犬の世話をしなければなりません。」 Ken (  ) take care of his dog every day.',
    options: [{ label: 'has to', val: 'A', correct: true }, { label: 'have to', val: 'B', note: '主語 Ken（3単数）なので has to' }, { label: 'musts', val: 'C', note: 'must に s はつかない' }, { label: 'is have to', val: 'D', note: 'be動詞と混線' }],
    advice: 'have to は主語に合わせて 3単現なら has to に変化します。' },
  { id: 'G11-2', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「私は昨日、早く起きなければなりませんでした。」 I (  ) get up early yesterday.',
    options: [{ label: 'had to', val: 'A', correct: true }, { label: 'musted', val: 'B', note: 'must に過去形はない' }, { label: 'have to', val: 'C', note: 'yesterday があるので過去形' }, { label: 'must', val: 'D', note: '過去の義務は had to' }],
    advice: 'must に過去形はないため、「〜しなければならなかった」は had to を使います。' },
  // ② must not vs don't have to（超重要）
  { id: 'G11-3', unitId: 'G11', quick: true, domain: 'grammar', tags: ['aux'], prompt: '「あなたはここで写真を撮ってはいけません。」の英語は？',
    options: [{ label: 'You must not take pictures here.', val: 'A', correct: true }, { label: "You don't have to take pictures here.", val: 'B', note: '禁止と不必要の逆転' }, { label: "You aren't take pictures here.", val: 'C', note: 'be/do混線' }, { label: "You didn't take pictures here.", val: 'D', note: '過去形' }],
    advice: 'must not＝禁止（してはいけない）、don’t have to＝不必要（しなくてよい）。' },
  { id: 'G11-4', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「今日、宿題を提出しなければなりませんか。— いいえ、しなくていいです。」 Must I finish it today? — No, (  ).',
    options: [{ label: "you don't have to", val: 'A', correct: true }, { label: 'you must not', val: 'B', note: '「してはいけない（禁止）」になってしまう' }, { label: "you aren't", val: 'C', note: '不必要は don’t have to' }, { label: "I don't have to", val: 'D', note: 'I の質問は you で答える' }],
    advice: 'Must I 〜? への「いいえ、しなくていいです」は No, you don’t have to. です。' },
  // ③ should（助言）・may（許可・推量）
  { id: 'G11-5', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「あなたはもっと野菜を食べるべきです。」 You (  ) eat more vegetables.',
    options: [{ label: 'should', val: 'A', correct: true }, { label: 'shall', val: 'B', note: 'should＝〜すべき・〜した方がよい' }, { label: 'should to', val: 'C', note: 'to は不要' }, { label: 'are should', val: 'D', note: 'be動詞と混線' }],
    advice: '助言・アドバイス（〜すべき／〜した方がよい）は should ＋ 動詞の原形 です。' },
  { id: 'G11-6', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「窓を開けてもよろしいですか。（丁寧な許可）」 (  ) open the window?',
    options: [{ label: 'May I', val: 'A', correct: true }, { label: 'Must I', val: 'B', note: '「開けなければなりませんか」になる' }, { label: 'Should I', val: 'C', note: '「開けるべきですか」になる' }, { label: 'Do I may', val: 'D', note: 'do と may の同居' }],
    advice: '相手にていねいに許可を求めるときは May I 〜? を使います。' },
  // ④ shall の決まり文句
  { id: 'G11-7', unitId: 'G11', quick: false, domain: 'grammar', tags: ['aux'], prompt: '「一緒に公園へ行きませんか。— ええ、そうしましょう。」 (  ) go to the park together? — Yes, let’s.',
    options: [{ label: 'Shall we', val: 'A', correct: true }, { label: 'Shall I', val: 'B', note: 'Shall I は「私が〜しましょうか」' }, { label: 'Will we', val: 'C', note: '誘いの定番は Shall we' }, { label: 'Do we shall', val: 'D', note: 'do と shall の同居' }],
    advice: '「一緒に〜しませんか」は Shall we ＋ 原形?（応答：Yes, let’s.）です。' },
  { id: 'G11-8', unitId: 'G11', quick: false, type: 'reorder', domain: 'grammar', tags: ['aux'], prompt: '「あなたのカバンを持ちましょうか。」を並べ替えよう。',
    words: ['Shall', 'I', 'carry', 'your', 'bag', '?'], decoys: ['we', 'to'], correctAns: 'shall i carry your bag ?', displayAns: 'Shall I carry your bag?',
    advice: '「私が〜しましょうか（申し出）」は Shall I ＋ 原形? です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G12: 5文型（SV / SVC / SVO / SVOO / SVOC） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① S・V・O・C・M の役割と区別
  { id: 'G12-1', unitId: 'G12', quick: false, domain: 'grammar', prompt: '英文「He runs in the park every morning.」の骨組み（文型）はどれ？',
    options: [{ label: '第1文型（SV）', val: 'A', correct: true }, { label: '第2文型（SVC）', val: 'B', note: 'in the park は場所の飾り（M）' }, { label: '第3文型（SVO）', val: 'C', note: 'runs は目的語をとらない' }, { label: '第4文型（SVOO）', val: 'D', note: '目的語はない' }],
    advice: '「in the park（場所で）」「every morning（毎日）」は飾り（M）。核は He(S) runs(V) の第1文型です。' },
  { id: 'G12-2', unitId: 'G12', quick: false, domain: 'grammar', prompt: '英文「She became a famous singer.」の下線部 a famous singer の役割は？',
    options: [{ label: 'C（補語：S＝Cの関係）', val: 'A', correct: true }, { label: 'O（目的語：S≠Oの関係）', val: 'B', note: 'She ＝ a famous singer が成り立つので C' }, { label: 'M（修飾語）', val: 'C', note: '抜くと文が成り立たない' }, { label: 'V（動詞）', val: 'D', note: '動詞は became' }],
    advice: 'She ＝ a famous singer（イコール）が成り立つので C（補語）、文型は第2文型（SVC）です。' },
  // ② 第1・第2（SVC）・第3（SVO）の見分け
  { id: 'G12-3', unitId: 'G12', quick: false, domain: 'grammar', prompt: '次の文のうち、第2文型（SVC：S＝C）はどれですか？',
    options: [{ label: 'Ken looks happy today.', val: 'A', correct: true }, { label: 'Ken plays soccer every day.', val: 'B', note: 'Ken ≠ soccer なので SVO' }, { label: 'Ken lives in Tokyo.', val: 'C', note: 'in Tokyo は飾り（M）なので SV' }, { label: 'Ken bought a new bike.', val: 'D', note: 'Ken ≠ a new bike なので SVO' }],
    advice: 'look happy のように「主語 ＝ 形容詞／名詞」が成り立つのが第2文型（SVC）です。' },
  { id: 'G12-4', unitId: 'G12', quick: false, domain: 'grammar', prompt: '「I like music.」と「I am happy.」の文型の組み合わせとして正しいのは？',
    options: [{ label: 'SVO / SVC', val: 'A', correct: true }, { label: 'SVC / SVO', val: 'B', note: 'I≠music（SVO）、I＝happy（SVC）' }, { label: 'SV / SVC', val: 'C', note: 'music は目的語 O' }, { label: 'SVO / SVO', val: 'D', note: 'be動詞の後ろは C（補語）' }],
    advice: '一般動詞で「〜を」があるのが SVO、be動詞などで「S＝C」になるのが SVC です。' },
  // ③ 第4文型（SVOO：動詞＋人＋物）と第3文型（to / for）の書き換え
  { id: 'G12-5', unitId: 'G12', quick: true, domain: 'grammar', prompt: '「彼は私にその写真を送りました。」 He (  ) me the picture.',
    options: [{ label: 'sent', val: 'A', correct: true }, { label: 'send', val: 'B', note: '過去形ではない' }, { label: 'was sent', val: 'C', note: '受動態になっている' }, { label: 'sent to', val: 'D', note: '人＋物の語順に to は不要' }],
    advice: 'SVOO は「動詞＋人＋物」の順で、人の前に to や for は置きません。' },
  { id: 'G12-6', unitId: 'G12', quick: false, domain: 'grammar', prompt: '「He bought me a book.」を同じ意味の文に書き換えたものは？',
    options: [{ label: 'He bought a book for me.', val: 'A', correct: true }, { label: 'He bought a book to me.', val: 'B', note: 'buy / make / cook は for を使う' }, { label: 'He bought to me a book.', val: 'C', note: '語順が誤り' }, { label: 'He bought a book with me.', val: 'D', note: '前置詞が誤り' }],
    advice: 'buy・make・cook（1人でも作れる・買える動詞）を「物＋人」の順にするときは for を使います。' },
  // ④ 第5文型（SVOC：O＝C）
  { id: 'G12-7', unitId: 'G12', quick: false, type: 'reorder', domain: 'grammar', prompt: '「この歌は私を幸せにします。」を並べ替えよう。',
    words: ['This', 'song', 'makes', 'me', 'happy', '.'], decoys: ['happily', 'to'], correctAns: 'this song makes me happy .', displayAns: 'This song makes me happy.',
    advice: 'SVOC（O＝C）の C の位置には副詞ではなく形容詞（happy）を置きます。' },
  { id: 'G12-8', unitId: 'G12', quick: false, domain: 'grammar', prompt: '「私たちは彼をケンと呼びます。」 We (  ) him Ken.',
    options: [{ label: 'call', val: 'A', correct: true }, { label: 'name to', val: 'B', note: 'to は不要' }, { label: 'say', val: 'C', note: 'say は SVOC を作れない' }, { label: 'speak', val: 'D', note: 'speak は SVOC を作れない' }],
    advice: '「Oを〜と呼ぶ」は call + O + 名詞 の第5文型（SVOC）です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G13: 接続詞（等位・従属） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 等位接続詞（and / but / or / so）
  { id: 'G13-1', unitId: 'G13', quick: false, domain: 'grammar', prompt: '「雨が降っていた。だから私は家にいた。」 It was raining, (  ) I stayed at home.',
    options: [{ label: 'so', val: 'A', correct: true }, { label: 'because', val: 'B', note: '原因→結果 の順なので so' }, { label: 'but', val: 'C', note: '逆接になってしまう' }, { label: 'or', val: 'D', note: '「または」になってしまう' }],
    advice: '「原因 , so 結果」の順番です。because（理由）と逆にしないよう注意しましょう。' },
  { id: 'G13-2', unitId: 'G13', quick: false, domain: 'grammar', prompt: '「急ぎなさい、そうすれば間に合います。」 Hurry up, (  ) you will be on time.',
    options: [{ label: 'and', val: 'A', correct: true }, { label: 'or', val: 'B', note: '命令文＋or は「さもないと」' }, { label: 'but', val: 'C', note: '逆接は不自然' }, { label: 'because', val: 'D', note: '理由ではない' }],
    advice: '命令文＋and は「〜しなさい、そうすれば」、命令文＋or は「〜しなさい、さもないと」です。' },
  // ② 従属接続詞・副詞節（when / if / because / although）
  { id: 'G13-3', unitId: 'G13', quick: true, domain: 'grammar', prompt: '「〜だけれども（逆接・譲歩）」を表す接続詞は？',
    options: [{ label: 'although / though', val: 'A', correct: true }, { label: 'because', val: 'B', note: '理由と混同' }, { label: 'unless', val: 'C', note: 'もし〜でなければと混同' }, { label: 'so', val: 'D', note: '結果と混同' }],
    advice: 'because（理由）・so（結果）・although（逆接）を区別しましょう。' },
  { id: 'G13-4', unitId: 'G13', quick: false, domain: 'grammar', prompt: '「もし明日晴れたら、私たちはピクニックに行きます。」 If it (  ) sunny tomorrow, we will go on a picnic.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'will be', val: 'B', note: 'if の中（条件の副詞節）は現在形にする' }, { label: 'was', val: 'C', note: '明日なので過去形ではない' }, { label: 'be', val: 'D', note: '主語 it に合わせて is' }],
    advice: '時・条件の副詞節（when / if の中）は、未来のことでも現在形（is）にします。' },
  // ③ 従属接続詞・名詞節（that と省略）
  { id: 'G13-5', unitId: 'G13', quick: false, type: 'reorder', domain: 'grammar', prompt: '「私は彼が優しい人だと思います。」を並べ替えよう。',
    words: ['I', 'think', 'that', 'he', 'is', 'kind', '.'], decoys: ['what', 'are'], correctAns: 'i think that he is kind .', displayAns: 'I think that he is kind.',
    advice: 'think / know / hope ＋ (that) ＋ 主語 ＋ 動詞 で「〜だと思う／知っている／望む」。' },
  { id: 'G13-6', unitId: 'G13', quick: false, domain: 'grammar', prompt: '英文「I hope you will like this present.」で省略されている単語は？',
    options: [{ label: 'that', val: 'A', correct: true }, { label: 'who', val: 'B', note: '関係代名詞ではなく名詞節の that' }, { label: 'because', val: 'C', note: '意味が通らない' }, { label: 'when', val: 'D', note: '意味が通らない' }],
    advice: 'hope / think / know の直後に急に S+V が始まったら、接続詞 that が省略されています。' },
  // ④ 疑問文・否定文の作り方（主節を操作）
  { id: 'G13-7', unitId: 'G13', quick: false, domain: 'grammar', prompt: '「雨だったので、彼は家にいましたか。」 (  ) at home because it was rainy?',
    options: [{ label: 'Was he', val: 'A', correct: true }, { label: 'He was', val: 'B', note: '疑問文は主節の動詞を前に出す' }, { label: 'Did he', val: 'C', note: 'at home（場所）なので Was' }, { label: 'Was it', val: 'D', note: '主語は he' }],
    advice: '接続詞がある文を疑問文にするときは、メインの文（主節）の動詞を操作します。' },
  { id: 'G13-8', unitId: 'G13', quick: false, domain: 'grammar', prompt: '「私は彼が今日来るとは思いません。」 I (  ) that he will come today.',
    options: [{ label: "don't think", val: 'A', correct: true }, { label: "think not", val: 'B', note: '一般動詞の否定は don’t think' }, { label: "am not think", val: 'C', note: 'be/do混線' }, { label: "didn't think", val: 'D', note: '現在形の文' }],
    advice: '英語では think 節を否定するとき、主節側を I don’t think that 〜 とするのが自然です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G14: There is / are 構文 — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 基本の形と単複一致
  { id: 'G14-1', unitId: 'G14', quick: true, domain: 'grammar', prompt: '「机の上に2冊の本があります。」 There (  ) two books on the desk.',
    options: [{ label: 'are', val: 'A', correct: true }, { label: 'is', val: 'B', note: '複数名詞に is を使用' }, { label: 'do', val: 'C', note: 'be/do混線' }, { label: 'have', val: 'D', note: 'There構文に have を使用' }],
    advice: 'There is/are の動詞は後ろの名詞（two books＝複数）で決まります。' },
  { id: 'G14-2', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「コップの中に少しの水があります。」 There (  ) some water in the glass.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'are', val: 'B', note: 'water は数えられない名詞なので単数扱い' }, { label: 'has', val: 'C', note: 'There構文は be動詞' }, { label: 'be', val: 'D', note: '現在形にする' }],
    advice: 'water のような数えられない名詞は単数扱いなので is を使います。' },
  // ② 否定・疑問・応答の4点セット
  { id: 'G14-3', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「この部屋にテレビはありますか。— はい、あります。」 Is there a TV in this room? — Yes, (  ).',
    options: [{ label: 'there is', val: 'A', correct: true }, { label: 'it is', val: 'B', note: 'Is there 〜? は there で答える' }, { label: 'there does', val: 'C', note: 'be動詞で答える' }, { label: 'this is', val: 'D', note: 'there で答える' }],
    advice: 'Is there 〜? への応答は Yes, there is. / No, there isn’t. です。' },
  { id: 'G14-4', unitId: 'G14', quick: false, type: 'reorder', domain: 'grammar', prompt: '「この近くに公園はありますか。」を並べ替えよう。',
    words: ['Is', 'there', 'a', 'park', 'near', 'here', '?'], decoys: ['Does', 'are'], correctAns: 'is there a park near here ?', displayAns: 'Is there a park near here?',
    advice: 'There is 構文の疑問文は Is there 〜?（Do / Does は禁止）。' },
  // ③ 過去・未来・助動詞
  { id: 'G14-5', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「昨日、その駅にたくさんの人がいました。」 There (  ) many people at the station yesterday.',
    options: [{ label: 'were', val: 'A', correct: true }, { label: 'was', val: 'B', note: 'people は複数なので were' }, { label: 'are', val: 'C', note: 'yesterday があるので過去形' }, { label: 'had', val: 'D', note: 'There構文は be動詞' }],
    advice: 'people（人々）は複数名詞で yesterday（過去）なので were を使います。' },
  { id: 'G14-6', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「明日、ミーティングがあるでしょう。」 There will (  ) a meeting tomorrow.',
    options: [{ label: 'be', val: 'A', correct: true }, { label: 'is', val: 'B', note: 'will の後ろは原形の be' }, { label: 'are', val: 'C', note: 'will の後ろは原形の be' }, { label: 'have', val: 'D', note: 'There構文は be' }],
    advice: 'There is/are の未来形は There will be 〜（willの後ろは原形be）です。' },
  // ④ have との言い換え
  { id: 'G14-7', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「This park has many trees.」と同じ意味になる文は？',
    options: [{ label: 'There are many trees in this park.', val: 'A', correct: true }, { label: 'There is many trees in this park.', val: 'B', note: 'many trees は複数なので are' }, { label: 'There have many trees in this park.', val: 'C', note: 'There と have は併用しない' }, { label: 'In this park has many trees.', val: 'D', note: '主語が欠けている' }],
    advice: '「場所 ＋ has ＋ 物」 ⇄ 「There is/are ＋ 物 ＋ in 場所」の書き換えは定番です。' },
  { id: 'G14-8', unitId: 'G14', quick: false, domain: 'grammar', prompt: '「日本には四季があります。」の英語は？',
    options: [{ label: 'There are four seasons in Japan.', val: 'A', correct: true }, { label: 'There have four seasons in Japan.', val: 'B', note: 'There構文に have はNG' }, { label: 'There is four seasons in Japan.', val: 'C', note: 'four seasons は複数' }, { label: 'Japan have four seasons.', val: 'D', note: 'Japanは単数なので has' }],
    advice: 'There are ＋ 複数名詞 ＋ 場所（in Japan）の形です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G15: 動名詞（〜ing） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 基本の形（主語・補語・目的語）
  { id: 'G15-1', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「テニスをすることは楽しいです。」 (  ) tennis is fun.',
    options: [{ label: 'Playing', val: 'A', correct: true }, { label: 'Play', val: 'B', note: '動詞の原形は主語にできない' }, { label: 'Plays', val: 'C', note: '主語にできない' }, { label: 'Played', val: 'D', note: '過去形は主語にできない' }],
    advice: '「〜すること」を主語にするときは動名詞（Playing）にし、動詞は単数扱い（is）です。' },
  { id: 'G15-2', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「本を読むことは私にとって大切です。」 Reading books (  ) important for me.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'are', val: 'B', note: 'books に釣られず核の Reading（単数）を見る' }, { label: 'am', val: 'C', note: '主語は I ではない' }, { label: 'do', val: 'D', note: 'important は形容詞なので be動詞' }],
    advice: '動名詞（Reading books）が主語のときは、books が複数でも全体で「単数扱い（is）」です。' },
  // ② 動名詞のみをとる動詞
  { id: 'G15-3', unitId: 'G15', quick: true, type: 'reorder', domain: 'grammar', prompt: '「彼らはサッカーをすることを楽しみました。」を並べ替えよう。',
    words: ['They', 'enjoyed', 'playing', 'soccer', '.'], decoys: ['to', 'play'], correctAns: 'they enjoyed playing soccer .', displayAns: 'They enjoyed playing soccer.',
    advice: 'enjoy / finish / stop の後ろは動名詞（〜ing）固定です。' },
  { id: 'G15-4', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「私は宿題を終えました。」 I finished (  ) my homework.',
    options: [{ label: 'doing', val: 'A', correct: true }, { label: 'to do', val: 'B', note: 'finish の後ろは動名詞固定' }, { label: 'do', val: 'C', note: '動詞が2つ並んでしまう' }, { label: 'did', val: 'D', note: '過去形はNG' }],
    advice: 'finish の後ろは必ず 〜ing（動名詞）です。' },
  // ③ 前置詞＋動名詞
  { id: 'G15-5', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「彼は絵を描くことが得意です。」 He is good at (  ) pictures.',
    options: [{ label: 'drawing', val: 'A', correct: true }, { label: 'draw', val: 'B', note: '前置詞の後ろに原形' }, { label: 'to draw', val: 'C', note: '前置詞の後ろにto不定詞' }, { label: 'drawn', val: 'D', note: '過去分詞を使用' }],
    advice: '前置詞（at, in, about, before など）の後ろは動名詞（〜ing）にします。' },
  { id: 'G15-6', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「私はあなたに会うのを楽しみにしています。」 I am looking forward to (  ) you.',
    options: [{ label: 'seeing', val: 'A', correct: true }, { label: 'see', val: 'B', note: 'ここでの to は前置詞なので 〜ing' }, { label: 'saw', val: 'C', note: '過去形はNG' }, { label: 'seen', val: 'D', note: '過去分詞はNG' }],
    advice: 'look forward to 〜ing の to は前置詞なので、後ろは動名詞（seeing）です。' },
  // ④ 現在進行形との見分け
  { id: 'G15-7', unitId: 'G15', quick: false, domain: 'grammar', prompt: '次の文のうち、動名詞（〜すること）が使われている文はどれ？',
    options: [{ label: 'His hobby is taking pictures.', val: 'A', correct: true }, { label: 'He is taking pictures now.', val: 'B', note: '現在進行形（撮っている）' }, { label: 'They were running in the park.', val: 'C', note: '過去進行形（走っていた）' }, { label: 'Are you studying English?', val: 'D', note: '現在進行形（勉強している）' }],
    advice: 'His hobby ＝ taking pictures（イコール）が成り立つのが動名詞です。' },
  { id: 'G15-8', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「私の仕事は英語を教えることです。」の英語は？',
    options: [{ label: 'My job is teaching English.', val: 'A', correct: true }, { label: 'I am teaching English now.', val: 'B', note: 'これは進行形（今教えている）' }, { label: 'My job teaches English.', val: 'C', note: '不自然な意味' }, { label: 'My job teaching English.', val: 'D', note: 'be動詞抜け' }],
    advice: '補語として「〜すること」を置くときは My job is teaching 〜. です。' },
  // ⑤ 動名詞と不定詞で意味が変わる動詞
  { id: 'G15-9', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「彼はタバコを吸うのをやめた。」 He stopped (  ).',
    options: [{ label: 'smoking', val: 'A', correct: true }, { label: 'to smoke', val: 'B', note: 'stop to〜 は「〜するために立ち止まる」' }, { label: 'smoke', val: 'C', note: '原形はNG' }, { label: 'smoked', val: 'D', note: '過去形はNG' }],
    advice: 'stop 〜ing＝〜するのをやめる、stop to 〜＝〜するために立ち止まる。' },
  { id: 'G15-10', unitId: 'G15', quick: false, domain: 'grammar', prompt: '「私は彼と話をするために立ち止まった。」 I stopped (  ) to him.',
    options: [{ label: 'to talk', val: 'A', correct: true }, { label: 'talking', val: 'B', note: 'talking だと「話すのをやめた」になる' }, { label: 'talk', val: 'C', note: '原形はNG' }, { label: 'talked', val: 'D', note: '過去形はNG' }],
    advice: '目的「〜するために立ち止まる」は stop to ＋ 動詞の原形 です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G16: 不定詞①（名詞的用法） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 基本の形と3つの位置（主語・補語・目的語）
  { id: 'G16-1', unitId: 'G16', quick: false, domain: 'grammar', prompt: '「私の夢はカナダを訪れることです。」 My dream is (  ) Canada.',
    options: [{ label: 'to visit', val: 'A', correct: true }, { label: 'visit', val: 'B', note: '動詞が2つ並んでしまう' }, { label: 'visited', val: 'C', note: '過去形はNG' }, { label: 'visits', val: 'D', note: '三単現の s はNG' }],
    advice: '補語として「〜すること」を置くときは be動詞 ＋ to ＋ 原形 です。' },
  { id: 'G16-2', unitId: 'G16', quick: false, domain: 'grammar', prompt: '「本を読むことは楽しいです。」 To read books (  ) fun.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'are', val: 'B', note: '不定詞が主語のときは単数扱い' }, { label: 'am', val: 'C', note: '主語は I ではない' }, { label: 'be', val: 'D', note: '現在形にする' }],
    advice: 'To read books のような不定詞句が主語のときは、全体で「単数扱い（is）」です。' },
  // ② 不定詞（to + 原形）のみを目的語にとる重要動詞
  { id: 'G16-3', unitId: 'G16', quick: true, domain: 'grammar', prompt: '「彼女は医者になることを望んでいます。」 She wants (  ) a doctor.',
    options: [{ label: 'to be', val: 'A', correct: true }, { label: 'being', val: 'B', note: 'want の後ろに動名詞' }, { label: 'be', val: 'C', note: 'to 抜け' }, { label: 'is', val: 'D', note: '動詞が2つ並ぶ' }],
    advice: 'want / hope / decide の後ろは「to ＋ 動詞の原形」です。' },
  { id: 'G16-4', unitId: 'G16', quick: false, type: 'reorder', domain: 'grammar', prompt: '「私は明日、早く起きることを決めました。」を並べ替えよう。',
    words: ['I', 'decided', 'to', 'get', 'up', 'early', 'tomorrow', '.'], decoys: ['getting', 'for'], correctAns: 'i decided to get up early tomorrow .', displayAns: 'I decided to get up early tomorrow.',
    advice: 'decide の後ろは必ず to ＋ 原形（decided to get up）です。' },
  // ③ 否定文・疑問文の作り方（主節の動詞を操作）
  { id: 'G16-5', unitId: 'G16', quick: false, domain: 'grammar', prompt: '「彼女は医者になりたくありません。」 She (  ) to be a doctor.',
    options: [{ label: "doesn't want", val: 'A', correct: true }, { label: "isn't want", val: 'B', note: 'want は一般動詞なので doesn’t' }, { label: "don't want", val: 'C', note: '主語 She に doesn’t' }, { label: "wants not", val: 'D', note: '一般動詞の否定は don’t/doesn’t' }],
    advice: '後ろに be があっても、文のエンジンは前の一般動詞 want なので doesn’t want です。' },
  { id: 'G16-6', unitId: 'G16', quick: false, domain: 'grammar', prompt: '「ケンは英語を勉強したいですか。」 (  ) Ken want to study English?',
    options: [{ label: 'Does', val: 'A', correct: true }, { label: 'Is', val: 'B', note: 'want は一般動詞なので Does' }, { label: 'Do', val: 'C', note: '主語 Ken（3単数）は Does' }, { label: 'Can', val: 'D', note: '意味が変わってしまう' }],
    advice: '3人称単数の want の疑問文は Does Ken want to 〜? です。' },
  // ④ 動名詞と不定詞のどちらも使える動詞
  { id: 'G16-7', unitId: 'G16', quick: false, domain: 'grammar', prompt: '「I like playing soccer.」と同じ意味になる文は？',
    options: [{ label: 'I like to play soccer.', val: 'A', correct: true }, { label: 'I like play soccer.', val: 'B', note: 'to が抜けている' }, { label: 'I like played soccer.', val: 'C', note: '過去形はNG' }, { label: 'I am like playing soccer.', val: 'D', note: 'be動詞の混入' }],
    advice: 'like / love / start / begin は後ろに動名詞（〜ing）も不定詞（to＋原形）も置けます。' },
  { id: 'G16-8', unitId: 'G16', quick: false, domain: 'grammar', prompt: '次のうち、後ろに to不定詞 も 動名詞（〜ing）も両方とれる動詞はどれ？',
    options: [{ label: 'start（始める）', val: 'A', correct: true }, { label: 'enjoy（楽しむ）', val: 'B', note: 'enjoy は動名詞のみ' }, { label: 'finish（終える）', val: 'C', note: 'finish は動名詞のみ' }, { label: 'want（したい）', val: 'D', note: 'want は不定詞のみ' }],
    advice: 'enjoy/finish＝〜ingのみ、want/hope＝toのみ、like/start＝両方OK と整理しましょう。' },

  // =========================================================================
  // 【第2弾 拡充完了】G17: 不定詞②（形容詞・副詞的用法） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 形容詞的用法（名詞 + to + 原形）
  { id: 'G17-1', unitId: 'G17', quick: true, domain: 'grammar', prompt: '「私は何か冷たい飲み物がほしいです。」の語順は？',
    options: [{ label: 'I want something cold to drink.', val: 'A', correct: true }, { label: 'I want cold something to drink.', val: 'B', note: '形容詞の位置ミス' }, { label: 'I want something to drink cold.', val: 'C', note: '形容詞の位置ミス' }, { label: 'I want to drink something coldly.', val: 'D', note: '副詞を使用' }],
    advice: 'something＋形容詞＋to＋原形（後ろから飾る）の語順です。' },
  { id: 'G17-2', unitId: 'G17', quick: false, domain: 'grammar', prompt: '「私は座るためのいすを探しています。」 I am looking for a chair to sit (  ).',
    options: [{ label: 'on', val: 'A', correct: true }, { label: 'in', val: 'B', note: 'chair（いす）の上なので on' }, { label: 'with', val: 'C', note: 'ペンなどで書くときは with' }, { label: '（何も入れない）', val: 'D', note: 'sit on a chair なので on を残す' }],
    advice: 'sit on a chair（いすに座る）のセットなので、前置詞 on を文末に残します。' },
  // ② 副詞的用法①：目的（「〜するために」）
  { id: 'G17-3', unitId: 'G17', quick: false, type: 'reorder', domain: 'grammar', prompt: '「私は歴史を勉強するために図書館へ行きました。」を並べ替えよう。',
    words: ['I', 'went', 'to', 'the', 'library', 'to', 'study', 'history', '.'], decoys: ['studying', 'for'], correctAns: 'i went to the library to study history .', displayAns: 'I went to the library to study history.',
    advice: '1つ目の to は「場所へ（前置詞）」、2つ目の to は「〜するために（不定詞）」です。' },
  { id: 'G17-4', unitId: 'G17', quick: false, domain: 'grammar', prompt: '「彼は本を買うために本屋へ行きました。」 He went to the bookstore (  ) a book.',
    options: [{ label: 'to buy', val: 'A', correct: true }, { label: 'buy', val: 'B', note: '目的は to＋原形' }, { label: 'buying', val: 'C', note: '動名詞は目的にならない' }, { label: 'bought', val: 'D', note: '過去形はNG' }],
    advice: '「〜するために」という目的は「to ＋ 動詞の原形」で表します。' },
  // ③ 副詞的用法②：感情の原因（「〜して」）
  { id: 'G17-5', unitId: 'G17', quick: false, domain: 'grammar', prompt: '「あなたに会えて嬉しいです。」 I am happy (  ) you.',
    options: [{ label: 'to see', val: 'A', correct: true }, { label: 'see', val: 'B', note: '感情の原因は to＋原形' }, { label: 'seeing', val: 'C', note: '中学範囲では to see' }, { label: 'saw', val: 'D', note: '過去形はNG' }],
    advice: 'happy / glad / sad / surprised などの後ろに to＋原形で「〜して（嬉しい等）」。' },
  { id: 'G17-6', unitId: 'G17', quick: false, domain: 'grammar', prompt: '「その知らせを聞いて、彼は驚きました。」 He was surprised (  ) the news.',
    options: [{ label: 'to hear', val: 'A', correct: true }, { label: 'hear', val: 'B', note: 'to をつける' }, { label: 'hearing', val: 'C', note: '不定詞を使う' }, { label: 'heard', val: 'D', note: '過去形はNG' }],
    advice: '感情（be surprised）の原因を表す副詞的用法 to hear です。' },
  // ④ 不定詞の3用法の見分け
  { id: 'G17-7', unitId: 'G17', quick: false, domain: 'grammar', prompt: '次の文の to read と同じ用法の文はどれ？  I have a lot of books to read.',
    options: [{ label: 'He wants something to drink.', val: 'A', correct: true }, { label: 'I like to play tennis.', val: 'B', note: '名詞的用法（〜すること）' }, { label: 'She went to Tokyo to see her aunt.', val: 'C', note: '副詞的用法（〜するために）' }, { label: 'We are glad to hear that.', val: 'D', note: '副詞的用法（〜して）' }],
    advice: 'a lot of books to read（読むべき本）と something to drink（飲み物）はどちらも形容詞的用法です。' },
  { id: 'G17-8', unitId: 'G17', quick: false, domain: 'grammar', prompt: '次の文の不定詞（to＋原形）は何用法？  He got up early to catch the first train.',
    options: [{ label: '副詞的用法（〜するために）', val: 'A', correct: true }, { label: '名詞的用法（〜すること）', val: 'B', note: '目的を表している' }, { label: '形容詞的用法（〜するための）', val: 'C', note: '直前に修飾する名詞はない' }, { label: '動名詞用法', val: 'D', note: '動名詞ではない' }],
    advice: '「始発電車に乗るために早く起きた」と目的を表す副詞的用法です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G18: 不定詞③（構文・疑問詞＋to） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 形式主語構文（It is 形容詞 for 人 to + 原形）
  { id: 'G18-1', unitId: 'G18', quick: true, domain: 'grammar', prompt: '「あなたにとって英語を話すことは簡単ですか。」の英語は？',
    options: [{ label: 'Is it easy for you to speak English?', val: 'A', correct: true }, { label: 'Does it easy for you to speak English?', val: 'B', note: 'be/do混線' }, { label: 'Is it easy to you speaking English?', val: 'C', note: '前置詞・不定詞ミス' }, { label: 'Do you easy to speak English?', val: 'D', note: '語順ミス' }],
    advice: 'It is 形容詞 for 人 to＋原形。疑問文は Is it 〜? です。' },
  { id: 'G18-2', unitId: 'G18', quick: false, type: 'reorder', domain: 'grammar', prompt: '「私にとって数学を学ぶことは大切です。」を並べ替えよう。',
    words: ['It', 'is', 'important', 'for', 'me', 'to', 'learn', 'math', '.'], decoys: ['I', 'of'], correctAns: 'it is important for me to learn math .', displayAns: 'It is important for me to learn math.',
    advice: 'for の後ろは目的格（me）を置きます。形式主語の It は訳しません。' },
  // ② 疑問詞＋to不定詞
  { id: 'G18-3', unitId: 'G18', quick: false, domain: 'grammar', prompt: '「私はこのカメラの使い方を知りません。」 I don’t know (  ) this camera.',
    options: [{ label: 'how to use', val: 'A', correct: true }, { label: 'what to use', val: 'B', note: 'what は「何を使うか」' }, { label: 'to how use', val: 'C', note: '語順が逆' }, { label: 'how using', val: 'D', note: 'to＋原形にする' }],
    advice: '「〜の仕方・どうやって〜すべきか」は how to ＋ 動詞の原形 です。' },
  { id: 'G18-4', unitId: 'G18', quick: false, type: 'reorder', domain: 'grammar', prompt: '「彼女は次に何をすべきか分かりませんでした。」を並べ替えよう。',
    words: ['She', "didn't", 'know', 'what', 'to', 'do', 'next', '.'], decoys: ['how', 'doing'], correctAns: "she didn't know what to do next .", displayAns: "She didn't know what to do next.",
    advice: '「何をすべきか」は what to do の語順です。' },
  // ③ want / tell / ask + 人 + to + 原形
  { id: 'G18-5', unitId: 'G18', quick: false, domain: 'grammar', prompt: '「母は私に部屋を掃除してほしいと思っています。」 My mother wants (  ) my room.',
    options: [{ label: 'me to clean', val: 'A', correct: true }, { label: 'I to clean', val: 'B', note: '人の位置は目的格（me）' }, { label: 'me clean', val: 'C', note: 'to が抜けている' }, { label: 'to me clean', val: 'D', note: '語順ミス' }],
    advice: 'want + 人（目的格）+ to + 原形 で「人に〜してほしい」です。' },
  { id: 'G18-6', unitId: 'G18', quick: false, domain: 'grammar', prompt: '「彼は私にドアを開けるように頼みました。」 He asked (  ) the door.',
    options: [{ label: 'me to open', val: 'A', correct: true }, { label: 'me opening', val: 'B', note: 'ask 人 to＋原形' }, { label: 'I to open', val: 'C', note: '目的格 me にする' }, { label: 'me open', val: 'D', note: 'to が抜けている' }],
    advice: 'ask / tell + 人（目的格）+ to + 原形 は入試・長文の超頻出です。' },
  // ④ too ~ to ... / ~ enough to ...
  { id: 'G18-7', unitId: 'G18', quick: false, domain: 'grammar', prompt: '「このコーヒーは熱すぎて飲めません。」 This coffee is (  ) hot to drink.',
    options: [{ label: 'too', val: 'A', correct: true }, { label: 'very', val: 'B', note: '「〜すぎて…できない」は too 〜 to' }, { label: 'so', val: 'C', note: 'so 〜 that 構文と混同' }, { label: 'enough', val: 'D', note: '「十分〜だ」の意味になる' }],
    advice: 'too ＋ 形容詞 ＋ to ＋ 原形 で「〜すぎて…できない」です。' },
  { id: 'G18-8', unitId: 'G18', quick: false, domain: 'grammar', prompt: '「He is too young to drive a car.」と同じ意味になる文は？',
    options: [{ label: "He is so young that he can't drive a car.", val: 'A', correct: true }, { label: 'He is so young that he can drive a car.', val: 'B', note: 'can’t の否定が抜けている' }, { label: "He is very young that he can't drive a car.", val: 'C', note: 'so 〜 that のセット' }, { label: 'He is young enough to drive a car.', val: 'D', note: '意味が逆（運転できるほど）' }],
    advice: 'too 〜 to ... ⇄ so 〜 that 主語 can’t / couldn’t ... の書き換えは定番です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G19: 比較①（比較級・最上級） — 6サブスキル × 各2問 = 12問
  // =========================================================================
  // ① 基本の形と than / the のセット
  { id: 'G19-1', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「この川はあの川より長いです。」 This river is (  ) than that one.',
    options: [{ label: 'longer', val: 'A', correct: true }, { label: 'longest', val: 'B', note: 'than があるときは比較級' }, { label: 'long', val: 'C', note: '比較級になっていない' }, { label: 'more long', val: 'D', note: 'long は -er をつける' }],
    advice: '後ろに than がある2つの比較では比較級（longer）を使います。' },
  { id: 'G19-2', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「彼はクラスの中でいちばん背が高いです。」 He is (  ) student in his class.',
    options: [{ label: 'the tallest', val: 'A', correct: true }, { label: 'tallest', val: 'B', note: '最上級には the が必須' }, { label: 'the taller', val: 'C', note: '3人以上なので最上級' }, { label: 'taller', val: 'D', note: '最上級にする' }],
    advice: '形容詞の最上級は必ず「the ＋ 最上級」のセットで使います。' },
  // ② -er / -est のスペル変化ルール
  { id: 'G19-3', unitId: 'G19', quick: false, domain: 'grammar', prompt: 'easy と big の正しい比較級の組み合わせは？',
    options: [{ label: 'easier / bigger', val: 'A', correct: true }, { label: 'easyer / biger', val: 'B', note: 'y→ier・g重ね忘れ' }, { label: 'easier / biger', val: 'C', note: 'g重ね忘れ' }, { label: 'easyer / bigger', val: 'D', note: 'y→ier忘れ' }],
    advice: '子音字＋y は y を i にして -er、短母音＋子音字は重ねて -er にします。' },
  { id: 'G19-4', unitId: 'G19', quick: false, domain: 'grammar', prompt: 'large と hot の正しい最上級の組み合わせは？',
    options: [{ label: 'largest / hottest', val: 'A', correct: true }, { label: 'largeest / hotest', val: 'B', note: 'stのみ・t重ね忘れ' }, { label: 'largest / hotest', val: 'C', note: 't重ね忘れ' }, { label: 'largeest / hottest', val: 'D', note: 'eで終わる語は -st のみ' }],
    advice: 'large → largest（-stのみ）、hot → hottest（tを重ねて -est）です。' },
  // ③ 長い単語（more / most）
  { id: 'G19-5', unitId: 'G19', quick: true, domain: 'grammar', prompt: '「この本はあの本より面白いです。」 This book is (  ) interesting than that one.',
    options: [{ label: 'more', val: 'A', correct: true }, { label: 'most', val: 'B', note: '最上級の most を使用' }, { label: 'very', val: 'C', note: '比較級になっていない' }, { label: 'much', val: 'D', note: '比較級になっていない' }],
    advice: '後ろに than があり、長い単語（interesting）の前には more を置きます。' },
  { id: 'G19-6', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「これは日本でいちばん有名な寺です。」 This is (  ) famous temple in Japan.',
    options: [{ label: 'the most', val: 'A', correct: true }, { label: 'the more', val: 'B', note: '最上級なので most' }, { label: 'most', val: 'C', note: 'the が抜けている' }, { label: 'the famousest', val: 'D', note: 'famous は長い語なので most' }],
    advice: 'famous の最上級は the most famous です。' },
  // ④ 不規則変化
  { id: 'G19-7', unitId: 'G19', quick: false, domain: 'grammar', prompt: 'good の比較級と最上級の正しい組み合わせは？',
    options: [{ label: 'better / best', val: 'A', correct: true }, { label: 'gooder / goodest', val: 'B', note: 'good は不規則変化' }, { label: 'more / most', val: 'C', note: 'many/much の変化' }, { label: 'worse / worst', val: 'D', note: 'bad の変化' }],
    advice: 'good / well → better → best は必ず覚えましょう。' },
  { id: 'G19-8', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「私には彼より多くの本があります。」 I have (  ) books than he does.',
    options: [{ label: 'more', val: 'A', correct: true }, { label: 'manyer', val: 'B', note: 'many の比較級は more' }, { label: 'most', val: 'C', note: 'than があるので比較級' }, { label: 'better', val: 'D', note: '数の比較は more' }],
    advice: 'many / much → more → most（不規則変化）です。' },
  // ⑤ 最上級の範囲（in vs of）
  { id: 'G19-9', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「彼は3人の中でいちばん速く走れます。」 He can run the fastest (  ) the three.',
    options: [{ label: 'of', val: 'A', correct: true }, { label: 'in', val: 'B', note: '数・複数のまとまりは of' }, { label: 'at', val: 'C', note: 'in / of を使う' }, { label: 'for', val: 'D', note: 'in / of を使う' }],
    advice: '最上級の範囲は「in＋場所・単数集団」「of＋数・複数全体」です。' },
  { id: 'G19-10', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「富士山は日本でいちばん高い山です。」 Mt. Fuji is the highest mountain (  ) Japan.',
    options: [{ label: 'in', val: 'A', correct: true }, { label: 'of', val: 'B', note: '場所・単数名詞（Japan）は in' }, { label: 'from', val: 'C', note: 'in を使う' }, { label: 'at', val: 'D', note: 'in を使う' }],
    advice: 'Japan / my class / the world のように場所・集団の単数名詞の前は in です。' },
  // ⑥ 比較の文の否定・疑問
  { id: 'G19-11', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「ユミは私より背が高いですか。」 (  ) taller than me?',
    options: [{ label: 'Is Yumi', val: 'A', correct: true }, { label: 'Does Yumi', val: 'B', note: 'tall は形容詞なので Is' }, { label: 'Yumi is', val: 'C', note: '疑問文は語順を入れ替える' }, { label: 'Are Yumi', val: 'D', note: 'Yumi は単数なので Is' }],
    advice: '形容詞の比較級を含む文のエンジンは be動詞（Is Yumi taller 〜?）です。' },
  { id: 'G19-12', unitId: 'G19', quick: false, domain: 'grammar', prompt: '「彼は私より速く泳げません。」 He (  ) swim faster than me.',
    options: [{ label: "can't", val: 'A', correct: true }, { label: "isn't", val: 'B', note: 'swim（原形）があるので can’t' }, { label: "doesn't", val: 'C', note: '「泳げません（不可能）」なので can’t' }, { label: "not", val: 'D', note: '助動詞が抜けている' }],
    advice: '意味・動詞の性質（swim）に合わせて can’t を使います。' },

  // =========================================================================
  // 【第2弾 拡充完了】G20: 比較②（同等比較・疑問詞比較） — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 同等比較（as 原級 as）
  { id: 'G20-1', unitId: 'G20', quick: true, domain: 'grammar', prompt: '「私はあなたと同じくらい速く走れます。」 I can run (  ) fast as you.',
    options: [{ label: 'as', val: 'A', correct: true }, { label: 'so', val: 'B', note: '肯定文では as 〜 as を使用' }, { label: 'than', val: 'C', note: '比較級と混同' }, { label: 'more', val: 'D', note: '比較級と混同' }],
    advice: '同等比較は「as 原級 as」の形です。' },
  { id: 'G20-2', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「このカバンはあのカバンと同じくらい大きいです。」 This bag is as (  ) as that one.',
    options: [{ label: 'big', val: 'A', correct: true }, { label: 'bigger', val: 'B', note: 'as 〜 as の間は必ず原級' }, { label: 'biggest', val: 'C', note: '最上級はNG' }, { label: 'more big', val: 'D', note: '原級を入れる' }],
    advice: 'as と as の間には比較級・最上級ではなく「原級（元の形）」を入れます。' },
  // ② 否定の同等比較（not as 原級 as）と書き換え
  { id: 'G20-3', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「Ken is not as tall as Tom.」と同じ意味になる文は？',
    options: [{ label: 'Tom is taller than Ken.', val: 'A', correct: true }, { label: 'Ken is taller than Tom.', val: 'B', note: '背の高さが逆' }, { label: 'Tom is as tall as Ken.', val: 'C', note: '同じ高さになってしまう' }, { label: 'Ken is the tallest.', val: 'D', note: '最上級になってしまう' }],
    advice: 'A is not as tall as B（AはBほど高くない）＝ B is taller than A（BはAより高い）。' },
  { id: 'G20-4', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「今日は昨日ほど寒くありません。」 Today is (  ) as yesterday.',
    options: [{ label: 'not as cold', val: 'A', correct: true }, { label: 'not as colder', val: 'B', note: 'as 〜 as の間は原級' }, { label: 'as not cold', val: 'C', note: '語順が逆' }, { label: 'no as cold', val: 'D', note: '否定は not' }],
    advice: '「〜ほど…ではない」は not as ＋ 原級 ＋ as です。' },
  // ③ 疑問詞を使った比較（選択疑問）
  { id: 'G20-5', unitId: 'G20', quick: false, type: 'reorder', domain: 'grammar', prompt: '「東京と大阪ではどちらが大きいですか。」を並べ替えよう。',
    words: ['Which', 'is', 'bigger', ',', 'Tokyo', 'or', 'Osaka', '?'], decoys: ['Who', 'the'], correctAns: 'which is bigger , tokyo or osaka ?', displayAns: 'Which is bigger, Tokyo or Osaka?',
    advice: '2つのモノのうちどちらかは「Which is 比較級, A or B?」（the は不要）。' },
  { id: 'G20-6', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「ケン・トム・マイクの中で誰がいちばん背が高いですか。」 (  ) is the tallest, Ken, Tom, or Mike?',
    options: [{ label: 'Who', val: 'A', correct: true }, { label: 'Which', val: 'B', note: '人の選択なので Who' }, { label: 'What', val: 'C', note: '人の選択は Who' }, { label: 'Whose', val: 'D', note: '「誰の」になってしまう' }],
    advice: '人について「誰がいちばん〜ですか」とたずねるときは Who を使います。' },
  // ④ like ~ better / best（好み）
  { id: 'G20-7', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「私は野球よりサッカーの方が好きです。」 I like soccer (  ) than baseball.',
    options: [{ label: 'better', val: 'A', correct: true }, { label: 'well', val: 'B', note: 'than があるので比較級の better' }, { label: 'best', val: 'C', note: '2つの比較は better' }, { label: 'good', val: 'D', note: '原級になっている' }],
    advice: '「AよりBの方が好き」は like B better than A です。' },
  { id: 'G20-8', unitId: 'G20', quick: false, domain: 'grammar', prompt: '「私は季節の中で夏がいちばん好きです。」 I like summer (  ) of all seasons.',
    options: [{ label: 'the best', val: 'A', correct: true }, { label: 'better', val: 'B', note: '3つ以上（all seasons）は最上級' }, { label: 'most', val: 'C', note: 'like 〜 (the) best が基本' }, { label: 'the goodest', val: 'D', note: 'goodは不規則変化' }],
    advice: '「〜がいちばん好き」は like 〜 (the) best です。' },

  // =========================================================================
  // 【第2弾 拡充完了】G21: 受動態（受け身） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 基本の形と過去分詞の変化
  { id: 'G21-1', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「英語は多くの国で話されています。」 English is (  ) in many countries.',
    options: [{ label: 'spoken', val: 'A', correct: true }, { label: 'spoke', val: 'B', note: '過去形ではなく過去分詞（spoken）' }, { label: 'speak', val: 'C', note: '原形はNG' }, { label: 'speaking', val: 'D', note: '進行形になってしまう' }],
    advice: '受動態は「be動詞 ＋ 過去分詞（speak - spoke - spoken）」です。' },
  { id: 'G21-2', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「この部屋は毎日掃除されます。」 This room (  ) every day.',
    options: [{ label: 'is cleaned', val: 'A', correct: true }, { label: 'cleaned', val: 'B', note: 'be動詞が抜けている' }, { label: 'are cleaned', val: 'C', note: '単数主語なので is' }, { label: 'is clean', val: 'D', note: '掃除される（動作）なので過去分詞' }],
    advice: '受動態では絶対に be動詞（is）を落とさないようにしましょう。' },
  // ② 否定・疑問・応答の4点セット（be/do混線防止）
  { id: 'G21-3', unitId: 'G21', quick: true, type: 'reorder', domain: 'grammar', prompt: '「この歌は多くの人々に愛されていますか。」を並べ替えよう。',
    words: ['Is', 'this', 'song', 'loved', 'by', 'many', 'people', '?'], decoys: ['Does', 'love'], correctAns: 'is this song loved by many people ?', displayAns: 'Is this song loved by many people?',
    advice: '受動態のエンジンは be動詞。Does ではなく Is を使います。' },
  { id: 'G21-4', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「そのドアは開けられませんでした。」 The door (  ) opened.',
    options: [{ label: "wasn't", val: 'A', correct: true }, { label: "didn't", val: 'B', note: '受動態に didn’t は絶対NG' }, { label: "weren't", val: 'C', note: '単数主語なので wasn’t' }, { label: "not", val: 'D', note: 'be動詞抜け' }],
    advice: '受動態の否定文は be動詞 ＋ not ＋ 過去分詞 です。' },
  // ③ 時制の切り替え（現在・過去・未来・助動詞）
  { id: 'G21-5', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「この橋は10年前に建てられました。」 This bridge (  ) ten years ago.',
    options: [{ label: 'was built', val: 'A', correct: true }, { label: 'is built', val: 'B', note: 'ten years ago があるので過去形' }, { label: 'were built', val: 'C', note: '単数主語なので was' }, { label: 'was builded', val: 'D', note: 'build の過去分詞は built' }],
    advice: '過去の受動態は「was / were ＋ 過去分詞」。build → built（不規則）。' },
  { id: 'G21-6', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「その部屋は明日掃除されるでしょう。」 The room will (  ) cleaned tomorrow.',
    options: [{ label: 'be', val: 'A', correct: true }, { label: 'is', val: 'B', note: 'will の後ろは原形の be' }, { label: 'was', val: 'C', note: 'will の後ろは原形の be' }, { label: '（何も入れない）', val: 'D', note: '受動態の be が抜けている' }],
    advice: '助動詞（will / can / must）＋受動態は「助動詞 ＋ be ＋ 過去分詞」です。' },
  // ④ by 以外の前置詞を使う受動態・熟語
  { id: 'G21-7', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「私は日本の歴史に興味があります。」 I am interested (  ) Japanese history.',
    options: [{ label: 'in', val: 'A', correct: true }, { label: 'by', val: 'B', note: 'be interested in のセット' }, { label: 'at', val: 'C', note: 'surprised at などと混同' }, { label: 'with', val: 'D', note: 'covered with などと混同' }],
    advice: 'be interested in（〜に興味がある）は超頻出の熟語です。' },
  { id: 'G21-8', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「その山は雪で覆われていました。」 The mountain was covered (  ) snow.',
    options: [{ label: 'with', val: 'A', correct: true }, { label: 'by', val: 'B', note: 'be covered with のセット' }, { label: 'in', val: 'C', note: 'with を使う' }, { label: 'of', val: 'D', note: 'made of などと混同' }],
    advice: 'be covered with（〜で覆われている）をセットで覚えましょう。' },
  // ⑤ 能動態 ⇄ 受動態の書き換え
  { id: 'G21-9', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「He wrote this book.」を受動態に書き換えたものは？',
    options: [{ label: 'This book was written by him.', val: 'A', correct: true }, { label: 'This book is written by him.', val: 'B', note: 'wrote は過去形なので was' }, { label: 'This book was written by he.', val: 'C', note: 'by の後ろは目的格 him' }, { label: 'This book wrote by him.', val: 'D', note: 'be動詞が抜けている' }],
    advice: '目的語を主語に出し、時制（wrote→was）をそろえ、by の後ろは目的格（him）にします。' },
  { id: 'G21-10', unitId: 'G21', quick: false, domain: 'grammar', prompt: '「Many people use this app.」を受動態に書き換えたものは？',
    options: [{ label: 'This app is used by many people.', val: 'A', correct: true }, { label: 'This app was used by many people.', val: 'B', note: 'use は現在形なので is' }, { label: 'This app are used by many people.', val: 'C', note: '単数主語なので is' }, { label: 'This app is use by many people.', val: 'D', note: '過去分詞 used にする' }],
    advice: '元の文が現在形（use）なら is used、過去形なら was used にします。' },

  // =========================================================================
  // 【第3弾 拡充完了】G22: 現在完了①（継続） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 基本の形（have / has + 過去分詞）
  { id: 'G22-1', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「ケンは2年間ずっとこの町に住んでいます。」 Ken (  ) in this town for two years.',
    options: [{ label: 'has lived', val: 'A', correct: true }, { label: 'have lived', val: 'B', note: '主語 Ken（3単数）なので has' }, { label: 'lived', val: 'C', note: '「ずっと住んでいる」は現在完了' }, { label: 'has live', val: 'D', note: '過去分詞 lived にする' }],
    advice: '3人称単数が主語の現在完了は「has ＋ 過去分詞」です。' },
  { id: 'G22-2', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「私は子どものころから彼を知っています。」 I have (  ) him since I was a child.',
    options: [{ label: 'known', val: 'A', correct: true }, { label: 'knew', val: 'B', note: 'knew は過去形。過去分詞は known' }, { label: 'know', val: 'C', note: '原形はNG' }, { label: 'knowed', val: 'D', note: 'know は不規則動詞' }],
    advice: 'know - knew - known。have の後ろは過去分詞 known です。' },
  // ② for（期間） vs since（起点）
  { id: 'G22-3', unitId: 'G22', quick: true, domain: 'grammar', prompt: '「私は3年間ずっと東京に住んでいます。」 I have lived in Tokyo (  ) three years.',
    options: [{ label: 'for', val: 'A', correct: true }, { label: 'since', val: 'B', note: '期間と起点の混同' }, { label: 'during', val: 'C', note: 'duringと混同' }, { label: 'from', val: 'D', note: 'fromを使用' }],
    advice: '「期間の長さ（three years）」の前には for、「過去の起点」には since。' },
  { id: 'G22-4', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「私は2020年からずっと英語を勉強しています。」 I have studied English (  ) 2020.',
    options: [{ label: 'since', val: 'A', correct: true }, { label: 'for', val: 'B', note: '2020 は「過去の起点（点）」なので since' }, { label: 'in', val: 'C', note: 'in 2020 は過去形のサイン' }, { label: 'at', val: 'D', note: 'since を使う' }],
    advice: '年号（2020）や last week のような「過去のスタート地点」の前は since です。' },
  // ③ 期間をたずねる疑問文（How long）
  { id: 'G22-5', unitId: 'G22', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたはどのくらいの間ここに住んでいますか。」を並べ替えよう。',
    words: ['How', 'long', 'have', 'you', 'lived', 'here', '?'], decoys: ['many', 'do'], correctAns: 'how long have you lived here ?', displayAns: 'How long have you lived here?',
    advice: '期間の長さをたずねる疑問文は「How long have/has + 主語 + 過去分詞?」です。' },
  { id: 'G22-6', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「彼はどのくらいその本を持っていますか。」 How long (  ) that book?',
    options: [{ label: 'has he had', val: 'A', correct: true }, { label: 'have he had', val: 'B', note: '主語 he なので has' }, { label: 'has he have', val: 'C', note: '過去分詞は had' }, { label: 'did he have', val: 'D', note: '現在完了なので has he had' }],
    advice: '「持っている」の have の過去分詞は had。has he had 〜? になります。' },
  // ④ 継続でよく使う状態動詞＋be動詞の過去分詞 been
  { id: 'G22-7', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「私は昨日からずっと忙しいです。」 I have (  ) busy since yesterday.',
    options: [{ label: 'been', val: 'A', correct: true }, { label: 'be', val: 'B', note: 'have の後ろは過去分詞 been' }, { label: 'was', val: 'C', note: '過去形ではなく過去分詞 been' }, { label: 'is', val: 'D', note: '過去分詞 been にする' }],
    advice: '「ずっと〜（形容詞・状態）だ」は have / has been ＋ 形容詞 です。' },
  { id: 'G22-8', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「彼は先週からずっと病気です。」 He has (  ) sick since last week.',
    options: [{ label: 'been', val: 'A', correct: true }, { label: 'be', val: 'B', note: 'has の後ろは過去分詞 been' }, { label: 'was', val: 'C', note: '過去分詞 been にする' }, { label: 'had', val: 'D', note: '形容詞 sick の前は been' }],
    advice: 'be sick の現在完了は has been sick です。' },
  // ⑤ 否定文・疑問文の作り方
  { id: 'G22-9', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「私は長い間彼に会っていません。」 I (  ) him for a long time.',
    options: [{ label: "haven't seen", val: 'A', correct: true }, { label: "don't have seen", val: 'B', note: '現在完了の否定は haven’t' }, { label: "haven't saw", val: 'C', note: '過去分詞 seen にする' }, { label: "didn't seen", val: 'D', note: '現在完了の否定は haven’t' }],
    advice: '現在完了の否定文は haven’t / hasn’t ＋ 過去分詞。do / don’t は使いません。' },
  { id: 'G22-10', unitId: 'G22', quick: false, domain: 'grammar', prompt: '「あなたは5年間ずっと野球をしていますか。」 (  ) baseball for five years?',
    options: [{ label: 'Have you played', val: 'A', correct: true }, { label: 'Do you have played', val: 'B', note: 'Do と現在完了を混ぜない' }, { label: 'Did you played', val: 'C', note: '現在完了の疑問文は Have you' }, { label: 'Has you played', val: 'D', note: '主語 you は Have' }],
    advice: '現在完了の疑問文は Have / Has を文頭に出します。' },

  // =========================================================================
  // 【第3弾 拡充完了】G23: 現在完了②（経験・完了） — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 経験用法のキーワードと語順
  { id: 'G23-1', unitId: 'G23', quick: false, type: 'reorder', domain: 'grammar', prompt: '「あなたは今までに北海道を訪れたことがありますか。」を並べ替えよう。',
    words: ['Have', 'you', 'ever', 'visited', 'Hokkaido', '?'], decoys: ['Do', 'never'], correctAns: 'have you ever visited hokkaido ?', displayAns: 'Have you ever visited Hokkaido?',
    advice: '経験の疑問文は「Have / Has + 主語 + ever + 過去分詞?」です。' },
  { id: 'G23-2', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「私は一度も納豆を食べたことがありません。」 I have (  ) eaten natto.',
    options: [{ label: 'never', val: 'A', correct: true }, { label: 'ever', val: 'B', note: '否定「一度も〜ない」は never' }, { label: 'yet', val: 'C', note: 'yet は文末に置く' }, { label: 'already', val: 'D', note: 'already は「すでに」' }],
    advice: '「一度も〜したことがない」は have / has ＋ never ＋ 過去分詞 です。' },
  // ② have been to vs have gone to
  { id: 'G23-3', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「私は2回、京都へ行ったことがあります。」 I have (  ) Kyoto twice.',
    options: [{ label: 'been to', val: 'A', correct: true }, { label: 'gone to', val: 'B', note: 'gone to は「行ってしまって今ここにいない」' }, { label: 'been in', val: 'C', note: '「行ったことがある」は been to' }, { label: 'went to', val: 'D', note: '過去形はNG' }],
    advice: '「〜へ行ったことがある（今は戻っている）」は have been to です。' },
  { id: 'G23-4', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「ケンはアメリカへ行ってしまいました（今ここにいません）。」 Ken (  ) America.',
    options: [{ label: 'has gone to', val: 'A', correct: true }, { label: 'has been to', val: 'B', note: 'been to は「行ったことがある（経験）」' }, { label: 'have gone to', val: 'C', note: '主語 Ken は has' }, { label: 'went to', val: 'D', note: '結果「今ここにいない」は has gone to' }],
    advice: '「行ってしまって今ここにいない」は have / has gone to です。' },
  // ③ 完了用法（just / already / yet）
  { id: 'G23-5', unitId: 'G23', quick: true, type: 'reorder', domain: 'grammar', prompt: '「あなたはもう昼食を食べ終えましたか。」を並べ替えよう。',
    words: ['Have', 'you', 'eaten', 'lunch', 'yet', '?'], decoys: ['Do', 'already'], correctAns: 'have you eaten lunch yet ?', displayAns: 'Have you eaten lunch yet?',
    advice: '疑問文は Have you＋過去分詞、already は疑問・否定で yet に変わります。' },
  { id: 'G23-6', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「私はちょうど宿題を終えたところです。」 I have (  ) finished my homework.',
    options: [{ label: 'just', val: 'A', correct: true }, { label: 'yet', val: 'B', note: 'yet は文末（疑問・否定）' }, { label: 'ever', val: 'C', note: 'ever は経験の疑問文' }, { label: 'ago', val: 'D', note: 'ago は過去形のサイン' }],
    advice: '「ちょうど〜したところだ」は have / has ＋ just ＋ 過去分詞 です。' },
  // ④ 現在完了と過去形の使い分け
  { id: 'G23-7', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「私は昨日、その映画を見ました。」 I (  ) that movie yesterday.',
    options: [{ label: 'saw', val: 'A', correct: true }, { label: 'have seen', val: 'B', note: 'yesterday があるときは過去形のみ' }, { label: 'seen', val: 'C', note: '過去分詞単独はNG' }, { label: 'see', val: 'D', note: 'yesterday は過去のサイン' }],
    advice: 'yesterday / last week / 〜 ago などの明確な過去の語句があるときは現在完了にせず過去形にします。' },
  { id: 'G23-8', unitId: 'G23', quick: false, domain: 'grammar', prompt: '「あなたはいつ京都へ行きましたか。」 (  ) did you go to Kyoto?',
    options: [{ label: 'When', val: 'A', correct: true }, { label: 'How long', val: 'B', note: 'How long は現在完了の継続で使う' }, { label: 'Have', val: 'C', note: 'did と併用しない' }, { label: 'Since when', val: 'D', note: '「いつから」は現在完了' }],
    advice: '「いつ〜しましたか（過去の一点）」をたずねる When は過去形（did）とセットで使います。' },
  // ⑤ 3用法（継続・経験・完了）の見分け
  { id: 'G23-9', unitId: 'G23', quick: false, domain: 'grammar', prompt: '英文「He has already cleaned his room.」は現在完了の何用法？',
    options: [{ label: '完了用法', val: 'A', correct: true }, { label: '継続用法', val: 'B', note: 'for / since がない' }, { label: '経験用法', val: 'C', note: 'ever / once 等がない' }, { label: '過去進行形', val: 'D', note: '現在完了形' }],
    advice: 'already / just / yet が目印なら「完了用法」です。' },
  { id: 'G23-10', unitId: 'G23', quick: false, domain: 'grammar', prompt: '英文「Have you ever seen snow?」と同じ用法の文はどれ？',
    options: [{ label: 'I have read this book twice.', val: 'A', correct: true }, { label: 'I have lived here for five years.', val: 'B', note: '継続用法' }, { label: 'She has just arrived at the station.', val: 'C', note: '完了用法' }, { label: 'They haven’t finished lunch yet.', val: 'D', note: '完了用法' }],
    advice: 'ever（今までに）と twice（2回）はどちらも「経験用法」の目印です。' },

  // =========================================================================
  // 【第3弾 拡充完了】G24: 分詞の後置修飾 — 4サブスキル × 各2問 = 8問
  // =========================================================================
  // ① 前置修飾と後置修飾の語順の違い
  { id: 'G24-1', unitId: 'G24', quick: false, type: 'reorder', domain: 'grammar', prompt: '「ベッドの上で眠っている赤ちゃん」を並べ替えよう。',
    words: ['a', 'baby', 'sleeping', 'on', 'the', 'bed'], decoys: ['slept'], correctAns: 'a baby sleeping on the bed', displayAns: 'a baby sleeping on the bed',
    advice: 'sleeping on the bed のように2語以上で飾るときは、名詞（a baby）の「後ろ」に置きます。' },
  { id: 'G24-2', unitId: 'G24', quick: false, domain: 'grammar', prompt: '「割れた窓（1語で飾る）」の英語は？',
    options: [{ label: 'a broken window', val: 'A', correct: true }, { label: 'a window broken', val: 'B', note: '1語だけなら名詞の前に置く' }, { label: 'a breaking window', val: 'C', note: '割られた（受動）ので broken' }, { label: 'a broke window', val: 'D', note: '過去形ではなく過去分詞 broken' }],
    advice: '分詞が1語だけのときは名詞の前（a broken window / a sleeping baby）に置きます。' },
  // ② 現在分詞（〜ing） vs 過去分詞（p.p.）の見分け
  { id: 'G24-3', unitId: 'G24', quick: true, domain: 'grammar', prompt: '「英語で書かれた手紙」 a letter (  ) in English',
    options: [{ label: 'written', val: 'A', correct: true }, { label: 'writing', val: 'B', note: '能動と受動の混同' }, { label: 'wrote', val: 'C', note: '過去形を使用' }, { label: 'write', val: 'D', note: '原形を使用' }],
    advice: '手紙は「書かれる」側（受動）なので過去分詞 written を使います。' },
  { id: 'G24-4', unitId: 'G24', quick: false, domain: 'grammar', prompt: '「公園で走っている少年」 the boy (  ) in the park',
    options: [{ label: 'running', val: 'A', correct: true }, { label: 'run', val: 'B', note: '能動「走っている」は 〜ing' }, { label: 'ran', val: 'C', note: '過去形はNG' }, { label: 'runs', val: 'D', note: '後ろから飾るときは分詞' }],
    advice: '少年は自分で「走る」側（能動）なので現在分詞 running を使います。' },
  // ③ 文全体の骨組み（主語＋動詞）の見極め（be/do混線防止）
  { id: 'G24-5', unitId: 'G24', quick: false, domain: 'grammar', prompt: '「木の下で走っている少年はケンです。」 The boy running under the tree (  ) Ken.',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'are', val: 'B', note: '主語の核は boy（単数）なので is' }, { label: 'am', val: 'C', note: '主語は I ではない' }, { label: 'does', val: 'D', note: 'The boy ＝ Ken なので be動詞' }],
    advice: '「The boy running under the tree」が1つの長い主語（単数）で、直後に動詞 is が来ます。' },
  { id: 'G24-6', unitId: 'G24', quick: false, domain: 'grammar', prompt: '「テニスをしている少女たちは私の友達です。」 The girls playing tennis (  ) my friends.',
    options: [{ label: 'are', val: 'A', correct: true }, { label: 'is', val: 'B', note: '主語の核は girls（複数）なので are' }, { label: 'do', val: 'C', note: 'be動詞を使う' }, { label: 'be', val: 'D', note: '現在形にする' }],
    advice: '主語の核は girls（複数）なので be動詞は are を選びます。' },
  // ④ 読解での訳し方
  { id: 'G24-7', unitId: 'G24', quick: false, domain: 'grammar', prompt: '英文「Look at the picture taken by Ken.」の正しい訳は？',
    options: [{ label: 'ケンによって撮られた写真を見なさい。', val: 'A', correct: true }, { label: 'ケンが写真を撮っているのを見なさい。', val: 'B', note: 'taken は過去分詞（受動）' }, { label: 'ケンはその写真を見ています。', val: 'C', note: '命令文 Look at 〜' }, { label: 'ケンは写真を撮りました。', val: 'D', note: '修飾構造の訳し方ミス' }],
    advice: '「the picture [taken by Ken]」とカッコでくくり、後ろから前の名詞へ訳し戻します。' },
  { id: 'G24-8', unitId: 'G24', quick: false, domain: 'grammar', prompt: '英文「The girl singing on the stage is Yumi.」の本当の動詞（V）は？',
    options: [{ label: 'is', val: 'A', correct: true }, { label: 'singing', val: 'B', note: 'singing は前の girl を飾る分詞' }, { label: 'girl', val: 'C', note: 'girl は主語の名詞' }, { label: 'stage', val: 'D', note: '前置詞句の中の名詞' }],
    advice: '[singing on the stage] は girl の飾り。文全体の動詞は is です。' },

  // =========================================================================
  // 【第3弾 拡充完了】G25: 関係代名詞・間接疑問文 — 5サブスキル × 各2問 = 10問
  // =========================================================================
  // ① 関係代名詞の選び方（人かモノか）
  { id: 'G25-1', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「私は英語を話す少年を知っています。」 I know a boy (  ) speaks English.',
    options: [{ label: 'who', val: 'A', correct: true }, { label: 'which', val: 'B', note: '先行詞が人（a boy）なので who' }, { label: 'what', val: 'C', note: '先行詞があるときは who/that' }, { label: 'where', val: 'D', note: '場所ではない' }],
    advice: '先行詞が「人」のときは who（または that）を使います。' },
  { id: 'G25-2', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「長いしっぽを持っている犬」 a dog (  ) has a long tail',
    options: [{ label: 'which', val: 'A', correct: true }, { label: 'who', val: 'B', note: '動物（a dog）には which / that' }, { label: 'whose', val: 'C', note: '主格の位置なので which' }, { label: 'where', val: 'D', note: '場所ではない' }],
    advice: '先行詞が「モノ・動物」のときは which（または that）を使います。' },
  // ② 主格の関係代名詞（単複一致・代名詞削除）
  { id: 'G25-3', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「速く走る少年たちは私の友達です。」 The boys who (  ) fast are my friends.',
    options: [{ label: 'run', val: 'A', correct: true }, { label: 'runs', val: 'B', note: '先行詞が boys（複数）なので run' }, { label: 'running', val: 'C', note: 'who の後ろは動詞' }, { label: 'is running', val: 'D', note: '複数主語に is はNG' }],
    advice: '関係代名詞の後ろの動詞は、先行詞（boys＝複数）の数に合わせます。' },
  { id: 'G25-4', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「ギターを弾く少女は私の妹です。」の英語は？',
    options: [{ label: 'The girl who plays the guitar is my sister.', val: 'A', correct: true }, { label: 'The girl who she plays the guitar is my sister.', val: 'B', note: 'who と she を両方残さない' }, { label: 'The girl who play the guitar is my sister.', val: 'C', note: '先行詞 girl（単数）なので plays' }, { label: 'The girl which plays the guitar is my sister.', val: 'D', note: '人には who を使う' }],
    advice: '関係代名詞 who を置いたら、重複する代名詞（she）は必ず消します。' },
  // ③ 目的格の関係代名詞と省略（接触節）
  { id: 'G25-5', unitId: 'G25', quick: false, type: 'reorder', domain: 'grammar', prompt: '「これは私が昨日買った本です。」を並べ替えよう。',
    words: ['This', 'is', 'the', 'book', 'I', 'bought', 'yesterday', '.'], decoys: ['who', 'buy'], correctAns: 'this is the book i bought yesterday .', displayAns: 'This is the book I bought yesterday.',
    advice: '「the book [I bought yesterday]」のように、目的格の関係代名詞（which/that）は省略できます。' },
  { id: 'G25-6', unitId: 'G25', quick: false, domain: 'grammar', prompt: '英文「The girl I met yesterday is Yumi.」で省略されている単語は？',
    options: [{ label: 'who / that', val: 'A', correct: true }, { label: 'which', val: 'B', note: '先行詞が人（The girl）なので who/that' }, { label: 'where', val: 'C', note: '場所ではない' }, { label: 'when', val: 'D', note: '時ではない' }],
    advice: '「名詞 ＋ 主語 ＋ 動詞」が並んでいたら、目的格の関係代名詞が省略されています。' },
  // ④ 間接疑問文の語順（超頻出）
  { id: 'G25-7', unitId: 'G25', quick: true, type: 'reorder', domain: 'grammar', prompt: '「あなたは彼がどこに住んでいるか知っていますか。」を並べ替えよう。',
    words: ['Do', 'you', 'know', 'where', 'he', 'lives', '?'], decoys: ['does', 'live'], correctAns: 'do you know where he lives ?', displayAns: 'Do you know where he lives?',
    advice: '間接疑問文の後半は「疑問詞＋主語＋動詞（肯定文の語順＝lives）」。' },
  { id: 'G25-8', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「私は彼女が昨日何を買ったか知りません。」 I don’t know what (  ) yesterday.',
    options: [{ label: 'she bought', val: 'A', correct: true }, { label: 'did she buy', val: 'B', note: '疑問詞＋主語＋動詞の語順にする' }, { label: 'she did buy', val: 'C', note: 'did を消して bought にする' }, { label: 'bought she', val: 'D', note: '主語＋動詞の順にする' }],
    advice: '間接疑問文では did を外し、動詞を過去形（bought）に戻して平叙文の語順にします。' },
  // ⑤ 疑問詞が主語になる間接疑問文・文末記号
  { id: 'G25-9', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「私は誰がその窓を割ったか知りません。」 I don’t know (  ) the window.',
    options: [{ label: 'who broke', val: 'A', correct: true }, { label: 'who did break', val: 'B', note: 'who が主語なので did は不要' }, { label: 'who break', val: 'C', note: '過去形 broke にする' }, { label: 'who was break', val: 'D', note: 'be動詞は不要' }],
    advice: '疑問詞 who 自身が主語のときは、そのまま「who ＋ 動詞」の語順で続けます。' },
  { id: 'G25-10', unitId: 'G25', quick: false, domain: 'grammar', prompt: '「私は彼が誰なのか知っています。」の正しい文は？',
    options: [{ label: 'I know who he is.', val: 'A', correct: true }, { label: 'I know who is he.', val: 'B', note: '間接疑問文は主語＋動詞の順' }, { label: 'I know who he is?', val: 'C', note: '主節 I know は肯定文なのでピリオド' }, { label: 'I know who is he?', val: 'D', note: '語順も記号もNG' }],
    advice: 'I know 〜. は肯定文なので、文末はピリオド（.）にします。' },

  // =========================================================================
  // 【第3弾 拡充完了】V01: 必須英単語（月・曜日・数字・疑問詞） — 8問
  // =========================================================================
  { id: 'V01-1', unitId: 'V01', quick: true, domain: 'vocab', prompt: '「水曜日」を表す正しい英単語は？',
    options: [{ label: 'Wednesday', val: 'A', correct: true }, { label: 'Tuesday', val: 'B', note: '火曜日と混同' }, { label: 'Thursday', val: 'C', note: '木曜日と混同' }, { label: 'Wedsday', val: 'D', note: 'スペル抜け' }],
    advice: '曜日・月は最初を大文字で書き、Wed-nes-day で覚えましょう。' },
  { id: 'V01-2', unitId: 'V01', quick: true, domain: 'vocab', prompt: '「40」と「12番目」の組み合わせは？',
    options: [{ label: 'forty / twelfth', val: 'A', correct: true }, { label: 'fourty / twelveth', val: 'B', note: 'u残し・ve→f忘れ' }, { label: 'fourteen / twelve', val: 'C', note: '14/40混同' }, { label: 'forty / twenty', val: 'D', note: '12番目/20混同' }],
    advice: 'forty（uなし）、twelfth（ve→f）は超頻出の例外スペルです。' },
  { id: 'V01-3', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「2月」と「8月」の正しいスペルの組み合わせは？',
    options: [{ label: 'February / August', val: 'A', correct: true }, { label: 'Febuary / Augast', val: 'B', note: 'r抜け・uとaの混同' }, { label: 'January / August', val: 'C', note: 'Januaryは1月' }, { label: 'February / October', val: 'D', note: 'Octoberは10月' }],
    advice: 'Feb-ru-ary の r を忘れないよう注意しましょう。' },
  { id: 'V01-4', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「どのくらい頻繁に（回数）」をたずねる疑問詞は？',
    options: [{ label: 'How often', val: 'A', correct: true }, { label: 'How long', val: 'B', note: 'How long は期間・長さ' }, { label: 'How far', val: 'C', note: 'How far は距離' }, { label: 'How old', val: 'D', note: 'How old は年齢' }],
    advice: 'How often（頻度）・How long（期間）・How far（距離）はセットで覚えましょう。' },
  { id: 'V01-5', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「第1・第2・第3」の正しい序数の組み合わせは？',
    options: [{ label: 'first / second / third', val: 'A', correct: true }, { label: 'oneth / twoth / threeth', val: 'B', note: '不規則な序数' }, { label: 'first / twoth / third', val: 'C', note: '2番目は second' }, { label: 'first / second / threeth', val: 'D', note: '3番目は third' }],
    advice: '1st＝first, 2nd＝second, 3rd＝third は日付表現でも必須です。' },
  { id: 'V01-6', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「火曜日」と「木曜日」の正しい組み合わせは？',
    options: [{ label: 'Tuesday / Thursday', val: 'A', correct: true }, { label: 'Thursday / Tuesday', val: 'B', note: '火と木が逆' }, { label: 'Tuesday / Tuesday', val: 'C', note: '重複' }, { label: 'Wednesday / Friday', val: 'D', note: '水曜・金曜' }],
    advice: 'Tue（火）・Thu（木）の区別は超頻出です。' },
  { id: 'V01-7', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「9番目」の正しい序数のスペルは？',
    options: [{ label: 'ninth', val: 'A', correct: true }, { label: 'nineth', val: 'B', note: 'nine の e を取る' }, { label: 'nint', val: 'C', note: 'th をつける' }, { label: 'ninety', val: 'D', note: '90の意味' }],
    advice: 'nine → ninth は e が落ちる例外スペルです。' },
  { id: 'V01-8', unitId: 'V01', quick: false, domain: 'vocab', prompt: '「秋」を表す英単語として正しいのは？',
    options: [{ label: 'autumn / fall', val: 'A', correct: true }, { label: 'spring', val: 'B', note: '春' }, { label: 'summer', val: 'C', note: '夏' }, { label: 'winter', val: 'D', note: '冬' }],
    advice: '秋は autumn（英）と fall（米）の両方を読めるようにしましょう。' },

  // =========================================================================
  // 【第3弾 拡充完了】R01: 読解技術・入試ひっかけ対策 — 6問
  // =========================================================================
  { id: 'R01-1', unitId: 'R01', quick: true, domain: 'reading', passage: 'The train takes about two hours to reach Kyoto from Tokyo.', prompt: '本文と同じ意味に言い換えられている選択肢は？',
    options: [{ label: 'It takes around 120 minutes to get to Kyoto by train.', val: 'A', correct: true }, { label: 'It takes exactly two hours to walk to Kyoto.', val: 'B', note: 'すり替え' }, { label: 'Kyoto is two kilometers away from Tokyo.', val: 'C', note: '時間と距離の混同' }, { label: "The train leaves Tokyo at two o'clock.", val: 'D', note: '時刻と混同' }],
    advice: 'about two hours ⇄ around 120 minutes のような言い換えを見抜きます。' },
  { id: 'R01-2', unitId: 'R01', quick: false, domain: 'reading', passage: 'Students can use the library from 9:00 a.m. to 5:00 p.m., except on Mondays.', prompt: 'この文から正しく言えることはどれ？',
    options: [{ label: '月曜日は図書館を利用できない。', val: 'A', correct: true }, { label: '月曜日だけ朝9時から開いている。', val: 'B', note: 'except（〜を除いて）の見落とし' }, { label: '毎日夜7時まで開いている。', val: 'C', note: '時刻のすり替え' }, { label: '生徒以外は毎日使える。', val: 'D', note: '主語の確認ミス' }],
    advice: 'except / only / except for などの「例外・限定条件」は入試ひっかけの最頻出です。' },
  { id: 'R01-3', unitId: 'R01', quick: false, domain: 'reading', passage: 'Ken enjoys playing soccer and listening to music after school.', prompt: '「and」が結んでいる並列の要素として正しい組み合わせは？',
    options: [{ label: 'playing soccer と listening to music', val: 'A', correct: true }, { label: 'Ken と music', val: 'B', note: '同じ形（〜ing）同士を結んでいる' }, { label: 'enjoys と after school', val: 'C', note: '形がそろっていない' }, { label: 'soccer と school', val: 'D', note: '文法的に並列ではない' }],
    advice: 'and の両側は必ず同じ形（ここでは動名詞 〜ing 同士）を結びます。' },
  { id: 'R01-4', unitId: 'R01', quick: false, domain: 'reading', passage: 'Many people visit Kyoto because it has a long history and beautiful temples.', prompt: '下線部「it」が指しているものは？',
    options: [{ label: 'Kyoto', val: 'A', correct: true }, { label: 'Many people', val: 'B', note: '複数なので they になる' }, { label: 'a long history', val: 'C', note: '意味が通らない' }, { label: 'beautiful temples', val: 'D', note: '複数なので they になる' }],
    advice: '指示語 it は「単数名詞」を受けます。単数・複数の一致をまず確認しましょう。' },
  { id: 'R01-5', unitId: 'R01', quick: false, domain: 'reading', passage: 'I wanted to buy the book, but I did not have enough money.', prompt: '筆者の気持ち・状況として最も近いものは？',
    options: [{ label: 'その本を買いたかったが、お金が足りず買えなかった。', val: 'A', correct: true }, { label: 'お金がたくさんあったので本を買った。', val: 'B', note: 'not enough の否定見落とし' }, { label: 'その本には興味がなかった。', val: 'C', note: 'wanted to buy と矛盾' }, { label: '本屋へ行く時間がなかった。', val: 'D', note: 'money（お金）と time（時間）の混同' }],
    advice: '逆接（but）の後ろに筆者の結論や状況のポイントが来ます。' },
  { id: 'R01-6', unitId: 'R01', quick: false, domain: 'reading', passage: 'Not only students but also teachers joined the volunteer event.', prompt: 'ボランティアに参加したのは誰？',
    options: [{ label: '生徒だけでなく先生も参加した。', val: 'A', correct: true }, { label: '生徒だけが参加し、先生は参加しなかった。', val: 'B', note: 'not only A but also B の意味' }, { label: '先生だけが参加した。', val: 'C', note: '両方が参加している' }, { label: '生徒も先生も参加しなかった。', val: 'D', note: 'not に釣られた誤訳' }],
    advice: 'not only A but also B（AだけでなくBも）は長文の頻出表現です。' }
];
