// 每日热点 · 新闻数据文件（公开站每天只需要更新这一个文件）
// 格式：DAYS 是一个数组，最新的一天放在最前面。
// 每一天：date（YYYY-MM-DD）、label（显示用日期）、headline（今日头条）、
//         domestic（国内）、world（国际）、tech（科技与 AI）
// 每条新闻：title（标题）、detail（内容）、sources（来源列表，每项 name + url）
window.DH_DAYS = [
  {
    date: "2026-12-16",
    label: "12月16日 星期三",
    headline: "G20迈阿密峰会闭幕，习近平当地时间12月15日晚同美国总统特朗普举行会晤；会晤具体内容截至北京时间16日早上尚未公布。",
    domestic: [
      { title: "习近平同美国总统特朗普举行会晤", detail: "当地时间12月15日晚，国家主席习近平在迈阿密同美国总统特朗普举行会晤，这是两人今年第四次面对面会晤。路透社援引美方官员称，双方重点讨论了将于明年1月初到期的中美贸易休战延期、稀土和AI治理等议题；此前特朗普称双方同意把关税暂停期限延长到明年1月之后，外交部15日回应称关于中美元首互动会适时发布消息。", sources: [{ name: "新华网", url: "https://www.news.cn/politics/leaders/20261216/48e4edc8910d41e59c3050b955091995/c.html" }, { name: "星岛头条", url: "https://www.stheadline.com/realtime-china/3648503/G20%E5%B3%B0%E6%9C%83%E7%B5%90%E6%9D%9F-%E7%BF%92%E8%BF%91%E5%B9%B3%E8%88%87%E7%89%B9%E6%9C%97%E6%99%AE%E8%88%89%E8%A1%8C%E6%9C%83%E6%99%A4" }, { name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_34703193" }] },
      { title: "习近平继续出席G20峰会，就能源和创新发表讲话", detail: "当地时间12月15日，习近平在迈阿密继续出席二十国集团领导人第二十一次峰会，围绕“能源富足”和“创新”议题发表重要讲话，提出加强全球能源合作的4点主张，并宣布中方发起成立世界人工智能合作组织、还将建设“新兴技术治理联合研究中心”。", sources: [{ name: "新华网", url: "https://www.news.cn/politics/leaders/20261216/c2739c95182c4b2e8d985701ed6150c9/c.html" }] },
      { title: "习近平在迈阿密会见巴西总统卢拉", detail: "当地时间12月15日下午，习近平在迈阿密出席G20峰会期间会见巴西总统卢拉，再次祝贺卢拉连任，表示愿深化人工智能、关键矿产、卫星通信、金融等重点合作；卢拉表示致力于在新任期进一步巩固巴中关系。", sources: [{ name: "澎湃新闻（央视新闻）", url: "https://www.thepaper.cn/newsDetail_forward_34708332" }] },
      { title: "国务院公布《生产安全事故隐患排查治理条例》", detail: "国务院总理李强签署国务院令，公布《生产安全事故隐患排查治理条例》，自2027年1月1日起施行。条例共6章60条，旨在压实生产经营单位主体责任，推动安全生产治理模式向事前预防转型。", sources: [{ name: "新华网", url: "https://www.news.cn/politics/leaders/20261215/ec913971016f4c7d9a25f2cd641cd797/c.html" }] },
      { title: "11月国民经济运行总体平稳", detail: "国家统计局15日公布数据：11月规模以上工业增加值同比增长4.6%，全国城镇调查失业率为5.1%，与上月持平；1至11月全国固定资产投资同比下降8.9%，其中房地产开发投资下降22.1%。", sources: [{ name: "人民网（新华社）", url: "https://finance.people.com.cn/n1/2026/1215/c1004-40851838.html" }, { name: "澎湃新闻", url: "https://www.thepaper.cn/expressNews/2026-12-15" }] },
      { title: "11月一线城市房价同比由降转涨", detail: "国家统计局15日发布11月70城房价数据：一线城市商品住宅销售价格同比由降转涨，其中新房同比上涨0.4%、二手房同比上涨0.5%；深圳成为继上海之后第二个二手房价格同比转正的一线城市，北京、广州仍在调整。", sources: [{ name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_34704261" }] },
      { title: "全国最大电力负荷今冬首破历史度冬极值", detail: "国家能源局数据显示，12月15日全国最大电力负荷达到14.53亿千瓦，今冬首次突破历史度冬极值。12月以来中东部两轮寒潮推动用电负荷快速抬升，目前全国电力供应平稳有序，电煤库存可用30天。", sources: [{ name: "新华网", url: "https://www.news.cn/fortune/20261215/ec4c46608a9c4fa6acd3ef8162b72cbd/c.html" }] },
      { title: "旅韩大熊猫“睿宝”“辉宝”平安回国", detail: "北京时间12月15日19时42分，旅居韩国三星爱宝乐园的大熊猫双胞胎“睿宝”“辉宝”在中韩双方专家护送下抵达成都天府国际机场，随后转运至中国大熊猫保护研究中心绵阳基地，接受至少30天隔离检疫。", sources: [{ name: "新华网", url: "https://www.news.cn/local/20261216/b5135dd99f904b0fa219c66c210b0eb0/c.html" }] },
    ],
    world: [
      { title: "G20迈阿密峰会闭幕，通过《多拉尔宣言》，英国接棒主席国", detail: "当地时间12月15日，G20峰会在迈阿密闭幕，通过《多拉尔宣言》，英国成为2027年轮值主席国。宣言首次未提及气候变化，也未直接提及俄乌战争；巴西拒绝签署，打破了G20以往全体一致的惯例。", sources: [{ name: "澎湃新闻（央视新闻）", url: "https://www.thepaper.cn/newsDetail_forward_34707918" }, { name: "dpa", url: "https://dpa-international.com/politics/urn:newsml:dpa.com:20090101:261215-930-154445/" }, { name: "南华早报", url: "https://www.scmp.com/news/china/diplomacy/article/3378226/g20-adopts-doral-declaration-without-brazil-china-signs-after-us-trade-fight" }, { name: "半岛电视台", url: "https://www.aljazeera.com/news/2026/12/15/ukraine-ai-energy-security-dominate-final-day-of-g20-discussions" }] },
      { title: "俄乌启动冲突以来最大规模换俘", detail: "12月15日，俄乌在白俄罗斯戈梅利州启动迄今最大规模换俘，首日双方各移交500名被俘人员。按计划双方各释放1702人、共3404人，第二阶段预计16日进行。", sources: [{ name: "新华网", url: "https://www.news.cn/world/20261216/4bccd466ce304df7bb8094f4be5cf170/c.html" }, { name: "CNN", url: "https://www.cnn.com/2026/12/15/europe/russia-ukraine-prisoner-swap-intl" }] },
      { title: "基辅遭俄军弹道导弹袭击致7死", detail: "据基辅市长克利奇科15日晚发布的消息，俄军当晚对基辅发动的弹道导弹袭击已造成7人死亡、12人受伤；泽连斯基称基辅和第聂伯市的能源设施、购物中心等受损，第聂伯市另有1人死亡。", sources: [{ name: "新华网", url: "https://www.news.cn/world/20261216/f17276a6c02b455497e25106fe91a5e9/c.html" }] },
      { title: "也门胡塞武装称对沙特境内目标发动6次袭击", detail: "胡塞武装15日称对沙特发动6次袭击，目标包括利雅得地标费萨利亚塔、吉达港及多处能源和石化设施，并称造成沙特炼油厂和石化设施起火。相关说法为胡塞单方面声明。", sources: [{ name: "网易（新华社）", url: "https://www.163.com/dy/article/LE8JPMLI05346RC6.html" }] },
      { title: "明尼苏达州以谋杀罪起诉枪杀普雷蒂的边境巡逻人员", detail: "明尼苏达州亨内平县检察官15日以两项二级谋杀罪起诉边境巡逻人员赫苏斯·奥乔亚，指控他在1月明尼阿波利斯移民执法抗议期间枪杀美国公民、重症监护护士亚历克斯·普雷蒂，并已签发逮捕令。美国司法部称此案属联邦管辖，可能引发州与联邦的管辖权之争。", sources: [{ name: "BBC", url: "https://www.bbc.com/news/articles/cjx2r3pppwgwo" }] },
      { title: "哥伦比亚与古巴、尼加拉瓜断交，古巴强烈谴责", detail: "哥伦比亚总统德拉埃斯普列亚14日晚宣布与古巴和尼加拉瓜断绝外交关系，要求两国驻哥外交人员24小时内离境。古巴外交部15日发表声明强烈谴责，古巴国家主席迪亚斯-卡内尔称这一决定“无理且敌对”。", sources: [{ name: "半岛电视台", url: "https://www.aljazeera.com/news/2026/12/15/colombia-cuts-ties-with-cuba-and-nicaragua-orders-diplomats-to-leave" }, { name: "中新网（央视新闻）", url: "https://www.chinanews.com.cn/gj/2026/12-16/10749399.shtml" }] },
      { title: "哥伦比亚西南部警察局遭爆炸袭击，50余人受伤", detail: "哥伦比亚总统15日证实，该国西南部考卡省因萨市当天发生针对当地警察局的爆炸袭击，初步统计50余人受伤，其中10人伤势严重，伤者均为平民；目前尚无组织或个人宣称负责。", sources: [{ name: "新华网", url: "https://www.news.cn/world/20261215/4aa5b4b16bbd414eab780e984fac986b/c.html" }] },
      { title: "英国首相府就驻美大使涉特朗普备忘录泄露展开调查", detail: "英国首相府对驻美大使特纳一份内部备忘录的泄露启动调查。据《泰晤士报》报道，备忘录称特朗普与普京的“友谊”阻碍了结束乌克兰战争，并形容特朗普在中期选举失利后“更像愤怒小鸟而非跛脚鸭”。英方表示首相仍信任特纳。", sources: [{ name: "BBC", url: "https://www.bbc.com/news/articles/cmwy943w1dryo" }] },
    ],
    tech: [
      { title: "谷歌一天发布多款AI模型：Lyria 4、Gemini Decision 2等", detail: "谷歌12月15日发布音乐生成模型Lyria 4，支持先规划歌曲结构、围绕用户自己的录音创作，并可只修改某一段歌词或乐器；同日发布决策模型Gemini Decision 2，面向智能体快速判断场景，并推出重新设计的Flow视频智能体。", sources: [{ name: "Google 官方博客（Lyria 4）", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/" }, { name: "Google 官方博客（Gemini Decision 2）", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/" }] },
      { title: "英伟达发布首个开放权重决策模型Nemotron 3.5 Decision", detail: "英伟达12月15日发布80亿参数的开放权重决策模型Nemotron 3.5 Decision，用于智能体中简单、重复的判断任务，可在Hugging Face下载并用自有数据后训练，加入与初创公司TypeSafe AI的Jev等决策模型的竞争。", sources: [{ name: "TechCrunch", url: "https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/" }, { name: "AI News", url: "https://www.artificialintelligence-news.com/news/nvidia-launches-nemotron-3-5-decision-model-for-agents/" }] },
      { title: "英伟达据报暂停向中国交付部分合规AI芯片，股价较峰值腰斩", detail: "路透社援引消息人士称，英伟达暂停向中国交付多款符合美国出口规定的AI芯片，包括L20、RTX Pro 5000等，并取消12月小批量交付新款RTX Pro 5500的计划；英伟达未予置评。12月15日美股英伟达跌3.6%，较10月初高点累计下跌约50%，市值蒸发近2.9万亿美元。", sources: [{ name: "TechCrunch", url: "https://techcrunch.com/2026/12/15/nvidia-reportedly-pauses-ai-chip-shipments-to-china/" }, { name: "The Hindu（法新社）", url: "https://www.thehindu.com/business/nvidia-shares-down-50-or-almost-29-tn-from-peak/article71820037.ece" }] },
      { title: "Apple智能正式登陆中国大陆，接入阿里千问", detail: "苹果随iOS 27.3等系统更新在中国大陆推出Apple智能，首批功能包括实时翻译、照片消除、视觉智能等，Siri、写作工具和视觉智能可调用阿里巴巴千问；此次不含WWDC 2026公布的下一代Siri AI功能。", sources: [{ name: "TechNode", url: "https://technode.com/2026/12/15/apple-intelligence-launches-in-china-with-alibaba-qwen-integration/" }] },
      { title: "国产AI进展：新一代全国产超节点发布，爱诗科技发布PixVerse V7", detail: "国家先进计算产业创新中心12月15日发布新一代全国产超节点，单个机柜可集成192张算力卡；同日爱诗科技发布旗舰视频生成模型PixVerse V7，首次开放最高60秒长镜头Beta模式，并称在Artificial Analysis文生视频、图生视频榜单均列全球第一。", sources: [{ name: "北京日报（央视新闻）", url: "https://xinwen.bjd.com.cn/content/s6b20f544e4b039a8e2f4d542.html" }, { name: "新浪科技", url: "https://finance.sina.com.cn/tech/roll/2026-12-15/doc-inkeermp2670797.shtml" }] },
    ],
  },
  {
    date: "2026-12-15",
    label: "12月15日 星期二",
    headline: "过去 24 小时最受关注的是甘肃会宁 5.8 级地震，截至 14 日晚已有 62 人遇难，现在的重点转向伤员救治和受灾群众过冬。",
    domestic: [
      { title: "甘肃会宁地震", detail: "12 月 14 日 5 时 13 分许，白银市会宁县发生 5.8 级地震。截至 14 日晚，甘肃 60 人遇难、142 人受伤，宁夏 2 人遇难、6 人受伤，搜救已结束。中央已下拨救灾资金，震区近几天仍可能发生 4 至 5 级地震。", sources: [{ name: "人民网", url: "http://society.people.com.cn/n1/2026/1215/c1008-40851314.html" }, { name: "中国政府网", url: "https://www.gov.cn/yaowen/liebiao/202612/content_7088687.htm" }] },
      { title: "习近平出席 G20 迈阿密峰会", detail: "习近平在会上表示保护主义保护不出竞争力，呼吁支持多边贸易体制。", sources: [{ name: "新华网", url: "https://www1.xinhuanet.com/politics/leaders/20261215/33121865d294465693bcaaf21213b2cf/c.html" }] },
      { title: "峰会期间的双边会见", detail: "习近平会见法国总统马克龙，表示中欧关系处在关键节点，双方就乌克兰危机交换意见；当天也会见了英国首相伯纳姆。", sources: [{ name: "中国政府网", url: "https://www.gov.cn/yaowen/liebiao/202612/content_7088920.htm" }] },
      { title: "雨雪冰冻进入最强时段", detail: "15 日河南、安徽、湖北、湖南部分地区有大到暴雪，贵州、湖南等地有冻雨；17 日起中东部还有新一轮大范围低温雨雪冰冻。", sources: [{ name: "中国气象局", url: "https://www.cma.gov.cn/2011xwzx/2011xqxxw/2011xzytq/202612/t20261215_8192192.html" }] },
      { title: "部分消费税明年起调整", detail: "2027 年 1 月 1 日起，小汽车、摩托车、游艇和贵重珠宝玉石的消费税改在零售环节征收；木制一次性筷子和实木复合地板取消消费税。", sources: [{ name: "网易新闻（央视新闻）", url: "https://www.163.com/dy/article/LE4DF93P000189PS.html" }] },
      { title: "商务部回应美国新出口管制", detail: "美国新增对量子和半导体领域 4 类物项的出口管制，商务部表示会评估影响并采取必要措施维护自身权益。", sources: [{ name: "新华网", url: "http://www.news.cn/fortune/20261214/d3cc4a0cb6bc46089c6c293c5c5a55ba/c.html" }] },
      { title: "社融数据", detail: "前 11 个月社会融资规模增量 30.21 万亿元，比上年同期少 3.18 万亿元；11 月末 M2 同比增长 7.1%。", sources: [{ name: "东方财富网", url: "https://finance.eastmoney.com/news/1345,202612143954735919.html" }] },
      { title: "上海台北城市论坛", detail: "论坛 12 月 16 日在台北举行，两市将签署交流合作备忘录。", sources: [{ name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_34674732" }] },
    ],
    world: [
      { title: "美印宣布贸易协议", detail: "两国在 G20 期间基本谈完一项临时协议，据报道印度预计 5 年内采购 5000 亿美元的美国商品。", sources: [{ name: "Firstpost", url: "https://www.firstpost.com/world/globe-at-a-glance-from-india-us-trade-deal-to-xi-trump-tariff-clash-at-g20-14066727.html" }] },
      { title: "中东局势升级", detail: "伊朗无人机袭击科威特一处美军使用的基地，美方称已全部拦截；霍尔木兹海峡一艘油轮遭不明抛射物击中起火。", sources: [{ name: "南华早报", url: "https://www.scmp.com/news/world/middle-east/article/3377976/kuwait-condemns-dangerous-escalation-after-iranian-drones-target-base-used-us" }, { name: "美国之音", url: "https://www.voachinese.com/a/us-official-to-voa-all-iranian-drones-over-kuwait-intercepted-20261214/8234879.html" }] },
      { title: "俄罗斯宣布节日停火", detail: "俄方宣布在乌克兰分三段停火：12 月 24 日至 26 日、12 月 31 日至 1 月 2 日、1 月 6 日至 8 日。", sources: [{ name: "Meduza", url: "https://meduza.io/en/news/2026/12/14/russia-s-defense-ministry-announces-three-ceasefires-for-christmas-new-year-and-orthodox-christmas-holidays" }] },
      { title: "以色列空袭黎巴嫩", detail: "以军打击贝卡谷地的真主党地下设施，这是以色列新政府首次批准对黎巴嫩的打击。", sources: [{ name: "半岛电视台", url: "https://www.aljazeera.com/news/2026/12/15/israel-strikes-lebanon-in-first-attack-under-new-eisenkot-government" }] },
      { title: "印度煤矿爆炸", detail: "西孟加拉邦一座煤矿爆炸，至少 1 人死亡、50 多人失踪，有毒气体让救援非常困难。", sources: [{ name: "卫报", url: "https://www.theguardian.com/world/2026/dec/15/india-coalmine-explosion-miners-trapped-chinakuri-mine" }] },
      { title: "Meta 大规模故障", detail: "Facebook、Instagram 和 WhatsApp 宕机数小时，多国用户受影响。", sources: [{ name: "BBC", url: "https://www.bbc.co.uk/news/articles/ckedq7xpxql7o" }] },
      { title: "刚果（金）楼房坍塌", detail: "布卡武一栋在建楼房坍塌，至少 19 人死亡。", sources: [{ name: "新华网", url: "https://www.xinhuanet.com/20261214/0e8da05d62f24216bdf188b551277fc8/c.html" }] },
    ],
    tech: [
      { title: "DeepSeek 发布 V4.1-Flash-1214", detail: "由英伟达 GPU 和华为昇腾联合训练，加强了自主操作电脑的能力，权重开源，价格不变。", sources: [{ name: "DeepSeek", url: "https://api-docs.deepseek.com/zh-cn/news/news261214/" }] },
      { title: "谷歌推出免费 Gemini 智能体", detail: "可以读取邮箱和日历、主动提醒待办，先在美国、加拿大、澳大利亚和韩国推出。", sources: [{ name: "Google 博客", url: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/" }] },
      { title: "OpenAI 推出 Skydive", detail: "ChatGPT 的 Mac 版可以看着屏幕，用语音或文字帮你操作电脑。", sources: [{ name: "9to5Mac", url: "https://9to5mac.com/2026/12/14/openai-launches-skydive-a-new-way-to-control-your-mac-by-voice-with-chatgpt/" }] },
      { title: "英国要求 Meta 开放 WhatsApp", detail: "英国竞争监管机构要求 Meta 继续允许第三方 AI 智能体在 WhatsApp 上运行。", sources: [{ name: "GOV.UK", url: "https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp" }] },
      { title: "Grok 进入特斯拉", detail: "特斯拉车主现在可以在车里使用 Grok Bot。", sources: [{ name: "TIKR", url: "https://www.tikr.com/blog/musk-access-your-grok-bots-from-your-tesla-the-merger-is-dead-so-what-does-tesla-get-out-of-it" }] },
    ],
  },
];
