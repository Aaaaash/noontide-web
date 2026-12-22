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
  editions: {
    eyebrow: string;
    title: string;
    paletteNote: string;
    freeBadge: string;
    items: {
      id: 'wallpapers' | 'garmin';
      platform: string;
      title: string;
      description: string;
      meta: string;
      cta: string;
      url: string;
      image: string;
      imageAlt: string;
    }[];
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
      headlineLine1: '24 hours.',
      headlineLine2: 'One energy curve.',
      subhead: '24-hour energy curve, 14-day sleep debt, and caffeine pharmacokinetics. Works with Apple Watch, Garmin, or iPhone alone.',
      primaryCta: 'Try the Demo',
      secondaryCta: 'iOS Preview',
      testFlightCta: 'Download on the App Store',
      scrubHint: 'Drag curve to inspect each hour',
      phases: {
        rise: 'Morning Rise',
        morningPeak: 'Morning Peak',
        dip: 'Afternoon Dip',
        eveningPeak: 'Evening Peak',
        windDown: 'Wind-Down',
        melatonin: 'Suggested Bedtime'
      },
      metrics: {
        energy: 'Energy',
        caffeine: 'Active Caffeine',
        sleepDebt: '14-Day Debt',
        melatonin: 'Suggested Bedtime'
      }
    },
    caffeine: {
      eyebrow: '01 · CAFFEINE HALF-LIFE',
      title: 'Caffeine at bedtime, from the first cup to the last.',
      activeNow: 'Active at 14:30',
      bedtimeAt: 'at',
      safe: 'Within reference range',
      over: 'Above reference range',
      halfLife: 'Half-life',
      bedtime: 'Bedtime',
      threshold: '50 mg reference',
      quickAdd: 'Add a drink',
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
      title: 'How sleep debt builds, night by night.',
      debtLabel: '7-Day Rolling Debt',
      needLabel: 'Sleep Goal',
      melatoninLabel: 'Suggested Bedtime Window',
      recoveryEarly: 'Aim to sleep {m}m earlier tonight.',
      recoveryRested: 'Current sleep debt is under 30 minutes.',
      dragHint: 'Drag bars to adjust the past 7 nights · 14 days in iOS',
      weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      peakEnergyLabel: 'Morning Peak',
      dipWindowLabel: 'Afternoon Dip'
    },
    science: {
      eyebrow: '03 · SCIENCE',
      title: 'Computational models',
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
          caption: 'Builds a 28-day Median/MAD personal baseline directly from existing Apple Health history (ln HRV, resting HR, respiratory rate) and renormalizes gracefully by device.',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · PLANS',
      title: 'Privacy & Pricing',
      privacyItems: [
        { title: 'No account required', body: '' },
        { title: 'Health data stays on iPhone', body: '' },
        { title: 'No ads or behavioral tracking', body: '' }
      ],
      annualTitle: 'Annual',
      annualPrice: '$24.99 / yr',
      annualNote: '',
      lifetimeTitle: 'Lifetime',
      lifetimePrice: '$59.99',
      lifetimeNote: 'Pay once, own forever'
    },
    gallery: {
      eyebrow: 'iOS',
      title: 'Day and night',
      captions: ['Today', 'Caffeine', 'Sleep Debt', 'Nocturne'],
      imgPrefix: 'en'
    },
    editions: {
      eyebrow: 'BEYOND iOS · OPEN-SOURCE EDITIONS',
      title: 'On your desktop and wrist',
      paletteNote: 'Shared 3 Oil Palettes · Free & Open Source',
      freeBadge: 'Free · Open Source',
      items: [
        {
          id: 'wallpapers',
          platform: 'macOS · 5K .heic',
          title: 'macOS 5K Dynamic Wallpapers',
          description: 'Rendered on Metal from Noontide’s Rothko × Turner oil shader. 12 time-indexed frames per .heic file shifting across 24 hours with zero CPU usage.',
          meta: '5120 × 2880 · 3 Palettes · MIT',
          cta: 'Get on GitHub',
          url: 'https://github.com/Aaaaash/NoontideWallpapers',
          image: 'editions-wallpapers.jpg',
          imageAlt: 'Noontide 5K macOS Dynamic Wallpapers across Dawn, Noon, Dusk, and Night in 3 palettes'
        },
        {
          id: 'garmin',
          platform: 'Garmin · Connect IQ',
          title: 'Garmin AMOLED Watch Face',
          description: 'Fuses Noontide’s 24h Borbély circadian curve with live Garmin Body Battery, heart rate, and weather across 33 round AMOLED models with burn-in safe AOD.',
          meta: '33 Models · 3 Palettes · Sideload',
          cta: 'View on GitHub',
          url: 'https://github.com/Aaaaash/noontide-garmin',
          image: 'editions-garmin.jpg',
          imageAlt: 'Noontide Garmin AMOLED Watch Face palettes, Nocturne, and AOD preview'
        }
      ]
    },
    footer: {
      left: '© 2026 Noontide',
      right: 'iOS 17+ · Available on the App Store'
    }
  },
  zh: {
    lang: 'zh-Hans',
    title: 'Noontide 昼汐 — 精力节律、睡眠债与咖啡因半衰期',
    description: '14 天睡眠债、24 小时精力曲线与实时咖啡因半衰期。',
    nav: {
      brand: '昼汐',
      rhythm: '节律',
      science: '原理',
      pricing: '定价',
      langSwitch: 'English'
    },
    palettes: ['威尼斯赭', '莫奈灰青', '罗斯科酒红'],
    hero: {
      eyebrow: 'iOS · APPLE 健康',
      headlineLine1: '二十四小时',
      headlineLine2: '一条精力曲线',
      subhead: '24 小时精力曲线、14 天睡眠债与咖啡因代谢。支持 Apple Watch 和佳明，也可单独使用 iPhone。',
      primaryCta: '在线试算',
      secondaryCta: 'iOS 预览',
      testFlightCta: '前往 App Store 下载',
      scrubHint: '拖动查看各时刻的精力',
      phases: {
        rise: '清晨回升',
        morningPeak: '上午高峰',
        dip: '午后低谷',
        eveningPeak: '傍晚回升',
        windDown: '睡前放松',
        melatonin: '建议就寝时段'
      },
      metrics: {
        energy: '当前精力',
        caffeine: '当前估算量',
        sleepDebt: '14 天睡眠债',
        melatonin: '建议就寝时段'
      }
    },
    caffeine: {
      eyebrow: '01 · 咖啡因半衰期',
      title: '睡前的咖啡因余量，从第一杯算起。',
      activeNow: '14:30 体内剩余',
      bedtimeAt: '预计剩',
      safe: '低于参考值',
      over: '高于参考值',
      halfLife: '个人半衰期',
      bedtime: '目标入睡',
      threshold: '50 mg 参考线',
      quickAdd: '添加饮品',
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
      title: '睡眠债是怎样一晚晚累积的',
      debtLabel: '近 7 日累积睡眠债',
      needLabel: '每晚睡眠目标',
      melatoninLabel: '今晚建议就寝时段',
      recoveryEarly: '今晚建议提前 {m} 分钟入睡。',
      recoveryRested: '当前睡眠债不足 30 分钟。',
      dragHint: '上下拖动调整近 7 日睡眠（App 内追踪完整 14 天）',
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
          name: '咖啡因一室药代动力学模型',
          caption: '采用 Bateman 方程描述咖啡因的口服吸收与一级消除过程，估算睡前体内残余量。',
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
          name: '个体生理基线',
          caption: '直接回溯 Apple 健康既有近 28 天历史构建中位数基线（ln HRV、静息心率、呼吸频率），按设备可用信号自动重归一化。',
          citation: 'Plews et al. · Sports Med. 2013',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · 订阅',
      title: '隐私与定价',
      privacyItems: [
        { title: '无需注册', body: '' },
        { title: '健康数据仅存储在 iPhone 上', body: '' },
        { title: '无广告，无行为追踪', body: '' }
      ],
      annualTitle: '按年订阅',
      annualPrice: '¥88 / 年',
      annualNote: '',
      lifetimeTitle: '终身买断',
      lifetimePrice: '¥198',
      lifetimeNote: '一次付费，永久使用'
    },
    gallery: {
      eyebrow: 'iOS',
      title: '日间与夜间',
      captions: ['白天精力', '咖啡因半衰期', '14 天睡眠债', '暗夜模式'],
      imgPrefix: 'zh'
    },
    editions: {
      eyebrow: 'BEYOND iOS · 开源衍生',
      title: '从手机延展到桌面与腕表',
      paletteNote: '同源三色油画 · 免费开源',
      freeBadge: '开源免费',
      items: [
        {
          id: 'wallpapers',
          platform: 'macOS · 5K .heic',
          title: 'macOS 5K 动态壁纸',
          description: '由 Noontide 同款 Metal 油画着色器渲染，内置 12 帧昼夜时刻与明暗锚点，随 24 小时自然流转，零后台 CPU 占用。',
          meta: '5120 × 2880 · 3 色盘 · MIT',
          cta: 'GitHub 下载',
          url: 'https://github.com/Aaaaash/NoontideWallpapers',
          image: 'editions-wallpapers.jpg',
          imageAlt: 'Noontide 5K macOS 动态壁纸三色昼夜预览'
        },
        {
          id: 'garmin',
          platform: 'Garmin · Connect IQ',
          title: '佳明 AMOLED 昼夜表盘',
          description: '将 24 小时 Borbély 精力曲线与实时身体电量、心率、天气蚀刻于油画表盘，支持 33 款佳明圆屏机型与防烧屏 AOD。',
          meta: '33 款圆屏 · 3 色盘 · 侧载',
          cta: 'GitHub 获取',
          url: 'https://github.com/Aaaaash/noontide-garmin',
          image: 'editions-garmin.jpg',
          imageAlt: 'Noontide 佳明 AMOLED 表盘三色与息屏常亮预览'
        }
      ]
    },
    footer: {
      left: '© 2026 Noontide 昼汐',
      right: 'iOS 17+ · App Store 现已上架'
    }
  }
};
