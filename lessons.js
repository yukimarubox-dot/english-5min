/* ==========================================================================
   問題データ管理ファイル (lessons.js)
   ※ 新しい問題を追加したいときは、同じ形式で { ... }, を書き足してください。
   ========================================================================== */

const LESSON_DATA = {
  // ① 日常単語（10問）
  words: [
    { en: "Schedule", jp: "予定・スケジュール", partner: "What are you checking on your phone?", partnerJp: "スマホで何を確認しているのですか？" },
    { en: "Available", jp: "空いている・利用可能な", partner: "Is this seat taken?", partnerJp: "この席は誰か使っていますか？" },
    { en: "Recommend", jp: "おすすめする", partner: "What should I order here?", partnerJp: "ここでは何を注文するのがいいですか？" },
    { en: "Definitely", jp: "間違いなく・ぜひ", partner: "Are you coming to the party tonight?", partnerJp: "今夜のパーティーには来ますか？" },
    { en: "Appreciate", jp: "感謝する", partner: "Here is the document you asked for.", partnerJp: "頼まれていた書類をどうぞ。" },
    { en: "Convenient", jp: "便利な・都合が良い", partner: "Is 2 PM okay for our meeting?", partnerJp: "会議は午後2時で大丈夫ですか？" },
    { en: "Delicious", jp: "とても美味しい", partner: "How is your pasta?", partnerJp: "パスタの味はどうですか？" },
    { en: "Actually", jp: "実は・実際は", partner: "Have you been to Kyoto before?", partnerJp: "前に京都へ行ったことはありますか？" },
    { en: "Probably", jp: "おそらく・たぶん", partner: "Will it rain tomorrow?", partnerJp: "明日は雨が降るでしょうか？" },
    { en: "Exactly", jp: "その通り・まさに", partner: "So you want to start next Monday?", partnerJp: "つまり来週の月曜日から始めたいのですね？" }
  ],

  // ② 日常熟語（10問）
  idioms: [
    { en: "Take your time", jp: "ゆっくりどうぞ・急がなくていいよ", partner: "Sorry to keep you waiting!", partnerJp: "お待たせしてすみません！" },
    { en: "Sounds good", jp: "いいね・賛成です", partner: "Shall we grab some coffee at 3?", partnerJp: "3時にコーヒーでも飲みに行きませんか？" },
    { en: "I'm on my way", jp: "今向かっているところです", partner: "Hey, where are you right now?", partnerJp: "ねえ、今どこにいますか？" },
    { en: "Make sense", jp: "納得がいく・理にかなっている", partner: "Do you understand how this works?", partnerJp: "これがどう動くか理解できましたか？" },
    { en: "Call it a day", jp: "今日はここまでにする・切り上げる", partner: "We've finished all the tasks!", partnerJp: "すべての作業が終わりましたね！" },
    { en: "No problem", jp: "問題ないよ・どういたしまして", partner: "Thanks for helping me carry this.", partnerJp: "これを運ぶのを手伝ってくれてありがとう。" },
    { en: "Up to you", jp: "あなた次第だよ・お任せします", partner: "Where should we go for lunch?", partnerJp: "ランチはどこに行きましょうか？" },
    { en: "Kind of", jp: "ちょっとした・まあね（そんな感じ）", partner: "Are you tired after the long flight?", partnerJp: "長時間のフライトで疲れましたか？" },
    { en: "Let me know", jp: "私に知らせてね・教えてね", partner: "I'm not sure if I can join yet.", partnerJp: "まだ参加できるか分かりません。" },
    { en: "By the way", jp: "ところで・ちなみに", partner: "That was a great movie!", partnerJp: "すごく良い映画でしたね！" }
  ],

  // ③-1 日常会話：短い文（5問）
  conv_short: [
    { en: "I'm just looking around, thank you.", jp: "見ているだけです、ありがとうございます。", partner: "Welcome in! Let me know if you need help.", partnerJp: "いらっしゃいませ！何かあればお声がけください。" },
    { en: "Could I have the check, please?", jp: "お会計をお願いできますか？", partner: "Was everything okay with your meal?", partnerJp: "お食事はいかがでしたか？" },
    { en: "What time does the store close?", jp: "お店は何時に閉まりますか？", partner: "Hello, how can I help you today?", partnerJp: "こんにちは、どのようなご用件でしょうか？" },
    { en: "I'll have the same thing.", jp: "私も同じものにします。", partner: "I'm going to order the grilled salmon.", partnerJp: "私はサーモンのグリルを注文しようと思います。" },
    { en: "Nice to finally meet you.", jp: "やっとお会いできて嬉しいです。", partner: "Hi! I've heard so much about you.", partnerJp: "やあ！お話はかねがね伺っています。" }
  ],

  // ③-2 日常会話：少し長い文（5問）
  conv_medium: [
    { en: "Could I have a hot coffee to go, please?", jp: "ホットコーヒーをテイクアウトでいただけますか？", partner: "Hi there! What can I get started for you today?", partnerJp: "いらっしゃいませ！本日は何をご注文されますか？" },
    { en: "How long does it take to get to the station?", jp: "駅までどのくらい時間がかかりますか？", partner: "Excuse me, can I help you find something?", partnerJp: "すみません、何かお探しでしょうか？" },
    { en: "I'd like to check in, my name is Tanaka.", jp: "チェックインをお願いします、田中と申します。", partner: "Good afternoon! Welcome to our hotel.", partnerJp: "こんにちは！当ホテルへようこそ。" },
    { en: "Do you have this shirt in a medium size?", jp: "このシャツのMサイズはありますか？", partner: "Let me know if you'd like to try anything on.", partnerJp: "ご試着されたいものがあれば教えてくださいね。" },
    { en: "I'm sorry, I didn't quite catch what you said.", jp: "すみません、おっしゃったことがよく聞き取れませんでした。", partner: "You can take the shuttle bus from platform three.", partnerJp: "3番乗り場からシャトルバスに乗れますよ。" }
  ],

  // ③-3 日常会話：長めの文（5問）
  conv_long: [
    { en: "Could you speak a little more slowly, please? I'm still learning English.", jp: "もう少しゆっくり話していただけますか？まだ英語を勉強中なんです。", partner: "If you take the express train, you'll transfer at the next stop.", partnerJp: "急行電車に乗ったら、次の駅で乗り換えになりますよ。" },
    { en: "I'm looking for a nice restaurant nearby that serves local food.", jp: "この近くで地元の料理が食べられる素敵なお店を探しています。", partner: "Are you looking for anything special for dinner tonight?", partnerJp: "今夜の夕食に何か特別なものをお探しですか？" },
    { en: "Would it be possible to change my reservation to tomorrow evening?", jp: "予約を明日の夜に変更していただくことは可能でしょうか？", partner: "Thank you for calling Green Cafe. How may I assist you?", partnerJp: "グリーンカフェにお電話ありがとうございます。どのようなご用件でしょうか？" },
    { en: "Thank you so much for your help today, I really appreciate it.", jp: "今日は本当に助けていただきありがとうございました、心から感謝します。", partner: "Here is your receipt and the map to the museum.", partnerJp: "こちらがレシートと美術館までの地図になります。" },
    { en: "I've been practicing English for five minutes every day to improve my speaking.", jp: "スピーキングを上達させるために、毎日5分間英語の練習を続けています。", partner: "Your English pronunciation is very clear and natural!", partnerJp: "あなたの英語の発音はとてもはっきりしていて自然ですね！" }
  ]
};
