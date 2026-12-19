export type Locale = 'en' | 'zh';

export interface SiteCopy {
  lang: string;
  title: string;
  description: string;
  nav: {
    brand: string;
    caffeineLab: string;
    sleepLab: string;
    canvas: string;
    science: string;
    pricing: string;
    langSwitch: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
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
  pigment: {
    eyebrow: string;
    title: string;
    palettes: [string, string, string];
    timeLabel: string;
    timeHint: string;
    caffeineLabel: string;
    caffeineHint: string;
    debtLabel: string;
    debtHint: string;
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
    tiers: {
      device: string;
      signals: string;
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
      caffeineLab: 'Caffeine',
      sleepLab: 'Sleep Debt',
      canvas: 'Canvas',
      science: 'Science',
      pricing: 'Pricing',
      langSwitch: '简体中文'
    },
    hero: {
      eyebrow: 'iOS · APPLE HEALTH',
      headlineLine1: 'See your energy tide.',
      headlineLine2: 'Sleep clear tonight.',
      subhead: '14-day sleep debt, 24h circadian rhythm, live caffeine half-life, and adaptive biometric recovery.',
      primaryCta: 'Try Live',
      secondaryCta: 'iOS Preview',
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
    pigment: {
      eyebrow: '03 · LIVING CANVAS',
      title: 'A canvas that reacts to your body.',
      palettes: ['Venetian', 'Celadon', 'Burgundy'],
      timeLabel: 'Time of day',
      timeHint: 'Warm daylight to dark nocturne after dusk',
      caffeineLabel: 'Caffeine',
      caffeineHint: 'Terracotta warmth fades as caffeine clears',
      debtLabel: 'Sleep debt',
      debtHint: 'Deep Prussian horizon rises with sleep debt'
    },
    science: {
      eyebrow: '04 · SCIENCE',
      title: 'Built on published physiology.',
      models: [
        {
          id: 'two-process',
          name: 'Two-Process Rhythm',
          caption: 'Wake fatigue (S) meets 7-day clock inertia (C).',
          citation: 'Borbély · Hum. Neurobiol. 1982',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          id: 'bateman',
          name: 'Bateman Caffeine Curve',
          caption: '~40m absorption peak, personal half-life decay.',
          citation: 'Drake et al. · JCSM 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          id: 'sleep-debt',
          name: '14-Day Sleep Debt',
          caption: 'Recent nights weigh more; one catch-up won’t erase it.',
          citation: 'Van Dongen et al. · Sleep 2003',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          id: 'baseline',
          name: '28-Day Robust Baseline',
          caption: 'ln(HRV), RHR & respiration catch illness even after 8h sleep.',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ],
      tiers: [
        { device: 'Apple Watch', signals: 'Sleep · ln(HRV) · RHR · Resp · Temp · Active kcal' },
        { device: 'Garmin / Oura (via Health)', signals: 'Sleep · RHR · Resp · Active kcal' },
        { device: 'iPhone Only', signals: 'Sleep Schedule / 2s Log · Rhythm · Caffeine' }
      ]
    },
    pricing: {
      eyebrow: '05 · PRIVACY & PRICING',
      title: 'No accounts. Fair pricing.',
      privacyItems: [
        { title: 'No account.', body: 'Open and go.' },
        { title: 'No cloud.', body: 'Health data stays on iPhone.' },
        { title: 'No tracking.', body: 'Zero ads or analytics.' }
      ],
      annualTitle: 'Annual',
      annualPrice: '$24.99 / yr',
      annualNote: '7-day free trial',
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
      caffeineLab: '咖啡因',
      sleepLab: '睡眠债',
      canvas: '动态画布',
      science: '科学模型',
      pricing: '定价',
      langSwitch: 'English'
    },
    hero: {
      eyebrow: 'iOS · APPLE 健康',
      headlineLine1: '看清全天精力，',
      headlineLine2: '睡好每一晚。',
      subhead: '14 天睡眠债、24 小时昼夜节律、真实咖啡因半衰期与自适应生理恢复模型。',
      primaryCta: '在线试算',
      secondaryCta: 'iOS 预览',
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
      title: '昨晚少睡的一小时，决定今天几点犯困。',
      debtLabel: '当前睡眠债',
      needLabel: '每晚睡眠目标',
      melatoninLabel: '今晚最佳入睡窗',
      recoveryEarly: '今晚早睡 {m} 分钟，可补回一半。',
      recoveryRested: '状态充足，保持当前作息。',
      dragHint: '上下拖动调整每日睡眠时长',
      weekdays: ['一', '二', '三', '四', '五', '六', '日'],
      peakEnergyLabel: '上午高峰',
      dipWindowLabel: '午后低谷'
    },
    pigment: {
      eyebrow: '03 · 动态画布',
      title: '不用看数字，一眼看懂状态。',
      palettes: ['威尼斯赭', '莫奈灰青', '罗斯科酒红'],
      timeLabel: '时间',
      timeHint: '白天暖油画，入夜切暗夜',
      caffeineLabel: '咖啡因',
      caffeineHint: '中段赭红随浓度舒展或退散',
      debtLabel: '睡眠债',
      debtHint: '欠债越高，底部深蓝越高'
    },
    science: {
      eyebrow: '04 · 科学依据',
      title: '有据可查的生理模型。',
      models: [
        {
          id: 'two-process',
          name: '双过程昼夜节律',
          caption: '清醒疲劳（S）与 7 天生物钟相位（C）分离计算。',
          citation: 'Borbély · Hum. Neurobiol. 1982',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          id: 'bateman',
          name: '咖啡因吸收与半衰期',
          caption: '约 40 分钟达峰，按个人半衰期算清睡前残留。',
          citation: 'Drake et al. · JCSM 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          id: 'sleep-debt',
          name: '14 天指数睡眠债',
          caption: '近期缺觉权重更高，一觉补觉无法清零。',
          citation: 'Van Dongen et al. · Sleep 2003',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          id: 'baseline',
          name: '28 天个人生理基线',
          caption: '对比个人中位数基线，睡满 8h 也能识别生病与高负荷。',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ],
      tiers: [
        { device: 'Apple Watch', signals: '睡眠 · ln(HRV) · 静息心率 · 呼吸频率 · 体温 · 活动消耗' },
        { device: '佳明 / Oura（经 Apple 健康）', signals: '睡眠 · 静息心率 · 呼吸频率 · 活动消耗' },
        { device: '仅 iPhone', signals: '睡眠定时 / 2 秒确认 · 昼夜节律 · 咖啡因' }
      ]
    },
    pricing: {
      eyebrow: '05 · 隐私与定价',
      title: '零账号，只有同类 1/3 价格。',
      privacyItems: [
        { title: '无账号。', body: '打开即用。' },
        { title: '无云端。', body: '健康数据仅留本机。' },
        { title: '无追踪。', body: '零广告、零埋点。' }
      ],
      annualTitle: '按年订阅',
      annualPrice: '¥88 / 年',
      annualNote: '含 7 天免费试用',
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
