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
    subhead: string;
    models: {
      index: string;
      name: string;
      formula: string;
      body: string;
      citation: string;
    }[];
    degradationTitle: string;
    tiers: {
      device: string;
      signals: string;
      note: string;
    }[];
    disclaimer: string;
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
      eyebrow: '04 · SCIENCE & MODELS',
      title: 'Not a pretty skin. Four physiological models.',
      subhead: 'Every curve and pigment wash is computed deterministically on-device—grounded in peer-reviewed chronobiology, clinical pharmacokinetics, and robust intra-individual baselines.',
      models: [
        {
          index: '01',
          name: 'Borbély Two-Process Rhythm (Separated Phase)',
          formula: 'E(t) = C(t − φ₇d) − w · S(t − t_wake) + Δ_caf',
          body: 'Separates homeostatic sleep pressure Process S (anchored to today’s actual wake time) from the endogenous circadian clock Process C (anchored to your 7-day habitual wake phase inertia)—so one early flight doesn’t falsely shift your biological melatonin window by two hours. Caffeine temporarily masks Process S via Michaelis-Menten saturation without erasing sleep debt.',
          citation: 'Borbély, Human Neurobiology (1982)'
        },
        {
          index: '02',
          name: 'Bateman Caffeine Pharmacokinetics',
          formula: 'C(t) = Σ Dᵢ · kₐ/(kₐ−kₑ) · (e⁻ᵏᵉΔᵗ − e⁻ᵏᵃΔᵗ)',
          body: 'A one-compartment oral absorption-elimination model that captures realistic ~35–45 min plasma peak absorption and personal elimination half-life (3.5h–8.0h). Multi-cup superposition and binary-search cutoff solving reveal your exact bedtime residual against the 50 mg sleep-safe threshold before you take a sip.',
          citation: 'Drake et al., Journal of Clinical Sleep Medicine (2013)'
        },
        {
          index: '03',
          name: '14-Day Exponential Sleep Debt & Nap Credit',
          formula: 'D = Σ (0.85)ᵈ · (S_need − S_actual,d) − Δ_nap',
          body: 'Chronic partial sleep loss compounds over roughly 14 days, with recent nights weighing more heavily than two weeks ago. Oversleeping credits prior debt at 0.75× efficiency, and daytime power naps restore afternoon alertness with a physiological 45-minute daily debt credit cap.',
          citation: 'Van Dongen et al., Sleep (2003)'
        },
        {
          index: '04',
          name: 'Adaptive Robust Biometric Baseline',
          formula: 'z = (ln(HRV) − Med₂₈d) / (1.4826 · MAD)',
          body: 'Sleeping 8 hours does not guarantee full energy if your body is fighting an illness or recovering from heavy training. Noontide compares overnight ln(HRV), resting heart rate, respiratory rate, wrist temperature, and active energy against your rolling 28-day Median/MAD baseline—resisting multi-day outlier drift and dynamically lowering energy ceilings or accelerating afternoon drain.',
          citation: 'Plews et al., Sports Medicine (2013)'
        }
      ],
      degradationTitle: 'Graceful degradation across hardware — uses every signal you have, works even without a watch',
      tiers: [
        {
          device: 'Apple Watch',
          signals: 'Sleep Stages · ln(HRV) · Resting HR · Overnight Respiration · Wrist Temp · Active Energy',
          note: 'Full 5-signal recovery baseline & dynamic daytime exertion drain.'
        },
        {
          device: 'Garmin / Oura via Apple Health',
          signals: 'Sleep · Resting HR · Overnight Respiration · Active Energy',
          note: 'Missing HRV renormalizes cleanly; elevated RHR & respiration still catch illness days.'
        },
        {
          device: 'iPhone Only (No Wearable)',
          signals: 'iPhone Sleep Schedule / 2-sec Confirm · 14-Day Debt · Circadian Rhythm · Caffeine PK',
          note: 'Zero-friction fallback with full circadian peaks, dips, and live caffeine safety.'
        }
      ],
      disclaimer: 'All models run 100% locally in Swift with zero cloud tracking. Designed for personal rhythm awareness, not medical diagnosis.'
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
      eyebrow: '04 · 科学模型',
      title: '不止是好看的油画，背后是四套生理数学模型。',
      subhead: '画布上的每一次色温流转与曲线起伏，均由纯本地确定性引擎实时求解——基于同行评审的睡眠医学、临床药代动力学与个体稳健生理基线。',
      models: [
        {
          index: '01',
          name: 'Borbély 双过程昼夜节律（相位分离）',
          formula: 'E(t) = C(t − φ₇d) − w · S(t − t_wake) + Δ_caf',
          body: '将稳态睡眠压力 Process S（锚定今日实际起床时刻）与内源生物钟 Process C（锚定近 7 天习惯起床惯性相位）真正分离，避免偶尔早起赶早班机时褪黑素入睡窗瞬间漂移 2 小时；咖啡因按 Michaelis-Menten 饱和曲线短暂“遮蔽”疲劳而非消除睡眠债。',
          citation: 'Borbély, Human Neurobiology (1982)'
        },
        {
          index: '02',
          name: 'Bateman 咖啡因双相药代动力学',
          formula: 'C(t) = Σ Dᵢ · kₐ/(kₐ−kₑ) · (e⁻ᵏᵉΔᵗ − e⁻ᵏᵃΔᵗ)',
          body: '采用临床药理学一室口服吸收-消除方程，真实刻画喝下后约 35–45 分钟达血药峰值，并按个人半衰期（3.5h–8.0h）指数衰减。结合多杯叠加与二分法逆向求解，在喝之前就告诉你今日安全截止点与睡前是否会超 50 mg 安全线。',
          citation: 'Drake et al., Journal of Clinical Sleep Medicine (2013)'
        },
        {
          index: '03',
          name: '14 日指数衰减睡眠债与午睡回补',
          formula: 'D = Σ (0.85)ᵈ · (S_need − S_actual,d) − Δ_nap',
          body: '慢性睡眠不足会在约 14 天内持续累积认知与精力损耗，且近期欠睡权重高于两周前。单晚补觉按 0.75 系数折算（无法一觉清零长期欠债），白天 15–30 分钟午睡可温和拉升午后精力并按 45 分钟生理上限抵扣部分睡眠债。',
          citation: 'Van Dongen et al., Sleep (2003)'
        },
        {
          index: '04',
          name: '自适应稳健生理基线（抗生病漂移）',
          formula: 'z = (ln(HRV) − Med₂₈d) / (1.4826 · MAD)',
          body: '睡满 8 小时不代表身体一定充满电。昼汐用你近 28 天的中位数 + MAD 稳健统计量（抗连续发烧/异常值污染）与 ln(HRV) 对数正态基线，自适应融合 HRV、静息心率、夜间呼吸频率、手腕体温与当日活动消耗——身体发虚或高负荷运动时，精力上限与下午掉电速度会同步真实下调。',
          citation: 'Plews et al., Sports Medicine (2013)'
        }
      ],
      degradationTitle: '多设备优雅降级：能拿到多少生理信号，就自动启用多高精度的模型',
      tiers: [
        {
          device: 'Apple Watch',
          signals: '睡眠阶段 · ln(HRV) · 静息心率 · 夜间呼吸频率 · 手腕体温 · 活动消耗',
          note: '全 5 项生理基线融合 + 日间高负荷动态掉电修正。'
        },
        {
          device: '佳明 Garmin / Oura 等同步 Apple 健康',
          signals: '睡眠 · 静息心率 · 夜间呼吸频率 · 活动消耗',
          note: '缺项自动按权重归一化；静息心率与呼吸抬升依然能敏锐捕捉身体不适。'
        },
        {
          device: '仅 iPhone（无穿戴设备）',
          signals: 'iPhone 睡眠定时 / 2 秒轻确认 · 14 日睡眠债 · 昼夜节律 · 咖啡因半衰期',
          note: '零硬件门槛完整可用，不强迫戴表也不打断日常节奏。'
        }
      ],
      disclaimer: '全部计算 100% 在本机 Swift 引擎离线完成，无账号、无云端。用于个人节律与作息管理，非医疗诊断器械。'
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
