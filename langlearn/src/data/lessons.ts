import type { Lesson } from '../types';

// 为每门课程生成 4 节课：单词、语法、口语、听力
// 内容覆盖英语/日语/韩语三级课程
export const LESSONS: Lesson[] = [
  // ============ 英语 A1 ============
  {
    id: 'en-a1-v1', courseId: 'en-a1', title: '高频基础词汇', description: '打招呼、数字与日常基础词', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: 'hello', pronunciation: '/həˈloʊ/', translation: '你好', example: 'Hello, how are you?', exampleTranslation: '你好，你好吗？', partOfSpeech: 'int.' },
      { id: 'v2', word: 'friend', pronunciation: '/frend/', translation: '朋友', example: 'She is my best friend.', exampleTranslation: '她是我最好的朋友。', partOfSpeech: 'n.' },
      { id: 'v3', word: 'water', pronunciation: '/ˈwɔːtər/', translation: '水', example: 'Can I have some water?', exampleTranslation: '我可以要些水吗？', partOfSpeech: 'n.' },
      { id: 'v4', word: 'book', pronunciation: '/bʊk/', translation: '书', example: 'I read a book every day.', exampleTranslation: '我每天读一本书。', partOfSpeech: 'n.' },
      { id: 'v5', word: 'happy', pronunciation: '/ˈhæpi/', translation: '快乐的', example: 'I am very happy today.', exampleTranslation: '我今天非常快乐。', partOfSpeech: 'adj.' },
      { id: 'v6', word: 'eat', pronunciation: '/iːt/', translation: '吃', example: 'We eat breakfast at 7.', exampleTranslation: '我们7点吃早餐。', partOfSpeech: 'v.' },
      { id: 'v7', word: 'one', pronunciation: '/wʌn/', translation: '一', example: 'I have one cat.', exampleTranslation: '我有一只猫。', partOfSpeech: 'num.' },
      { id: 'v8', word: 'family', pronunciation: '/ˈfæməli/', translation: '家庭', example: 'My family is big.', exampleTranslation: '我的家庭很大。', partOfSpeech: 'n.' },
    ],
  },
  {
    id: 'en-a1-g1', courseId: 'en-a1', title: 'Be 动词与人称', description: '掌握 am/is/are 的基本用法', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: 'Be 动词现在时', pattern: 'I am / You are / He·She·It is / We·They are', explanation: 'Be 动词用于说明身份、状态、特征。主语不同，be 动词形式不同。I 搭配 am；单数第三人称搭配 is；复数与 you 搭配 are。', examples: [
        { sentence: 'I am a student.', translation: '我是一名学生。' },
        { sentence: 'She is my sister.', translation: '她是我的姐妹。' },
        { sentence: 'They are happy.', translation: '他们很开心。' },
      ]},
      { id: 'g2', title: '一般疑问句', pattern: 'Be + 主语 + ...?', explanation: '把 be 动词提到句首即可构成一般疑问句，肯定回答用 Yes, ... am/is/are.；否定回答用 No, ... am not / is not (isn\'t) / are not (aren\'t)。', examples: [
        { sentence: 'Are you a teacher?', translation: '你是一名老师吗？' },
        { sentence: 'Is he your brother?', translation: '他是你的兄弟吗？' },
      ]},
    ],
  },
  {
    id: 'en-a1-s1', courseId: 'en-a1', title: '自我介绍跟读', description: '练习基础自我介绍发音', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: 'Hello, my name is Anna.', translation: '你好，我的名字是 Anna。', difficulty: 1 },
      { id: 's2', text: 'I am from China.', translation: '我来自中国。', difficulty: 1 },
      { id: 's3', text: 'Nice to meet you.', translation: '很高兴认识你。', difficulty: 1 },
      { id: 's4', text: 'I am learning English.', translation: '我正在学英语。', difficulty: 2 },
      { id: 's5', text: 'I work as a software engineer.', translation: '我是一名软件工程师。', difficulty: 3 },
    ],
  },
  {
    id: 'en-a1-l1', courseId: 'en-a1', title: '日常对话听力', description: '听懂基础日常问候', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'Hi Tom! How are you today? I am great, thank you. And you? I am fine.', translation: '嗨 Tom！你今天好吗？我很好，谢谢。你呢？我挺好的。', question: 'Tom 今天感觉怎么样？', options: ['很好', '不好', '生病了', '很累'], answer: 0 },
      { id: 'l2', transcript: 'What is your name? My name is Lisa. Nice to meet you, Lisa.', translation: '你叫什么名字？我叫 Lisa。很高兴认识你，Lisa。', question: '这位女士叫什么名字？', options: ['Anna', 'Lisa', 'Tom', 'Mary'], answer: 1 },
      { id: 'l3', transcript: 'Where are you from? I am from Japan. I live in Tokyo now.', translation: '你来自哪里？我来自日本。我现在住在东京。', question: '说话人现在住在哪里？', options: ['北京', '首尔', '东京', '纽约'], answer: 2 },
    ],
  },

  // ============ 英语 A2 ============
  {
    id: 'en-a2-v1', courseId: 'en-a2', title: '日常生活词汇', description: '购物、旅行、家庭场景词', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: 'airport', pronunciation: '/ˈerpɔːrt/', translation: '机场', example: 'We arrived at the airport early.', exampleTranslation: '我们很早就到了机场。', partOfSpeech: 'n.' },
      { id: 'v2', word: 'breakfast', pronunciation: '/ˈbrekfəst/', translation: '早餐', example: 'I had breakfast at home.', exampleTranslation: '我在家吃了早餐。', partOfSpeech: 'n.' },
      { id: 'v3', word: 'expensive', pronunciation: '/ɪkˈspensɪv/', translation: '昂贵的', example: 'This bag is too expensive.', exampleTranslation: '这个包太贵了。', partOfSpeech: 'adj.' },
      { id: 'v4', word: 'remember', pronunciation: '/rɪˈmembər/', translation: '记得', example: 'Do you remember me?', exampleTranslation: '你记得我吗？', partOfSpeech: 'v.' },
      { id: 'v5', word: 'weekend', pronunciation: '/ˈwiːkend/', translation: '周末', example: 'I relax on the weekend.', exampleTranslation: '我周末放松。', partOfSpeech: 'n.' },
      { id: 'v6', word: 'buy', pronunciation: '/baɪ/', translation: '买', example: 'She bought a new phone.', exampleTranslation: '她买了一部新手机。', partOfSpeech: 'v.' },
      { id: 'v7', word: 'delicious', pronunciation: '/dɪˈlɪʃəs/', translation: '美味的', example: 'The food is delicious.', exampleTranslation: '食物很美味。', partOfSpeech: 'adj.' },
      { id: 'v8', word: 'travel', pronunciation: '/ˈtrævəl/', translation: '旅行', example: 'I love to travel abroad.', exampleTranslation: '我喜欢出国旅行。', partOfSpeech: 'v.' },
    ],
  },
  {
    id: 'en-a2-g1', courseId: 'en-a2', title: '一般过去时', description: '描述过去发生的事', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '一般过去时', pattern: '主语 + 动词过去式 (+ ...)', explanation: '一般过去时表示过去某个时间发生的动作或状态。规则动词过去式加 -ed，不规则动词需单独记忆。否定用 did not (didn\'t) + 动词原形。', examples: [
        { sentence: 'I visited my grandmother yesterday.', translation: '我昨天拜访了我的祖母。' },
        { sentence: 'She did not go to school.', translation: '她没有去上学。' },
      ]},
      { id: 'g2', title: '过去时疑问句', pattern: 'Did + 主语 + 动词原形?', explanation: '构成疑问句时把 Did 提到主语前，动词恢复原形。肯定回答 Yes, ... did.；否定回答 No, ... didn\'t.', examples: [
        { sentence: 'Did you watch the movie?', translation: '你看那部电影了吗？' },
        { sentence: 'Did they arrive on time?', translation: '他们准时到了吗？' },
      ]},
    ],
  },
  {
    id: 'en-a2-s1', courseId: 'en-a2', title: '购物点餐口语', description: '练习购物与点餐场景', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: 'How much does this cost?', translation: '这个多少钱？', difficulty: 1 },
      { id: 's2', text: 'Can I have the menu, please?', translation: '请给我菜单好吗？', difficulty: 2 },
      { id: 's3', text: 'I would like a cup of coffee.', translation: '我想要一杯咖啡。', difficulty: 2 },
      { id: 's4', text: 'Could you help me find the train station?', translation: '你能帮我找火车站吗？', difficulty: 3 },
      { id: 's5', text: 'I think this price is a bit high.', translation: '我觉得这个价格有点高。', difficulty: 3 },
    ],
  },
  {
    id: 'en-a2-l1', courseId: 'en-a2', title: '旅行场景听力', description: '听懂旅行相关对话', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'Excuse me, where is the nearest bus stop? It is on the next street, behind the bank.', translation: '打扰一下，最近的公交站在哪？在下一条街，银行后面。', question: '公交站在哪里？', options: ['银行前面', '银行后面', '邮局旁边', '学校对面'], answer: 1 },
      { id: 'l2', transcript: 'I would like to buy a ticket to London. Single or return? Return, please.', translation: '我想买去伦敦的票。单程还是往返？请给我往返。', question: '乘客要买什么票？', options: ['单程票', '往返票', '月票', '团体票'], answer: 1 },
      { id: 'l3', transcript: 'What time does the train leave? It leaves at 9:30. We still have 20 minutes.', translation: '火车几点开？9:30 开。我们还有 20 分钟。', question: '现在大约几点？', options: ['9:10', '9:30', '9:50', '8:30'], answer: 0 },
    ],
  },

  // ============ 英语 B1 ============
  {
    id: 'en-b1-v1', courseId: 'en-b1', title: '观点表达词汇', description: '讨论观点、经历的高级词', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: 'achievement', pronunciation: '/əˈtʃiːvmənt/', translation: '成就', example: 'Graduating was a great achievement.', exampleTranslation: '毕业是一项伟大的成就。', partOfSpeech: 'n.' },
      { id: 'v2', word: 'consider', pronunciation: '/kənˈsɪdər/', translation: '考虑', example: 'Please consider my offer.', exampleTranslation: '请考虑我的提议。', partOfSpeech: 'v.' },
      { id: 'v3', word: 'environment', pronunciation: '/ɪnˈvaɪrənmənt/', translation: '环境', example: 'We must protect the environment.', exampleTranslation: '我们必须保护环境。', partOfSpeech: 'n.' },
      { id: 'v4', word: 'opportunity', pronunciation: '/ˌɒpəˈtjuːnəti/', translation: '机会', example: 'This is a great opportunity.', exampleTranslation: '这是一个极好的机会。', partOfSpeech: 'n.' },
      { id: 'v5', word: 'recommend', pronunciation: '/ˌrekəˈmend/', translation: '推荐', example: 'I recommend this book.', exampleTranslation: '我推荐这本书。', partOfSpeech: 'v.' },
      { id: 'v6', word: 'significant', pronunciation: '/sɪɡˈnɪfɪkənt/', translation: '重要的', example: 'There was a significant change.', exampleTranslation: '出现了重大变化。', partOfSpeech: 'adj.' },
      { id: 'v7', word: 'strategy', pronunciation: '/ˈstrætədʒi/', translation: '策略', example: 'We need a new strategy.', exampleTranslation: '我们需要新策略。', partOfSpeech: 'n.' },
      { id: 'v8', word: 'challenge', pronunciation: '/ˈtʃælɪndʒ/', translation: '挑战', example: 'Learning a language is a challenge.', exampleTranslation: '学语言是一种挑战。', partOfSpeech: 'n.' },
    ],
  },
  {
    id: 'en-b1-g1', courseId: 'en-b1', title: '现在完成时', description: '描述经历与已完成动作', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '现在完成时', pattern: '主语 + have/has + 过去分词', explanation: '现在完成时表示过去发生的动作对现在造成的影响，或表示到现在为止已完成的经历。常与 ever, never, already, yet, just 连用。', examples: [
        { sentence: 'I have visited Paris twice.', translation: '我去过巴黎两次。' },
        { sentence: 'She has just finished her homework.', translation: '她刚完成作业。' },
      ]},
      { id: 'g2', title: '现在完成时 vs 一般过去时', pattern: 'have/has + p.p.  vs  动词过去式', explanation: '现在完成时强调与现在的联系（经历、影响），不能与明确的过去时间连用；一般过去时强调过去某个具体时间发生的事，与现在无关。', examples: [
        { sentence: 'I have lost my keys. (现在还没找到)', translation: '我把钥匙弄丢了。' },
        { sentence: 'I lost my keys yesterday. (只说昨天的事)', translation: '我昨天把钥匙弄丢了。' },
      ]},
    ],
  },
  {
    id: 'en-b1-s1', courseId: 'en-b1', title: '观点表达口语', description: '表达看法与讨论', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: 'In my opinion, this is a great idea.', translation: '在我看来，这是个好主意。', difficulty: 1 },
      { id: 's2', text: 'I strongly believe that practice makes perfect.', translation: '我坚信熟能生巧。', difficulty: 2 },
      { id: 's3', text: 'Could you explain what you mean by that?', translation: '你能解释一下你那样说是什么意思吗？', difficulty: 2 },
      { id: 's4', text: 'I partially agree, but there are some concerns.', translation: '我部分同意，但还有一些顾虑。', difficulty: 3 },
      { id: 's5', text: 'Based on my experience, the best approach is consistency.', translation: '根据我的经验，最好的方法是坚持。', difficulty: 3 },
    ],
  },
  {
    id: 'en-b1-l1', courseId: 'en-b1', title: '访谈讨论听力', description: '听懂较长观点表达', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'I think remote work has both advantages and disadvantages. On one hand, it saves commuting time. On the other hand, people may feel isolated.', translation: '我认为远程工作有利有弊。一方面节省通勤时间，另一方面人们可能感到孤独。', question: '说话人认为远程工作的缺点是什么？', options: ['通勤太长', '让人感到孤独', '收入减少', '效率太低'], answer: 1 },
      { id: 'l2', transcript: 'My most memorable trip was to Kyoto last spring. The cherry blossoms were breathtaking, and the temples were so peaceful.', translation: '我最难忘的旅行是去年春天去京都。樱花美得令人窒息，寺庙非常宁静。', question: '说话人什么时候去的京都？', options: ['去年夏天', '去年秋天', '去年春天', '去年冬天'], answer: 2 },
      { id: 'l3', transcript: 'To learn a language well, you should practice every day, even for just 15 minutes. Consistency matters more than intensity.', translation: '要学好一门语言，应该每天练习，哪怕只有 15 分钟。坚持比强度更重要。', question: '说话人认为学语言最重要的是什么？', options: ['每天高强度练习', '坚持每天练习', '找外教', '背大量单词'], answer: 1 },
    ],
  },

  // ============ 日语 A1 ============
  {
    id: 'ja-a1-v1', courseId: 'ja-a1', title: '基础问候词汇', description: '掌握日常寒暄语', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: 'こんにちは', pronunciation: 'konnichiwa', translation: '你好', example: 'こんにちは、はじめまして。', exampleTranslation: '你好，初次见面。', partOfSpeech: '感' },
      { id: 'v2', word: 'ありがとう', pronunciation: 'arigatou', translation: '谢谢', example: '本当にありがとう。', exampleTranslation: '真的非常感谢。', partOfSpeech: '感' },
      { id: 'v3', word: 'さようなら', pronunciation: 'sayounara', translation: '再见', example: 'さようなら、また明日。', exampleTranslation: '再见，明天见。', partOfSpeech: '感' },
      { id: 'v4', word: '水', pronunciation: 'mizu', translation: '水', example: '水をください。', exampleTranslation: '请给我水。', partOfSpeech: '名' },
      { id: 'v5', word: '本', pronunciation: 'hon', translation: '书', example: '本を読みます。', exampleTranslation: '读书。', partOfSpeech: '名' },
      { id: 'v6', word: '先生', pronunciation: 'sensei', translation: '老师', example: '先生、おはようございます。', exampleTranslation: '老师，早上好。', partOfSpeech: '名' },
      { id: 'v7', word: '一', pronunciation: 'ichi', translation: '一', example: '一つください。', exampleTranslation: '请给我一个。', partOfSpeech: '数' },
      { id: 'v8', word: '友達', pronunciation: 'tomodachi', translation: '朋友', example: '友達に会います。', exampleTranslation: '见朋友。', partOfSpeech: '名' },
    ],
  },
  {
    id: 'ja-a1-g1', courseId: 'ja-a1', title: 'です・ます 形', description: '掌握礼貌体的基本句型', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '名词谓语句', pattern: '名詞 + は + 名詞 + です', explanation: '「〜は〜です」是最基本的判断句，相当于"～是～"。「は」是主题助词，读作 wa。「です」是礼貌体的判断助动词。', examples: [
        { sentence: '私は学生です。', translation: '我是学生。' },
        { sentence: 'これは本です。', translation: '这是书。' },
      ]},
      { id: 'g2', title: '否定与疑问', pattern: '〜ではありません / 〜ですか', explanation: '否定形式把「です」变成「では ありません」或更口语的「じゃありません」。疑问句在句末加「か」。', examples: [
        { sentence: '私は先生ではありません。', translation: '我不是老师。' },
        { sentence: 'あなたは日本人ですか。', translation: '你是日本人吗？' },
      ]},
    ],
  },
  {
    id: 'ja-a1-s1', courseId: 'ja-a1', title: '基础寒暄跟读', description: '练习日语日常问候', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: 'おはようございます。', translation: '早上好。', difficulty: 1 },
      { id: 's2', text: 'はじめまして、よろしくおねがいします。', translation: '初次见面，请多关照。', difficulty: 2 },
      { id: 's3', text: 'わたしはがくせいです。', translation: '我是学生。', difficulty: 2 },
      { id: 's4', text: 'すみません、えきはどこですか。', translation: '请问，车站在哪里？', difficulty: 3 },
      { id: 's5', text: 'いただきます。', translation: '我开动了（饭前用语）。', difficulty: 2 },
    ],
  },
  {
    id: 'ja-a1-l1', courseId: 'ja-a1', title: '基础对话听力', description: '听懂基础日语问候', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'おはようございます。おはよう。きょうはあついですね。', translation: '早上好。早。今天真热啊。', question: '今天天气怎么样？', options: ['热', '冷', '下雨', '下雪'], answer: 0 },
      { id: 'l2', transcript: 'あなたはにほんじんですか。はい、そうです。', translation: '你是日本人吗？是的，我是。', question: '对方是日本人吗？', options: ['是', '不是', '不确定', '没回答'], answer: 0 },
      { id: 'l3', transcript: 'これはなんですか。それはほんです。', translation: '这是什么？那是书。', question: '那是什么？', options: ['水', '书', '老师', '朋友'], answer: 1 },
    ],
  },

  // ============ 日语 A2 ============
  {
    id: 'ja-a2-v1', courseId: 'ja-a2', title: '日常生活词汇', description: '餐厅、交通、购物场景', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: '駅', pronunciation: 'eki', translation: '车站', example: '駅はどこですか。', exampleTranslation: '车站在哪里？', partOfSpeech: '名' },
      { id: 'v2', word: '注文', pronunciation: 'chuumon', translation: '点餐', example: '注文をおねがいします。', exampleTranslation: '请点餐。', partOfSpeech: '名·サ' },
      { id: 'v3', word: '高い', pronunciation: 'takai', translation: '高的；贵的', example: 'このりんごはたかいです。', exampleTranslation: '这个苹果很贵。', partOfSpeech: '形' },
      { id: 'v4', word: '覚える', pronunciation: 'oboeru', translation: '记住', example: '言葉を覚えます。', exampleTranslation: '记单词。', partOfSpeech: '動' },
      { id: 'v5', word: '週末', pronunciation: 'shuumatsu', translation: '周末', example: '週末に映画を見ます。', exampleTranslation: '周末看电影。', partOfSpeech: '名' },
      { id: 'v6', word: '買う', pronunciation: 'kau', translation: '买', example: '服を買いました。', exampleTranslation: '买了衣服。', partOfSpeech: '動' },
      { id: 'v7', word: 'おいしい', pronunciation: 'oishii', translation: '好吃的', example: 'この料理はおいしいです。', exampleTranslation: '这道菜很好吃。', partOfSpeech: '形' },
      { id: 'v8', word: '旅行', pronunciation: 'ryokou', translation: '旅行', example: '旅行に行きます。', exampleTranslation: '去旅行。', partOfSpeech: '名·サ' },
    ],
  },
  {
    id: 'ja-a2-g1', courseId: 'ja-a2', title: '动词て形与请求', description: '掌握て形与てください', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: 'て形变化', pattern: '動詞て形 + ください', explanation: '动词て形用于连接句子或表示请求。一类动词（五段）按词尾变化：〜く→〜いて、〜ぶ→〜んで、〜う→〜って 等。二类动词去「る」加「て」。', examples: [
        { sentence: 'ここにすわってください。', translation: '请坐在这里。' },
        { sentence: 'まどをあけてください。', translation: '请打开窗户。' },
      ]},
      { id: 'g2', title: 'て形进行与状态', pattern: '〜ています / 〜てから', explanation: '「〜ています」表示正在进行的动作或状态。「〜てから」表示做完某事之后。', examples: [
        { sentence: 'いま本を読んでいます。', translation: '我正在读书。' },
        { sentence: 'ごはんを食べてから出かけます。', translation: '吃完饭之后出门。' },
      ]},
    ],
  },
  {
    id: 'ja-a2-s1', courseId: 'ja-a2', title: '餐厅购物口语', description: '练习点餐购物场景', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: 'これをください。', translation: '请给我这个。', difficulty: 1 },
      { id: 's2', text: 'メニューをみせてください。', translation: '请给我看菜单。', difficulty: 2 },
      { id: 's3', text: 'いくらですか。', translation: '多少钱？', difficulty: 1 },
      { id: 's4', text: 'えきまでどうやっていきますか。', translation: '去车站怎么走？', difficulty: 3 },
      { id: 's5', text: 'もうすこしゆっくりはなしてください。', translation: '请再说慢一点。', difficulty: 3 },
    ],
  },
  {
    id: 'ja-a2-l1', courseId: 'ja-a2', title: '出行场景听力', description: '听懂交通购物对话', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'すみません、えきはどこですか。まっすぐいって、みぎにまがってください。', translation: '请问，车站在哪里？一直走，然后右转。', question: '去车站应该怎么走？', options: ['左转', '右转', '直走右转', '直走左转'], answer: 2 },
      { id: 'l2', transcript: 'このりんごはいくらですか。ひとつ200えんです。じゃ、みっつください。', translation: '这个苹果多少钱？一个 200 日元。那请给我三个。', question: '客人要买几个苹果？', options: ['1个', '2个', '3个', '4个'], answer: 2 },
      { id: 'l3', transcript: 'きょうはやすみですか。はい、きょうはやすみです。えいがをみにいきます。', translation: '今天休息吗？是的，今天休息。我要去看电影。', question: '说话人今天要做什么？', options: ['工作', '休息看电影', '购物', '旅行'], answer: 1 },
    ],
  },

  // ============ 日语 B1 ============
  {
    id: 'ja-b1-v1', courseId: 'ja-b1', title: '中级表达词汇', description: '表达观点与情感', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: '経験', pronunciation: 'keiken', translation: '经验', example: '豊かな経験があります。', exampleTranslation: '有丰富的经验。', partOfSpeech: '名' },
      { id: 'v2', word: '考える', pronunciation: 'kangaeru', translation: '思考', example: 'よく考えてから答えます。', exampleTranslation: '仔细思考后回答。', partOfSpeech: '動' },
      { id: 'v3', word: '環境', pronunciation: 'kankyou', translation: '环境', example: '環境を守りましょう。', exampleTranslation: '让我们保护环境。', partOfSpeech: '名' },
      { id: 'v4', word: '機会', pronunciation: 'kikai', translation: '机会', example: '良い機会ですね。', exampleTranslation: '是个好机会。', partOfSpeech: '名' },
      { id: 'v5', word: '勧める', pronunciation: 'susumeru', translation: '推荐', example: 'この本を勧めます。', exampleTranslation: '我推荐这本书。', partOfSpeech: '動' },
      { id: 'v6', word: '大切', pronunciation: 'taisetsu', translation: '重要的', example: '時間は大切です。', exampleTranslation: '时间很重要。', partOfSpeech: '形動' },
      { id: 'v7', word: '挑戦', pronunciation: 'chousen', translation: '挑战', example: '新しいことに挑戦します。', exampleTranslation: '挑战新事物。', partOfSpeech: '名·サ' },
      { id: 'v8', word: '効果', pronunciation: 'kouka', translation: '效果', example: '効果があります。', exampleTranslation: '有效果。', partOfSpeech: '名' },
    ],
  },
  {
    id: 'ja-b1-g1', courseId: 'ja-b1', title: '敬语基础', description: '掌握尊敬与谦让语', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '尊敬语', pattern: 'お/ご + 動詞 + になる', explanation: '尊敬语用于抬高对方动作，表达敬意。常用「お〜になる」「〜れる/られる」。', examples: [
        { sentence: '先生はもうお帰りになりました。', translation: '老师已经回去了。' },
        { sentence: '社長はもう来られましたか。', translation: '社长已经来了吗？' },
      ]},
      { id: 'g2', title: '谦让语', pattern: 'お/ご + 動詞 + する', explanation: '谦让语用于降低自己动作，向对方表示敬意。常用「お〜する」「〜いたします」。', examples: [
        { sentence: '私がご案内します。', translation: '我来为您带路。' },
        { sentence: 'お持ちいたします。', translation: '我帮您拿。' },
      ]},
    ],
  },
  {
    id: 'ja-b1-s1', courseId: 'ja-b1', title: '观点表达口语', description: '表达想法与讨论', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: '私の意見では、これは良い考えです。', translation: '在我看来，这是个好主意。', difficulty: 1 },
      { id: 's2', text: 'もうすこし詳しく説明してください。', translation: '请再详细说明一下。', difficulty: 2 },
      { id: 's3', text: 'そのとおりだと思います。', translation: '我也这么认为。', difficulty: 2 },
      { id: 's4', text: '部分的に賛成ですが、少し心配もあります。', translation: '我部分赞成，但有些担心。', difficulty: 3 },
      { id: 's5', text: '経験から言うと、続けることが一番大切です。', translation: '从经验来说，坚持最重要。', difficulty: 3 },
    ],
  },
  {
    id: 'ja-b1-l1', courseId: 'ja-b1', title: '访谈讨论听力', description: '听懂较长的观点表达', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: 'リモートワークにはメリットもデメリットもあります。通勤時間は減りますが、孤独を感じる人もいます。', translation: '远程工作有利有弊。通勤时间减少，但也有人感到孤独。', question: '远程工作的缺点是什么？', options: ['通勤太长', '感到孤独', '收入减少', '效率太低'], answer: 1 },
      { id: 'l2', transcript: '一番思い出に残った旅行は、去年の春に京都に行ったことです。桜がきれいで、お寺も静かでした。', translation: '最难忘的旅行是去年春天去京都。樱花很美，寺庙也很安静。', question: '说话人什么时候去的京都？', options: ['去年夏天', '去年秋天', '去年春天', '去年冬天'], answer: 2 },
      { id: 'l3', transcript: '言葉を学ぶなら、毎日少しずつ練習するのが大切です。量より継続です。', translation: '要学语言，每天少量练习很重要。比起量，坚持更重要。', question: '说话人认为学语言最重要的是什么？', options: ['每天大量练习', '坚持每天练习', '找外教', '背大量单词'], answer: 1 },
    ],
  },

  // ============ 韩语 A1 ============
  {
    id: 'ko-a1-v1', courseId: 'ko-a1', title: '基础问候词汇', description: '掌握日常问候语', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: '안녕하세요', pronunciation: 'annyeonghaseyo', translation: '你好', example: '안녕하세요, 만나서 반갑습니다.', exampleTranslation: '你好，很高兴见到你。', partOfSpeech: '感' },
      { id: 'v2', word: '감사합니다', pronunciation: 'gamsahamnida', translation: '谢谢', example: '도와주셔서 감사합니다.', exampleTranslation: '感谢你的帮助。', partOfSpeech: '感' },
      { id: 'v3', word: '물', pronunciation: 'mul', translation: '水', example: '물 주세요.', exampleTranslation: '请给我水。', partOfSpeech: '名' },
      { id: 'v4', word: '책', pronunciation: 'chaek', translation: '书', example: '책을 읽습니다.', exampleTranslation: '读书。', partOfSpeech: '名' },
      { id: 'v5', word: '선생님', pronunciation: 'seonsaengnim', translation: '老师', example: '선생님, 안녕하세요.', exampleTranslation: '老师，你好。', partOfSpeech: '名' },
      { id: 'v6', word: '친구', pronunciation: 'chingu', translation: '朋友', example: '친구를 만납니다.', exampleTranslation: '见朋友。', partOfSpeech: '名' },
      { id: 'v7', word: '하나', pronunciation: 'hana', translation: '一', example: '하나 주세요.', exampleTranslation: '请给我一个。', partOfSpeech: '数' },
      { id: 'v8', word: '학생', pronunciation: 'haksaeng', translation: '学生', example: '저는 학생입니다.', exampleTranslation: '我是学生。', partOfSpeech: '名' },
    ],
  },
  {
    id: 'ko-a1-g1', courseId: 'ko-a1', title: '입니다 / 입니다 句型', description: '掌握基本判断句', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '名词谓语句', pattern: '명사 + 은/는 + 명사 + 입니다', explanation: '「〜은/는〜입니다」是基本判断句，相当于"～是～"。「은」接在有收音的名词后，「는」接在没有收音的名词后。', examples: [
        { sentence: '저는 학생입니다.', translation: '我是学生。' },
        { sentence: '이것은 책입니다.', translation: '这是书。' },
      ]},
      { id: 'g2', title: '否定与疑问', pattern: '〜가 아닙니다 / 〜입니까', explanation: '否定形式用「〜이/가 아닙니다」（不是～）。疑问句把「입니다」变成「입니까」。', examples: [
        { sentence: '저는 선생님이 아닙니다.', translation: '我不是老师。' },
        { sentence: '당신은 한국 사람입니까?', translation: '你是韩国人吗？' },
      ]},
    ],
  },
  {
    id: 'ko-a1-s1', courseId: 'ko-a1', title: '基础问候跟读', description: '练习韩语日常问候', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: '안녕하세요.', translation: '你好。', difficulty: 1 },
      { id: 's2', text: '처음 뵙겠습니다. 잘 부탁드립니다.', translation: '初次见面，请多关照。', difficulty: 2 },
      { id: 's3', text: '저는 학생입니다.', translation: '我是学生。', difficulty: 2 },
      { id: 's4', text: '실례합니다, 역이 어디입니까?', translation: '打扰一下，车站在哪里？', difficulty: 3 },
      { id: 's5', text: '안녕히 가세요.', translation: '再见（对离开的人）。', difficulty: 2 },
    ],
  },
  {
    id: 'ko-a1-l1', courseId: 'ko-a1', title: '基础对话听力', description: '听懂基础韩语问候', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: '안녕하세요. 안녕하세요. 오늘 날씨가 좋습니다.', translation: '你好。你好。今天天气好。', question: '今天天气怎么样？', options: ['好', '坏', '下雨', '下雪'], answer: 0 },
      { id: 'l2', transcript: '당신은 한국 사람입니까? 네, 그렇습니다.', translation: '你是韩国人吗？是的，是。', question: '对方是韩国人吗？', options: ['是', '不是', '不确定', '没回答'], answer: 0 },
      { id: 'l3', transcript: '이것은 무엇입니까? 그것은 책입니다.', translation: '这是什么？那是书。', question: '那是什么？', options: ['水', '书', '老师', '朋友'], answer: 1 },
    ],
  },

  // ============ 韩语 A2 ============
  {
    id: 'ko-a2-v1', courseId: 'ko-a2', title: '日常生活词汇', description: '餐厅、交通、购物场景', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: '역', pronunciation: 'yeok', translation: '车站', example: '역이 어디입니까?', exampleTranslation: '车站在哪里？', partOfSpeech: '名' },
      { id: 'v2', word: '주문', pronunciation: 'jumun', translation: '点餐', example: '주문하겠습니다.', exampleTranslation: '我要点餐。', partOfSpeech: '名' },
      { id: 'v3', word: '비싸다', pronunciation: 'bissada', translation: '贵的', example: '이 사과는 비쌉니다.', exampleTranslation: '这个苹果很贵。', partOfSpeech: '形' },
      { id: 'v4', word: '기억하다', pronunciation: 'gieokada', translation: '记住', example: '단어를 기억합니다.', exampleTranslation: '记单词。', partOfSpeech: '動' },
      { id: 'v5', word: '주말', pronunciation: 'jumal', translation: '周末', example: '주말에 영화를 봅니다.', exampleTranslation: '周末看电影。', partOfSpeech: '名' },
      { id: 'v6', word: '사다', pronunciation: 'sada', translation: '买', example: '옷을 샀습니다.', exampleTranslation: '买了衣服。', partOfSpeech: '動' },
      { id: 'v7', word: '맛있다', pronunciation: 'masitda', translation: '好吃的', example: '이 음식은 맛있습니다.', exampleTranslation: '这道菜很好吃。', partOfSpeech: '形' },
      { id: 'v8', word: '여행', pronunciation: 'yeohaeng', translation: '旅行', example: '여행을 갑니다.', exampleTranslation: '去旅行。', partOfSpeech: '名' },
    ],
  },
  {
    id: 'ko-a2-g1', courseId: 'ko-a2', title: '基本时态', description: '掌握现在、过去、未来时', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '时态变化', pattern: '动词词干 + ㅂ니다/습니다 · 았/었습니다 · 겠습니다', explanation: '现在时用「〜ㅂ니다/습니다」；过去时用「〜았/었습니다」；未来意图用「〜겠습니다」。', examples: [
        { sentence: '밥을 먹습니다.', translation: '吃饭。' },
        { sentence: '밥을 먹었습니다.', translation: '吃过饭了。' },
        { sentence: '밥을 먹겠습니다.', translation: '我要吃饭。' },
      ]},
      { id: 'g2', title: '请求数尾', pattern: '动词词干 + 십시오 / 세요', explanation: '「〜십시오」是正式请求，「〜세요」是亲切请求。', examples: [
        { sentence: '여기에 앉으십시오.', translation: '请坐在这里。' },
        { sentence: '천천히 말씀하세요.', translation: '请慢慢说。' },
      ]},
    ],
  },
  {
    id: 'ko-a2-s1', courseId: 'ko-a2', title: '餐厅购物口语', description: '练习点餐购物场景', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: '이것 주세요.', translation: '请给我这个。', difficulty: 1 },
      { id: 's2', text: '메뉴 보여주세요.', translation: '请给我看菜单。', difficulty: 2 },
      { id: 's3', text: '얼마입니까?', translation: '多少钱？', difficulty: 1 },
      { id: 's4', text: '역까지 어떻게 갑니까?', translation: '去车站怎么走？', difficulty: 3 },
      { id: 's5', text: '조금만 천천히 말씀해 주세요.', translation: '请再说慢一点。', difficulty: 3 },
    ],
  },
  {
    id: 'ko-a2-l1', courseId: 'ko-a2', title: '出行场景听力', description: '听懂交通购物对话', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: '실례합니다, 역이 어디입니까? 쭉 가서 오른쪽으로 도세요.', translation: '打扰一下，车站在哪里？一直走然后右转。', question: '去车站应该怎么走？', options: ['左转', '右转', '直走右转', '直走左转'], answer: 2 },
      { id: 'l2', transcript: '이 사과 얼마입니까? 한 개 200원입니다. 그럼 세 개 주세요.', translation: '这个苹果多少钱？一个 200 韩元。那请给我三个。', question: '客人要买几个苹果？', options: ['1个', '2个', '3个', '4个'], answer: 2 },
      { id: 'l3', transcript: '오늘 쉽니까? 네, 오늘 쉽니다. 영화를 보러 갑니다.', translation: '今天休息吗？是的，今天休息。我要去看电影。', question: '说话人今天要做什么？', options: ['工作', '休息看电影', '购物', '旅行'], answer: 1 },
    ],
  },

  // ============ 韩语 B1 ============
  {
    id: 'ko-b1-v1', courseId: 'ko-b1', title: '中级表达词汇', description: '表达观点与情感', order: 1, type: 'vocabulary', xpReward: 50,
    vocabulary: [
      { id: 'v1', word: '경험', pronunciation: 'gyeongheom', translation: '经验', example: '풍부한 경험이 있습니다.', exampleTranslation: '有丰富的经验。', partOfSpeech: '名' },
      { id: 'v2', word: '생각하다', pronunciation: 'saenggakada', translation: '思考', example: '잘 생각하고 대답합니다.', exampleTranslation: '仔细思考后回答。', partOfSpeech: '動' },
      { id: 'v3', word: '환경', pronunciation: 'hwangyeong', translation: '环境', example: '환경을 보호합시다.', exampleTranslation: '让我们保护环境。', partOfSpeech: '名' },
      { id: 'v4', word: '기회', pronunciation: 'gihoe', translation: '机会', example: '좋은 기회입니다.', exampleTranslation: '是个好机会。', partOfSpeech: '名' },
      { id: 'v5', word: '추천하다', pronunciation: 'chucheonhada', translation: '推荐', example: '이 책을 추천합니다.', exampleTranslation: '我推荐这本书。', partOfSpeech: '動' },
      { id: 'v6', word: '중요하다', pronunciation: 'jungyohada', translation: '重要的', example: '시간은 중요합니다.', exampleTranslation: '时间很重要。', partOfSpeech: '形' },
      { id: 'v7', word: '도전', pronunciation: 'dojeon', translation: '挑战', example: '새로운 것에 도전합니다.', exampleTranslation: '挑战新事物。', partOfSpeech: '名' },
      { id: 'v8', word: '효과', pronunciation: 'hyogwa', translation: '效果', example: '효과가 있습니다.', exampleTranslation: '有效果。', partOfSpeech: '名' },
    ],
  },
  {
    id: 'ko-b1-g1', courseId: 'ko-b1', title: '间接引语与连接', description: '掌握间接引语与连接词尾', order: 2, type: 'grammar', xpReward: 60,
    grammar: [
      { id: 'g1', title: '间接引语', pattern: '〜고 합니다 / 〜냐고 합니다', explanation: '间接引语用于转述他人话。陈述句用「〜고 합니다」；疑问句用「〜냐고 합니다」；命令句用「〜라고 합니다」。', examples: [
        { sentence: '그는 온다고 했습니다.', translation: '他说他会来。' },
        { sentence: '선생님이 언제 오냐고 했습니다.', translation: '老师问什么时候来。' },
      ]},
      { id: 'g2', title: '连接词尾', pattern: '〜고 / 〜지만 / 〜어서', explanation: '「〜고」表示并列；「〜지만」表示转折；「〜어서/아서」表示原因或顺序。', examples: [
        { sentence: '밥을 먹고 학교에 갑니다.', translation: '吃完饭去学校。' },
        { sentence: '비싸지만 품질이 좋습니다.', translation: '虽然贵但质量好。' },
      ]},
    ],
  },
  {
    id: 'ko-b1-s1', courseId: 'ko-b1', title: '观点表达口语', description: '表达想法与讨论', order: 3, type: 'speaking', xpReward: 50,
    speaking: [
      { id: 's1', text: '제 생각에는 이것이 좋은 생각입니다.', translation: '在我看来，这是个好主意。', difficulty: 1 },
      { id: 's2', text: '조금 더 자세히 설명해 주세요.', translation: '请再详细说明一下。', difficulty: 2 },
      { id: 's3', text: '저도 그렇게 생각합니다.', translation: '我也这么认为。', difficulty: 2 },
      { id: 's4', text: '부분적으로 동의하지만 걱정도 있습니다.', translation: '我部分同意，但有些担心。', difficulty: 3 },
      { id: 's5', text: '경험으로 말하자면 계속하는 게 가장 중요합니다.', translation: '从经验来说，坚持最重要。', difficulty: 3 },
    ],
  },
  {
    id: 'ko-b1-l1', courseId: 'ko-b1', title: '访谈讨论听力', description: '听懂较长的观点表达', order: 4, type: 'listening', xpReward: 50,
    listening: [
      { id: 'l1', transcript: '재택근무는 장단점이 있습니다. 출퇴근 시간은 줄지만 외로움을 느끼는 사람도 있습니다.', translation: '远程工作有利有弊。通勤时间减少，但也有人感到孤独。', question: '远程工作的缺点是什么？', options: ['通勤太长', '感到孤独', '收入减少', '效率太低'], answer: 1 },
      { id: 'l2', transcript: '가장 기억에 남은 여행은 작년 봄에 교토에 간 것입니다. 벚꽃이 예쁘고 사찰도 조용했습니다.', translation: '最难忘的旅行是去年春天去京都。樱花很美，寺庙也很安静。', question: '说话人什么时候去的京都？', options: ['去年夏天', '去年秋天', '去年春天', '去年冬天'], answer: 2 },
      { id: 'l3', transcript: '언어를 배우려면 매일 조금씩 연습하는 게 중요합니다. 양보다 지속입니다.', translation: '要学语言，每天少量练习很重要。比起量，坚持更重要。', question: '说话人认为学语言最重要的是什么？', options: ['每天大量练习', '坚持每天练习', '找外教', '背大量单词'], answer: 1 },
    ],
  },
];

export function getLessonsByCourse(courseId: string): Lesson[] {
  return LESSONS.filter(l => l.courseId === courseId).sort((a, b) => a.order - b.order);
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find(l => l.id === id);
}
