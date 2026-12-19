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
    pricing: string;
    github: string;
    langSwitch: string;
    langHref: string;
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
    desc: string;
    activeNow: string;
    bedtimeAt: string;
    safe: string;
    over: string;
    clearBy: string;
    alreadyClear: string;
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
    desc: string;
    debtLabel: string;
    needLabel: string;
    melatoninLabel: string;
    recoveryEarly: string;
    recoveryRested: string;
    dragHint: string;
    weekdays: string[];
    peakEnergyLabel: string;
    dipWindowLabel: string;
    watchlessNote: string;
  };
  pigment: {
    eyebrow: string;
    title: string;
    desc: string;
    timeLabel: string;
    caffeineLabel: string;
    debtLabel: string;
    uniforms: { name: string; signal: string; effect: string }[];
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
    compareNote: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    captions: [string, string, string, string];
    imgPrefix: 'en' | 'zh';
  };
  footer: {
    tagline: string;
    github: string;
    spec: string;
  };
}

export const copyByLocale: Record<Locale, SiteCopy> = {
  en: {
    lang: 'en',
    title: 'Noontide — Sleep Debt, Circadian Energy & Caffeine Half-Life for iOS',
    description:
      'See your 24-hour energy tide, 14-day sleep debt, and real-time caffeine pharmacokinetics—painted live on a Rothko oil-on-linen Metal canvas.',
    nav: {
      brand: 'NOONTIDE',
      caffeineLab: 'Caffeine Lab',
      sleepLab: 'Sleep Debt',
      canvas: 'Living Canvas',
      pricing: 'Pricing',
      github: 'GitHub',
      langSwitch: '简体中文',
      langHref: '/zh'
    },
    hero: {
      eyebrow: 'iOS 17+ · APPLE HEALTH · ON-DEVICE METAL',
      headlineLine1: 'See your energy tide.',
      headlineLine2: 'Sleep clear tonight.',
      subhead:
        'Noontide connects your 14-day Apple Health sleep debt, 24-hour circadian curve, and real-time caffeine half-life—without accounts, subscription traps, or noisy dashboards.',
      primaryCta: 'Try the Live Calculators',
      secondaryCta: 'View on GitHub',
      scrubHint: 'Drag across the 24h curve to inspect any hour',
      phases: {
        rise: 'Morning Rise',
        morningPeak: 'Morning Peak',
        dip: 'Afternoon Dip',
        eveningPeak: 'Evening Peak',
        windDown: 'Evening Wind-Down',
        melatonin: 'Melatonin Window'
      },
      metrics: {
        energy: 'Predicted Energy',
        caffeine: 'Active Caffeine',
        sleepDebt: '14-Day Sleep Debt',
        melatonin: 'Melatonin Window'
      }
    },
    caffeine: {
      eyebrow: '01 · REAL-TIME PHARMACOKINETICS',
      title: 'Know tonight’s residual before you drink.',
      desc: 'Static "no coffee after 2 PM" rules ignore dose, stacking, and personal metabolism. Noontide runs a two-phase oral absorption-elimination model (Bateman curve) so you see the exact milligram curve crossing your 50 mg sleep-safe line.',
      activeNow: 'Active at 14:30',
      bedtimeAt: 'at',
      safe: 'Within sleep-safe zone',
      over: 'Above sleep threshold',
      clearBy: 'Clears below 50 mg at',
      alreadyClear: 'Clear for sleep all evening',
      halfLife: 'Personal half-life',
      bedtime: 'Target bedtime',
      threshold: '50 mg sleep safe',
      quickAdd: 'Add a cup to test live impact',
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
      eyebrow: '02 · SLEEP DEBT & CIRCADIAN ENGINE',
      title: 'Sleep debt shapes every peak and dip.',
      desc: 'One late night lingers across the week. Noontide computes exponentially weighted 14-day sleep debt from Apple Watch sleep stages—or a 2-second morning confirmation if you sleep without a watch—and feeds it directly into Borbély’s two-process energy curve.',
      debtLabel: 'Rolling Sleep Debt',
      needLabel: 'Nightly sleep need',
      melatoninLabel: 'Tonight’s Melatonin Window',
      recoveryEarly: 'Turn in {m}m earlier tonight to clear half your debt.',
      recoveryRested: 'Your sleep reserve is full. Keep your steady bedtime.',
      dragHint: 'Click or drag any chalk bar to simulate your week',
      weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      peakEnergyLabel: 'Morning Peak',
      dipWindowLabel: 'Afternoon Dip',
      watchlessNote: 'Works with Apple Watch, Oura, iPhone Bedtime, or manual 2-second check-in.'
    },
    pigment: {
      eyebrow: '03 · LIVING OIL-ON-LINEN SHADER',
      title: 'A canvas that reacts to your body.',
      desc: 'Noontide renders woven raw linen and dry-brush mineral pigment live in Metal. Slide the three physiological inputs below to watch the painting respond in real time—no numbers required to feel where your day stands.',
      timeLabel: 'Time of day',
      caffeineLabel: 'Bloodstream caffeine',
      debtLabel: '14-day sleep debt',
      uniforms: [
        {
          name: 'u_timeOfDay',
          signal: 'Solar & circadian phase',
          effect: 'Moves from warm parchment daylight into Rothko Chapel obsidian nocturne at bedtime.'
        },
        {
          name: 'u_caffeineLoad',
          signal: 'Active caffeine (mg)',
          effect: 'Blooms warm Venetian terracotta when caffeinated; fades to calm blue as caffeine clears.'
        },
        {
          name: 'u_sleepDebt',
          signal: 'Rolling 14-day debt',
          effect: 'Raises the deep Prussian ultramarine horizon when sleep debt builds up.'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · PRIVACY & FAIR PRICING',
      title: 'Zero accounts. One-third the price.',
      privacyItems: [
        {
          title: 'On-Device Only',
          body: 'Apple Health sleep and caffeine data never leaves your iPhone. No login, no cloud database.'
        },
        {
          title: 'Zero Tracking',
          body: 'No analytics SDKs, no ad networks, no health-profile monetization.'
        },
        {
          title: 'Free Core Forever',
          body: 'Track daily status and caffeine intake free. Upgrade only if you want full forecasting & widgets.'
        }
      ],
      annualTitle: 'Annual',
      annualPrice: '$24.99 / yr',
      annualNote: '7-day free trial · Cancel anytime',
      lifetimeTitle: 'Lifetime',
      lifetimePrice: '$59.99',
      lifetimeNote: 'Pay once, own forever — less than 1 year of RISE',
      compareNote: 'Built as a calm, private alternative to $69.99/yr sleep trackers.'
    },
    gallery: {
      eyebrow: 'INSIDE THE iOS APP',
      title: 'Quiet on your screen, day and night.',
      captions: ['Daylight Tide', 'Caffeine Half-Life', '14-Day Sleep Debt', '22:30 Nocturne'],
      imgPrefix: 'en'
    },
    footer: {
      tagline: 'Noontide — Native iOS Circadian Energy & Caffeine Half-Life Tracker.',
      github: 'GitHub Repository',
      spec: 'Product & Technical Spec'
    }
  },
  zh: {
    lang: 'zh-Hans',
    title: 'Noontide 昼汐 — iOS 精力节律、睡眠债与咖啡因半衰期计算器',
    description:
      '结合 Apple 健康 14 天睡眠债、24 小时昼夜精力曲线与真实咖啡因动态半衰期，以实时 Metal 罗斯科亚麻油画呈现你的每一天。',
    nav: {
      brand: 'NOONTIDE',
      caffeineLab: '咖啡因计算',
      sleepLab: '睡眠管理',
      canvas: '动态油画',
      pricing: '定价与隐私',
      github: 'GitHub',
      langSwitch: 'English',
      langHref: '/'
    },
    hero: {
      eyebrow: 'iOS 17+ · APPLE 健康 · 本机 METAL 实时渲染',
      headlineLine1: '看清全天精力，',
      headlineLine2: '睡好每一晚。',
      subhead:
        '把近 14 天睡眠债、24 小时昼夜精力曲线和实时咖啡因半衰期联成一体。免登录、无云端、无繁杂卡片，喝前一眼看清会不会影响今晚入睡。',
      primaryCta: '在线体验实时计算',
      secondaryCta: '查看 GitHub 源码',
      scrubHint: '在 24 小时曲线上左右滑动，查看任意时刻精力与咖啡因状态',
      phases: {
        rise: '刚清醒',
        morningPeak: '上午高峰',
        dip: '午后低谷',
        eveningPeak: '傍晚回升',
        windDown: '睡前放松',
        melatonin: '褪黑素窗口'
      },
      metrics: {
        energy: '当前精力预估',
        caffeine: '体内剩余咖啡因',
        sleepDebt: '近 14 天睡眠债',
        melatonin: '今晚最佳入睡窗'
      }
    },
    caffeine: {
      eyebrow: '01 · 实时咖啡因药代动力学',
      title: '喝之前，算清今晚睡前剩多少。',
      desc: '“下午两点后别喝咖啡”只是一刀切。Noontide 采用双相口服吸收—消除模型（Bateman 曲线），结合每杯剂量、叠加效应与你的个人半衰期，实时算出体内浓度何时降到 50 mg 入睡安全线以下。',
      activeNow: '14:30 体内剩余',
      bedtimeAt: '预计剩',
      safe: '不影响今晚入睡',
      over: '超过睡前安全线',
      clearBy: '降至 50 mg 安全线时间',
      alreadyClear: '今晚全时段处于安全区',
      halfLife: '个人半衰期',
      bedtime: '目标入睡时间',
      threshold: '50 mg 安全线',
      quickAdd: '点一杯试试实时叠加效果',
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
      eyebrow: '02 · 14 天睡眠债与昼夜节律',
      title: '昨晚少睡的一小时，决定今天几点犯困。',
      desc: '缺觉不会因为睡一晚懒觉就立刻清零。Noontide 自动读取 Apple Watch 睡眠阶段（没戴手表也能用 2 秒滑块确认昨晚时长），按 14 天指数衰减计算真实睡眠债，并实时修正全天波峰、午后低谷与今晚褪黑素窗口。',
      debtLabel: '当前滚动睡眠债',
      needLabel: '每晚睡眠目标',
      melatoninLabel: '今晚最佳入睡窗口',
      recoveryEarly: '今晚早睡 {m} 分钟，能补回一半睡眠债。',
      recoveryRested: '最近睡得很足，保持现在的作息节奏就行。',
      dragHint: '点击或上下拖动任意一天的粉彩睡眠柱，实时看精力与入睡窗口变化',
      weekdays: ['一', '二', '三', '四', '五', '六', '日'],
      peakEnergyLabel: '上午高峰',
      dipWindowLabel: '午后低谷',
      watchlessNote: '同时支持 Apple Watch、Oura、iPhone 睡眠定时及无手表 2 秒手动确认。'
    },
    pigment: {
      eyebrow: '03 · 三变量实时亚麻油画',
      title: '不用看数字，一眼看懂状态。',
      desc: 'Noontide 的背景不是静态壁纸，而是 Metal 实时绘制的不规则亚麻布纹与干刷矿物油彩。拖动下面三个滑块，直接感受时间、咖啡因与睡眠债如何驱动整幅画布呼吸变化。',
      timeLabel: '当前时间',
      caffeineLabel: '体内咖啡因浓度',
      debtLabel: '近 14 天睡眠债',
      uniforms: [
        {
          name: 'u_timeOfDay',
          signal: '昼夜时刻与褪黑素窗',
          effect: '白天为暖羊皮油画，入夜平滑沉入深炭暗夜模式，避开低对比度脏中灰。'
        },
        {
          name: 'u_caffeineLoad',
          signal: '体内实时咖啡因浓度',
          effect: '中段威尼斯赭红色带随咖啡因浓淡舒展或退散，代谢干净后回归安静的蓝。'
        },
        {
          name: 'u_sleepDebt',
          signal: '近 14 天滚动睡眠债',
          effect: '睡眠债升高时，底部普鲁士蓝底域随之漫涨，直观提醒早点休息。'
        }
      ]
    },
    pricing: {
      eyebrow: '04 · 隐私与定价',
      title: '零账号，只有同类 1/3 价格。',
      privacyItems: [
        {
          title: '100% 本机运行',
          body: 'Apple 健康睡眠与咖啡因记录永不离开手机，无需注册登录，无云端服务器。'
        },
        {
          title: '零第三方追踪',
          body: '不集成任何统计埋点与广告 SDK，不上传、不分析你的个人健康画像。'
        },
        {
          title: '基础功能免费用',
          body: '当日精力状态与咖啡因基础记录永久免费，完整预测与小组件支持 7 天免费试用。'
        }
      ],
      annualTitle: '按年订阅',
      annualPrice: '¥88 / 年',
      annualNote: '含 7 天免费试用 · 随时取消',
      lifetimeTitle: '终身买断',
      lifetimePrice: '¥198',
      lifetimeNote: '一次付费，永久使用（美区 $59.99，低于同类一年订阅价）',
      compareNote: '面向讨厌高价强绑卡订阅（$69.99/年）用户的安静、原生平替。'
    },
    gallery: {
      eyebrow: 'iOS 实机界面',
      title: '白天与深夜，都安静耐看。',
      captions: ['白天精力曲线', '咖啡因半衰期', '14 天睡眠债', '22:30 暗夜模式'],
      imgPrefix: 'zh'
    },
    footer: {
      tagline: 'Noontide 昼汐 — 原生 iOS 精力节律与咖啡因半衰期追踪器。',
      github: 'GitHub 仓库',
      spec: '产品与技术方案'
    }
  }
};
