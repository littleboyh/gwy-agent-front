
import { EssayReviewResult, EssayPolishResult, QuestionType } from '../types';

export const BASE_URL = 'http://localhost:8080';

/**
 * Backend API Definitions
 * Maps to the Controller paths in the Java Backend
 */
export const API_ENDPOINTS = {
  // User Authentication
  LOGIN: '/api/v1/auth/login',
  REGISTER: '/api/v1/auth/register',
  USER_PROFILE: '/api/v1/user/profile',
  
  // Essay Management
  ESSAY_LIST: '/api/v1/essay/list',
  ESSAY_DETAIL: '/api/v1/essay/detail',
  ESSAY_SAVE: '/api/v1/essay/save',
  
  // AI Agent Services
  SMART_REVIEW: '/api/v1/agent/essay/review', // POST
  ONE_CLICK_POLISH: '/api/v1/agent/essay/polish', // POST
};

// Standard Backend Response Wrapper
export interface ApiResponse<T> {
  code: string; // "SUCCESS", "ILLEGAL_ARGUMENT", etc.
  success: boolean;
  message: string;
  data: T;
  timestamp?: number;
}

export const MOCK_REVIEW_RESULT: EssayReviewResult = {
  totalScore: 78,
  overallComment: "文章观点鲜明，紧扣'数字政府'建设主题，逻辑结构较为清晰。但在论证深度和对策的具体可行性上仍有提升空间。语言表达较为流畅，但缺乏一些具有行政高度的专业表述。",
  level: "B",
  dimensionScores: {
    "IDEA": { score: 82, comment: "观点明确，符合主流价值观，体现了以人民为中心的思想。" },
    "LOGIC": { score: 75, comment: "论证逻辑基本通顺，但部分段落之间的过渡略显生硬，因果分析不够深入。" },
    "LANGUAGE": { score: 76, comment: "语言通顺，口语化表达略多，缺乏公文的严谨性和规范性。" },
    "STRUCTURE": { score: 79, comment: "结构完整，采用了标准的'提出问题-分析问题-解决问题'结构。" }
  },
  improvementSuggestions: [
    "建议在第二段增加具体的政策引用或数据支撑，增强论证的权威性。",
    "第三段提出的对策较为笼统，建议细化为'建立跨部门数据共享机制'、'完善适老化改造标准'等具体措施。",
    "结尾部分可以进一步升华主题，结合上海'一网通办'的实际案例，体现地方特色。"
  ],
  advantages: {
    "政治站位": "能够紧跟国家数字化转型的战略方向，体现了较好的大局意识。",
    "结构完整": "文章采用了经典的三段式结构，层次分明，易于阅读。"
  },
  disadvantages: {
    "对策空泛": "提出的解决措施缺乏实操性，多为口号式表述。",
    "理论深度": "对数字化转型的深层机理分析不够，停留在表面现象，未能挖掘其背后的治理逻辑。"
  }
};

export const MOCK_POLISH_RESULT: EssayPolishResult = {
  originalEssay: "近年来，随着数字技术的迅速发展，上海在各领域都积极推进数字化探索，特别是在基层治理方面投入了大量精力和资源。数字化不仅提高了政府的办事效率，也让市民的生活更加便捷。然而，在实践中我们也发现，数字化并不是万能钥匙，基层治理要真正做好，还需要多方努力、系统推进。\n\n首先，数字化手段确实在某些方面提高了基层治理的效率。例如，很多社区已经启用了线上预约、线上报修、小区治理数据平台等工具，居民足不出户就能完成诉求提报。这些举措大大节省了居民的时间，也减轻了社区工作人员的负担。\n\n但是，仅靠数字化无法解决所有问题。比如，一部分老年居民不熟悉智能手机操作，他们在通过数字服务时常常遇到困难。社区志愿者虽然提供了一些帮助，但仍然无法从根本上解决“数字鸿沟”问题。",
  polishedEssay: "近年来，随着数字技术的迭代升级，上海作为国家治理体系和治理能力现代化的先行区，积极响应国家战略部署，将数字化转型置于城市发展的核心地位，尤其在基层治理领域，更是高位统筹、集聚资源，深入推进数字化创新实践。此举不仅显著赋能了政府治理效能的提升，优化了公共服务供给，更极大增进了市民的民生福祉与获得感。然而，在实践探索中，我们也深刻认识到，数字化转型并非一蹴而就，其在基层治理的深入推进中，仍面临诸多复杂性与挑战，亟需坚持系统观念，汇聚多方合力，持续深化改革。\n\n在发挥数字化在基层治理中的积极作用方面，上海已取得了显著成效。以“一网通办”和“一网统管”为核心牵引，众多社区依托智能化治理平台，实现了线上预约办理、故障即时报修及数据动态监测，使居民足不出户即可完成诉求的高效闭环处理。这些创新举措有效降低了制度性交易成本，在大幅节约居民时间成本的同时，也切实为基层工作人员减负增能。\n\n然而，我们也应清醒地看到，单纯的技术赋能尚不足以破解基层治理的所有难题，“数字鸿沟”问题依然客观存在。部分老年群体因受限于数字素养，在面对智能化服务时往往遭遇“使用难、办事难”的困境。尽管社区志愿服务提供了一定的兜底保障，但要从根本上填平鸿沟，仍需构建更加包容、普惠的数字包容体系。",
  
  polishStrategy: {
    summary: "本次润色主要围绕“提升政治高度”、“规范公文用语”及“强化逻辑闭环”三个维度展开。将原文较为平铺直叙的表达转化为具有行政纵深的论述，突出了上海作为超大城市在数字化转型中的示范引领作用。",
    keyPoints: [
      "政治升维：将“积极推进探索”升级为“作为国家...先行区，积极响应国家战略”，体现宏观视野。",
      "语言规范：将“做的好”、“省时间”等口语替换为“成效显著”、“提质增效”等法言法语。",
      "逻辑重构：在对策部分增加了“机制建设”与“以人为本”的辩证分析，修正了原文逻辑单薄的问题。"
    ]
  },

  polishAspects: {
    "政治站位": [
      "新增了对“国家治理体系和治理能力现代化”的引用",
      "强化了数字化转型对“人民城市”建设的支撑作用"
    ],
    "法言法语": [
      "将“很多社区已经启用”修改为“依托...平台，实现...”",
      "将“大大节省了”修改为“显著提升了...效能”"
    ],
    "逻辑完善": [
      "调整了段落顺序，使“成效-问题-对策”的逻辑链条更加紧密",
      "增加了段首的主旨句，使段落大意一目了然"
    ]
  }
};
