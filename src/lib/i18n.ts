export type Locale = 'en' | 'zh';

export interface SiteCopy {
  lang: string;
  title: string;
  description: string;
  nav: {
    brand: string;
    rhythm: string;
    science: string;
    pricing: string;
    langSwitch: string;
  };
  palettes: [string, string, string];
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    testFlightCta: string;
    scrubHint: string;
    phases: {
      rise: string;
      morningPeak: string;
      dip: string;
      eveningPeak: string;
      windDown: string;
      melatonin: string;
    };
    metrics: {
      energy: string;
      caffeine: string;
      sleepDebt: string;
      melatonin: string;
    };
  };
  caffeine: {
    eyebrow: string;
    title: string;
    activeNow: string;
    bedtimeAt: string;
    safe: string;
    over: string;
    halfLife: string;
    bedtime: string;
    threshold: string;
    quickAdd: string;
    reset: string;
    drinks: { id: string; label: string; mg: number }[];
    defaultLog: { label: string; mg: number; hour: number; minute: number }[];
  };
  sleep: {
    eyebrow: string;
    title: string;
    debtLabel: string;
    needLabel: string;
    melatoninLabel: string;
    recoveryEarly: string;
    recoveryRested: string;
    dragHint: string;
    weekdays: string[];
    peakEnergyLabel: string;
    dipWindowLabel: string;
  };
  science: {
    eyebrow: string;
    title: string;
    models: {
      id: 'two-process' | 'bateman' | 'sleep-debt' | 'baseline';
      name: string;
      caption: string;
      citation: string;
      url: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    privacyItems: { title: string; body: string }[];
    annualTitle: string;
    annualPrice: string;
    annualNote: string;
    lifetimeTitle: string;
    lifetimePrice: string;
    lifetimeNote: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    captions: [string, string, string, string];
    imgPrefix: 'en' | 'zh';
  };
  footer: {
    left: string;
    right: string;
  };
}

export const copyByLocale: Record<Locale, SiteCopy> = {
  en: {
    lang: 'en',
    title: 'Noontide — Sleep Debt, Energy Tide & Caffeine Half-Life',
    description: 'Sleep debt, 24-hour circadian energy, and real-time caffeine half-life for iOS.',
    nav: {
      brand: 'NOONTIDE',
      rhythm: 'Rhythm',
      science: 'Science',
      pricing: 'Pricing',
      langSwitch: '简体中文'
    },
    palettes: ['Venetian', 'Celadon', 'Burgundy'],
    hero: {
      eyebrow: 'iOS · APPLE HEALTH',
      headlineLine1: 'See your energy tide.',
      headlineLine2: 'Sleep clear tonight.',
      subhead: 'Daily energy curve, 14-day sleep debt, and caffeine clearance. Works with Apple Watch, Garmin, or iPhone alone.',
      primaryCta: 'Try Live',
      secondaryCta: 'iOS Preview',
      testFlightCta: 'Join TestFlight',
      scrubHint: 'Drag curve to inspect any hour',
      phases: {
        rise: 'Morning Rise',
        morningPeak: 'Morning Peak',
        dip: 'Afternoon Dip',
        eveningPeak: 'Evening Peak',
        windDown: 'Wind-Down',
        melatonin: 'Melatonin Window'
      },
      metrics: {
        energy: 'Energy',
        caffeine: 'Active Caffeine',
        sleepDebt: '14-Day Debt',
        melatonin: 'Melatonin Window'
      }
    },
    caffeine: {
      eyebrow: '01 · CAFFEINE HALF-LIFE',
      title: 'Know tonight’s residual before you drink.',
      activeNow: 'Active at 14:30',
      bedtimeAt: 'at',
      safe: 'Sleep safe',
      over: 'Above limit',
      halfLife: 'Half-life',
      bedtime: 'Bedtime',
      threshold: '50 mg limit',
      quickAdd: 'Add a cup',
      reset: 'Reset',
      drinks: [
        { id: 'espresso', label: '+ Espresso (75 mg)', mg: 75 },
        { id: 'latte', label: '+ Oat Latte (95 mg)', mg: 95 },
        { id: 'matcha', label: '+ Matcha (60 mg)', mg: 60 },
        { id: 'coldbrew', label: '+ Cold Brew (155 mg)', mg: 155 }
      ],
      defaultLog: [
        { label: 'Double Espresso', mg: 75, hour: 8, minute: 15 },
        { label: 'Oat Latte', mg: 95, hour: 13, minute: 20 }
      ]
    },
    sleep: {
      eyebrow: '02 · 14-DAY SLEEP DEBT',
      title: 'Sleep debt shapes every peak and dip.',
      debtLabel: 'Rolling Sleep Debt',
      needLabel: 'Sleep Need',
      melatoninLabel: 'Melatonin Window',
      recoveryEarly: 'Sleep {m}m earlier tonight to clear half.',
      recoveryRested: 'Rested. Keep your current rhythm.',
      dragHint: 'Drag bars to adjust nightly sleep',
      weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      peakEnergyLabel: 'Morning Peak',
      dipWindowLabel: 'Afternoon Dip'
    },
    science: {
      eyebrow: '03 · SCIENCE',
      title: 'Computational models.',
      models: [
        {
          id: 'two-process',
          name: 'Two-Process Model of Sleep Regulation',
          caption: 'Homeostatic sleep pressure (Process S) rises during wakefulness and interacts with the circadian oscillator (Process C).',
          citation: 'Borbély · Hum. Neurobiol. 1982',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          id: 'bateman',
          name: 'One-Compartment Caffeine Pharmacokinetics',
          caption: 'Models oral absorption and first-order elimination via the Bateman equation to estimate pre-sleep residual load.',
          citation: 'Drake et al. · JCSM 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          id: 'sleep-debt',
          name: 'Cumulative Sleep Debt Decay',
          caption: 'Chronic sleep restriction accumulates dose-dependent neurobehavioral deficits, tracked via 14-day exponential decay.',
          citation: 'Van Dongen et al. · Sleep 2003',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          id: 'baseline',
          name: 'Individualized Physiological Baseline',
          caption: 'Tracks deviations in log-transformed HRV (ln HRV) and nocturnal biometrics against a 28-day rolling personal baseline.',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · PRIVACY & PRICING',
      title: 'No account. Straightforward pricing.',
      privacyItems: [
        { title: 'No account.', body: 'Open and go.' },
        { title: 'No cloud.', body: 'Health data stays on iPhone.' },
        { title: 'No tracking.', body: 'Zero ads or analytics.' }
      ],
      annualTitle: 'Annual',
      annualPrice: '$24.99 / yr',
      annualNote: '7-day free trial · vs $69/yr for similar apps',
      lifetimeTitle: 'Lifetime',
      lifetimePrice: '$59.99',
      lifetimeNote: 'Pay once, own forever'
    },
    gallery: {
      eyebrow: 'iOS',
      title: 'Day and night.',
      captions: ['Today', 'Caffeine', 'Sleep Debt', 'Nocturne'],
      imgPrefix: 'en'
    },
    footer: {
      left: '© 2026 Noontide',
      right: 'iOS 17+ · Coming Soon'
    }
  },
  zh: {
    lang: 'zh-Hans',
    title: 'Noontide 昼汐 — 精力节律、睡眠债与咖啡因半衰期',
    description: '14 天睡眠债、24 小时精力曲线与实时咖啡因半衰期。',
    nav: {
      brand: 'NOONTIDE',
      rhythm: '节律',
      science: '原理',
      pricing: '定价',
      langSwitch: 'English'
    },
    palettes: ['威尼斯赭', '莫奈灰青', '罗斯科酒红'],
    hero: {
      eyebrow: 'iOS · APPLE 健康',
      headlineLine1: '看清全天精力，',
      headlineLine2: '睡好每一晚。',
      subhead: '每日精力曲线、14 天睡眠债与咖啡因代谢。佩戴手表或仅用 iPhone 均可使用。',
      primaryCta: '在线试算',
      secondaryCta: 'iOS 预览',
      testFlightCta: '加入 TestFlight',
      scrubHint: '左右拖动曲线查看任意时刻',
      phases: {
        rise: '刚清醒',
        morningPeak: '上午高峰',
        dip: '午后低谷',
        eveningPeak: '傍晚回升',
        windDown: '睡前放松',
        melatonin: '褪黑素窗口'
      },
      metrics: {
        energy: '当前精力',
        caffeine: '体内咖啡因',
        sleepDebt: '14 天睡眠债',
        melatonin: '最佳入睡窗'
      }
    },
    caffeine: {
      eyebrow: '01 · 咖啡因半衰期',
      title: '喝之前，看清睡前剩多少。',
      activeNow: '14:30 体内剩余',
      bedtimeAt: '预计剩',
      safe: '安全入睡',
      over: '超过安全线',
      halfLife: '个人半衰期',
      bedtime: '目标入睡',
      threshold: '50 mg 安全线',
      quickAdd: '加一杯试试',
      reset: '重置',
      drinks: [
        { id: 'espresso', label: '+ 浓缩 (75 mg)', mg: 75 },
        { id: 'latte', label: '+ 燕麦拿铁 (95 mg)', mg: 95 },
        { id: 'matcha', label: '+ 抹茶 (60 mg)', mg: 60 },
        { id: 'coldbrew', label: '+ 冷萃 (155 mg)', mg: 155 }
      ],
      defaultLog: [
        { label: '双份浓缩', mg: 75, hour: 8, minute: 15 },
        { label: '燕麦拿铁', mg: 95, hour: 13, minute: 20 }
      ]
    },
    sleep: {
      eyebrow: '02 · 14 天睡眠债',
      title: '睡眠债决定白天的波峰与低谷。',
      debtLabel: '当前睡眠债',
      needLabel: '每晚睡眠目标',
      melatoninLabel: '今晚最佳入睡窗',
      recoveryEarly: '今晚早睡 {m} 分钟，可补回一半。',
      recoveryRested: '睡眠充足，保持当前节律即可。',
      dragHint: '上下拖动调整每日睡眠时长',
      weekdays: ['一', '二', '三', '四', '五', '六', '日'],
      peakEnergyLabel: '上午高峰',
      dipWindowLabel: '午后低谷'
    },
    science: {
      eyebrow: '03 · 原理',
      title: '计算模型',
      models: [
        {
          id: 'two-process',
          name: '双过程睡眠调节模型',
          caption: '睡眠稳态过程（Process S）随清醒时长单调累积，并与昼夜节律过程（Process C）叠加决定日间警觉度。',
          citation: 'Borbély · Hum. Neurobiol. 1982',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          id: 'bateman',
          name: '咖啡因一室口服药代动力学',
          caption: '以 Bateman 方程刻画口服吸收与一级指数消除，评估睡前残留浓度对睡眠潜伏期与深睡的干扰。',
          citation: 'Drake et al. · JCSM 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          id: 'sleep-debt',
          name: '累积性睡眠债衰减模型',
          caption: '慢性部分睡眠剥夺呈剂量依赖性累积认知损伤，以 14 日指数衰减递推估算当前净缺口。',
          citation: 'Van Dongen et al. · Sleep 2003',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          id: 'baseline',
          name: '个体化生理基线偏移',
          caption: '基于 28 日自然对数心率变异性（ln HRV）及夜间生理指标的稳健中位数基线，识别自主神经恢复偏移。',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · 隐私与定价',
      title: '免注册，清晰定价。',
      privacyItems: [
        { title: '无账号。', body: '打开即用。' },
        { title: '无云端。', body: '健康数据仅留本机。' },
        { title: '无追踪。', body: '零广告、零埋点。' }
      ],
      annualTitle: '按年订阅',
      annualPrice: '¥88 / 年',
      annualNote: '7 天免费试用 · 海外同类应用约 ¥480/年',
      lifetimeTitle: '终身买断',
      lifetimePrice: '¥198',
      lifetimeNote: '一次付费，永久使用'
    },
    gallery: {
      eyebrow: 'iOS',
      title: '白天与深夜。',
      captions: ['白天精力', '咖啡因半衰期', '14 天睡眠债', '暗夜模式'],
      imgPrefix: 'zh'
    },
    footer: {
      left: '© 2026 Noontide 昼汐',
      right: 'iOS 17+ · 即将上架'
    }
  }
};
