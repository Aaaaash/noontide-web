import type { Locale } from './i18n';

export interface PaperRef {
  authors: string;
  year: string;
  title: string;
  journal: string;
  idLabel: string;
  url: string;
}

export interface ParamRow {
  symbol: string;
  value: string;
  meaning: string;
}

export interface SignalRow {
  signal: string;
  weight: string;
  minSd: string;
  direction: string;
  devices: string;
}

export interface ModelsPageCopy {
  lang: string;
  pageTitle: string;
  pageDescription: string;
  brand: string;
  backHome: string;
  langSwitch: string;
  toc: { id: string; num: string; label: string }[];
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    meta: string[];
  };
  twoProcess: {
    num: string;
    title: string;
    summary: string;
    controls: {
      debtLabel: string;
      shiftLabel: string;
      caffeineToggle: string;
      napToggle: string;
    };
    legend: {
      energy: string;
      baseline: string;
      processS: string;
      processC: string;
    };
    readouts: {
      morningPeak: string;
      afternoonDip: string;
      bedtimeWindow: string;
      phaseAnchor: string;
    };
    equationsTitle: string;
    equations: { label: string; expr: string; note: string }[];
    params: ParamRow[];
    refs: PaperRef[];
  };
  bateman: {
    num: string;
    title: string;
    summary: string;
    controls: {
      halfLifeLabel: string;
      doseLabel: string;
      compareLabel: string;
    };
    readouts: {
      peakTime: string;
      peakMg: string;
      atSixHours: string;
      atTenHours: string;
    };
    legend: {
      personal: string;
      fast: string;
      slow: string;
      reference: string;
    };
    equationsTitle: string;
    equations: { label: string; expr: string; note: string }[];
    params: ParamRow[];
    refs: PaperRef[];
  };
  sleepDebt: {
    num: string;
    title: string;
    summary: string;
    scenarios: { id: 'weekday' | 'catchup' | 'nap'; label: string; desc: string }[];
    readouts: {
      debtLabel: string;
      earlyLabel: string;
      weightToday: string;
      weightDay14: string;
    };
    legend: {
      sleep: string;
      goal: string;
      debt: string;
    };
    equationsTitle: string;
    equations: { label: string; expr: string; note: string }[];
    params: ParamRow[];
    refs: PaperRef[];
  };
  baseline: {
    num: string;
    title: string;
    summary: string;
    scenarios: { id: 'normal' | 'deviation' | 'exertion'; label: string; desc: string }[];
    readouts: {
      zScore: string;
      modifier: string;
      exertion: string;
      activeCount: string;
    };
    legend: {
      history: string;
      median: string;
      band: string;
      today: string;
    };
    equationsTitle: string;
    equations: { label: string; expr: string; note: string }[];
    signalTableHeaders: [string, string, string, string, string];
    signals: SignalRow[];
    degradationNote: string;
    refs: PaperRef[];
  };
  scope: {
    num: string;
    title: string;
    items: { heading: string; body: string }[];
  };
  refsHeading: string;
  paramsHeading: string;
  footerLeft: string;
}

export const modelsCopyByLocale: Record<Locale, ModelsPageCopy> = {
  en: {
    lang: 'en',
    pageTitle: 'Computational Models — Noontide',
    pageDescription: 'Interactive breakdown of Noontide’s Two-Process circadian model, Bateman caffeine pharmacokinetics, 14-day sleep debt decay, and 28-day robust physiological baseline.',
    brand: 'NOONTIDE',
    backHome: '← Home',
    langSwitch: '简体中文',
    toc: [
      { id: 'two-process', num: '01', label: 'Two-Process' },
      { id: 'caffeine-pk', num: '02', label: 'Caffeine PK' },
      { id: 'sleep-debt', num: '03', label: 'Sleep Debt' },
      { id: 'physiological-baseline', num: '04', label: 'Baseline' }
    ],
    hero: {
      eyebrow: 'NOONTIDE · METHODOLOGY',
      title: 'Computational Models & References',
      intro: 'Every curve and estimate in Noontide is computed locally on iPhone from deterministic equations grounded in published sleep, chronobiology, and pharmacokinetic research.',
      meta: ['NoontideCore (Swift 6)', '100% On-Device', '8 Peer-Reviewed Citations']
    },
    twoProcess: {
      num: '01',
      title: 'Two-Process Model of Sleep Regulation',
      summary: 'Daily alertness is modeled as the interaction between homeostatic sleep pressure (Process S), which rises monotonically during wakefulness, and an endogenous circadian oscillator (Process C) with multi-day phase inertia. Unlike a monotonically draining battery meter, alertness rises after morning sleep inertia clears, dips mid-afternoon, and holds a brief evening wake-maintenance lift—while sleep debt and physiological recovery set the day’s ceiling and drain slope. Caffeine masking and daytime nap recovery are layered transparently without erasing underlying sleep debt.',
      controls: {
        debtLabel: 'Rolling sleep debt',
        shiftLabel: 'Early wake shift vs 7-day habit',
        caffeineToggle: 'Show 95 mg latte at 09:00',
        napToggle: 'Show 20 min nap at 13:30'
      },
      legend: {
        energy: 'Perceived energy',
        baseline: 'Physiological baseline',
        processS: 'Process S (sleep pressure)',
        processC: 'Process C (circadian drive)'
      },
      readouts: {
        morningPeak: 'Morning Peak',
        afternoonDip: 'Afternoon Dip',
        bedtimeWindow: 'Suggested Bedtime',
        phaseAnchor: 'Process C Anchor'
      },
      equationsTitle: 'Core Equations',
      equations: [
        {
          label: 'Process S (Homeostatic Pressure)',
          expr: 'S(τ_S) = s_0 + (1 − s_0)(1 − e^{−(τ_S + 0.5)/18.5}) · σ(1.4 τ_S)',
          note: 'Anchored to today’s actual wake time τ_S. Initial pressure s_0 = 0.08 + 0.22·(debt/8) + strainPenalty.'
        },
        {
          label: 'Process C (Circadian Drive & Phase Inertia)',
          expr: 'τ_C anchored at 0.75 · median(wake_{7d}) + 0.25 · wake_{today}',
          note: 'Models the endogenous SCN pacemaker using a 24 h primary wave, post-lunch dip dipole (~7.8 h), evening wake-maintenance lift (~11.4 h), and nocturnal decline (~15.8 h).'
        },
        {
          label: 'Soft-Clamped Energy & Caffeine Masking',
          expr: 'E_base = 0.52 + 0.41 · tanh((raw − 0.52) / 0.44),   ΔE_caff = 0.16 · [C]/([C] + 85) · P(τ_S, debt)',
          note: 'Smooth tanh compression keeps estimates within [0.11, 0.95] without flat clipping. Caffeine follows saturating Michaelis-Menten kinetics.'
        }
      ],
      params: [
        { symbol: 'τ_S / τ_C', value: 'hours since wake', meaning: 'Separated homeostatic wake time vs 7-day habitual circadian anchor' },
        { symbol: '75% / 25%', value: 'phase inertia', meaning: 'Prevents a single early flight or weekend sleep-in from instantly shifting your clock' },
        { symbol: 'K_m', value: '85 mg', meaning: 'Half-saturation constant for adenosine receptor masking by active caffeine' },
        { symbol: 'ΔE_nap', value: '≤ +0.10', meaning: 'Post-nap alertness lift peaking ~30 min after waking, decaying over ~4 h' }
      ],
      refs: [
        {
          authors: 'Borbély, A. A.',
          year: '1982',
          title: 'A two process model of sleep regulation',
          journal: 'Human Neurobiology, 1(3), 195–204',
          idLabel: 'PMID 7185792',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          authors: 'Borbély, A. A., Daan, S., Wirz-Justice, A., & Deboer, T.',
          year: '2016',
          title: 'The two-process model of sleep regulation: a reappraisal',
          journal: 'Journal of Sleep Research, 25(2), 131–143',
          idLabel: 'PMID 26762182',
          url: 'https://pubmed.ncbi.nlm.nih.gov/26762182/'
        }
      ]
    },
    bateman: {
      num: '02',
      title: 'One-Compartment Caffeine Pharmacokinetics',
      summary: 'Instead of treating a cup of coffee as an instant spike, Noontide models oral absorption and first-order hepatic elimination via the unnormalized Bateman equation, then linearly superposes every intake over the past 36 hours.',
      controls: {
        halfLifeLabel: 'Personal half-life (t½)',
        doseLabel: 'Single intake dose',
        compareLabel: 'Overlay fast (4.0 h) & slow (7.0 h) reference curves'
      },
      readouts: {
        peakTime: 'Time to peak (t_peak)',
        peakMg: 'Peak active load',
        atSixHours: 'Remaining at +6 h',
        atTenHours: 'Remaining at +10 h'
      },
      legend: {
        personal: 'Selected t½',
        fast: 'Fast (4.0 h)',
        slow: 'Slow (7.0 h)',
        reference: '50 mg reference'
      },
      equationsTitle: 'Core Equations',
      equations: [
        {
          label: 'Unnormalized Bateman Equation (F = 1.0)',
          expr: 'C_i(Δt) = D_i · (k_a / (k_a − k_e)) · (e^{−k_e Δt} − e^{−k_a Δt})',
          note: 'Exact one-compartment oral model. Simultaneous elimination during the ~45–60 min absorption phase means a 100 mg dose realistically peaks near ~87–90 mg rather than 100 mg.'
        },
        {
          label: 'Closed-Form Time to Peak',
          expr: 't_peak = ln(k_a / k_e) / (k_a − k_e),   k_e = ln(2) / t½',
          note: 'With k_a = 3.8 h⁻¹, peak concentration shifts naturally from ~49 min (t½ = 4.0 h) to ~61 min (t½ = 7.0 h).'
        },
        {
          label: 'Multi-Cup Superposition & 95 mg Cutoff Solver',
          expr: 'C_total(t) = Σ C_i(t − t_i)  for 0 < t − t_i < 36 h',
          note: 'Estimated cutoff time is solved by 18-iteration binary search for the latest hour an additional 95 mg drink stays below your bedtime reference level.'
        }
      ],
      params: [
        { symbol: 'k_a', value: '3.8 h⁻¹', meaning: 'First-order oral gastrointestinal absorption rate constant' },
        { symbol: 't½', value: '3.5 – 8.0 h', meaning: 'User-configurable elimination half-life (default 5.4 h)' },
        { symbol: 'F', value: '1.0', meaning: 'Complete oral bioavailability (~100% in humans, negligible first-pass loss)' },
        { symbol: 'Reference', value: '30 / 50 / 75 mg', meaning: 'Configurable bedtime residual reference level (default 50 mg)' }
      ],
      refs: [
        {
          authors: 'Drake, C., Roehrs, T., Shambroom, J., & Roth, T.',
          year: '2013',
          title: 'Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed',
          journal: 'Journal of Clinical Sleep Medicine, 9(11), 1195–1200',
          idLabel: 'PMID 24235903',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          authors: 'Blanchard, J., & Sawers, S. J.',
          year: '1983',
          title: 'The absolute bioavailability of caffeine in man',
          journal: 'European Journal of Clinical Pharmacology, 24(1), 93–98',
          idLabel: 'PMID 6832208',
          url: 'https://pubmed.ncbi.nlm.nih.gov/6832208/'
        }
      ]
    },
    sleepDebt: {
      num: '03',
      title: 'Cumulative Sleep Debt Decay & Nap Credit',
      summary: 'Chronic partial sleep restriction accumulates dose-dependent deficits that a single weekend sleep-in cannot erase. Noontide runs a chronological 14-day forward recursion clamped non-negative each day, preventing past oversleep from being banked against future sleep loss.',
      scenarios: [
        {
          id: 'weekday',
          label: '1 h short on weekdays',
          desc: 'Sleeping 6.8 h vs a 7.8 h goal across workdays builds debt steadily even with normal weekends.'
        },
        {
          id: 'catchup',
          label: 'One +2 h catch-up night',
          desc: 'Oversleep carries a 0.75 recovery factor—one long Sunday night eases recent debt but does not clear two weeks.'
        },
        {
          id: 'nap',
          label: 'With 25 min afternoon naps',
          desc: 'Daytime naps (10–90 min) offset debt at 65% efficiency, capped at 45 min of debt credit per day.'
        }
      ],
      readouts: {
        debtLabel: 'Day 14 Rolling Debt',
        earlyLabel: 'Suggested Earlier Bedtime',
        weightToday: 'Last Night Weight',
        weightDay14: 'Day −13 Weight'
      },
      legend: {
        sleep: 'Nightly sleep',
        goal: 'Sleep goal (7.8 h)',
        debt: 'Running debt'
      },
      equationsTitle: 'Core Equations',
      equations: [
        {
          label: '14-Day Chronological Forward Recursion',
          expr: 'D_t = clamp(0, 12 h,  0.85 · D_{t−1} + Δ_t − N_t)',
          note: 'Daily non-negative clamping ensures prior oversleep cannot carry negative credit into a future all-nighter.'
        },
        {
          label: 'Asymmetric Sleep Delta & Nap Credit',
          expr: 'Δ_t = (G − H_t) if H_t ≤ G, else 0.75 · (G − H_t);   N_t = min(0.75 h, 0.65 · nap_t)',
          note: 'Short nights add 100% of deficit; recovery nights offset at 75%; daytime naps credit 65% up to 45 min/day.'
        },
        {
          label: 'Source Priority & Free-Sleep Goal Estimation',
          expr: 'HealthKit Sleep Stages (3) > Manual Log (2) > HealthKit In-Bed × 0.92 (1)',
          note: 'Suggested sleep goal blends 60% P75 + 40% median with weekend free-sleep mornings (capped at +1.25 h lift, clamped to 6.5–9.25 h).'
        }
      ],
      params: [
        { symbol: 'λ', value: '0.85 / day', meaning: 'Daily exponential decay factor (~12% residual weight at day −13)' },
        { symbol: '0.75', value: 'oversleep factor', meaning: 'Diminishing marginal recovery from single-night catch-up sleep' },
        { symbol: '0.65', value: 'nap credit (≤ 45 m)', meaning: 'Proportion of daytime nap duration credited toward rolling debt' },
        { symbol: '15–60 min', value: 'bedtime shift', meaning: 'Practical nightly bedtime shift recommendation when debt ≥ 30 min' }
      ],
      refs: [
        {
          authors: 'Van Dongen, H. P. A., Maislin, G., Mullington, J. M., & Dinges, D. F.',
          year: '2003',
          title: 'The cumulative cost of additional wakefulness: dose-response effects on neurobehavioral functions and sleep physiology',
          journal: 'Sleep, 26(2), 117–126',
          idLabel: 'PMID 12683469',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          authors: 'Brooks, A., & Lack, L.',
          year: '2006',
          title: 'A brief afternoon nap following nocturnal sleep restriction: which nap duration is most recuperative?',
          journal: 'Sleep, 29(6), 831–840',
          idLabel: 'PMID 16796222',
          url: 'https://pubmed.ncbi.nlm.nih.gov/16796222/'
        }
      ]
    },
    baseline: {
      num: '04',
      title: 'Individualized Physiological Baseline & Adaptive Fusion',
      summary: 'Eight hours of sleep does not guarantee high readiness when autonomic recovery is depressed. Noontide compares each available Apple Health metric against your own 28-day robust Median/MAD baseline and renormalizes weights gracefully across Apple Watch, Garmin, Oura, or iPhone alone.',
      scenarios: [
        {
          id: 'normal',
          label: 'Within baseline',
          desc: 'Today’s readings sit inside your 28-day robust dispersion band; energy follows pure sleep-debt and circadian math.'
        },
        {
          id: 'deviation',
          label: 'Multi-signal dip',
          desc: 'Depressed ln(HRV) paired with elevated resting HR or respiratory rate activates the single-signal guardrail and lowers today’s energy ceiling.'
        },
        {
          id: 'exertion',
          label: 'High activity load (1.7×)',
          desc: 'Active energy well above your 14-day average adds progressive daytime drain rather than penalizing morning wakefulness.'
        }
      ],
      readouts: {
        zScore: 'Effective Z-Score',
        modifier: 'Readiness Modifier',
        exertion: 'Exertion Drain',
        activeCount: 'Fused Signals'
      },
      legend: {
        history: '28-day ln(HRV)',
        median: 'Personal median',
        band: '±1.4826 × MAD',
        today: 'Today'
      },
      equationsTitle: 'Core Equations',
      equations: [
        {
          label: 'Log-Transformed Robust Z-Score (Median / MAD)',
          expr: 'z_k = (x_k − median(X_{28d})) / max(σ_min, 1.4826 · MAD(X_{28d}))',
          note: 'HRV uses ln(SDNN) to normalize right-skewed distributions; Median/MAD prevents multi-day outlier spells from corrupting your baseline.'
        },
        {
          label: 'Adaptive Renormalization & Single-Signal Guardrail',
          expr: 'z_eff = min(Σ w_k z_k / Σ w_k,  0.85 · min(z_k))  when min(z_k) ≤ −1.6',
          note: 'Missing sensors are dropped and remaining weights renormalized. A severe spike in one signal cannot be diluted away by normal metrics.'
        },
        {
          label: 'Readiness Modifier & Progressive Activity Drain',
          expr: 'mod ∈ [−0.28, +0.07];   drain(τ_S) = min(0.13, 0.11·(ratio − 1.15)) · clamp(0, 1, (τ_S − 2)/11)',
          note: 'Wrist temperature acts strictly as a negative-only guardrail (> +0.25 °C above ≥3-night baseline) so normal nights never dilute recovery.'
        }
      ],
      signalTableHeaders: ['Signal', 'Weight', 'Min σ', 'Direction', 'Typical Sources'],
      signals: [
        { signal: 'ln(HRV SDNN)', weight: '0.40', minSd: '0.12', direction: 'Higher = better', devices: 'Apple Watch, Oura' },
        { signal: 'Resting Heart Rate', weight: '0.30', minSd: '2.5 bpm', direction: 'Lower = better', devices: 'Apple Watch, Garmin, Oura' },
        { signal: 'Overnight Respiratory Rate', weight: '0.25', minSd: '0.7 br/min', direction: 'Lower = better', devices: 'Apple Watch, Garmin, Oura' },
        { signal: 'Sleeping Wrist Temp', weight: '0.25*', minSd: '0.30 °C', direction: 'Negative-only (> +0.25 °C)', devices: 'Apple Watch S8+ / Ultra' },
        { signal: '14-Day Active Energy', weight: 'Drain', minSd: '1.15× ratio', direction: 'Higher = faster drain', devices: 'Apple Watch, Garmin, iPhone' }
      ],
      degradationNote: 'Day-one baseline & graceful degradation: upon Apple Health authorization, Noontide immediately reads up to 29 days of existing historical samples already stored on your iPhone (activating once ≥ 3 days exist—no 28-day cold start). When a device does not sync HRV to Apple Health (such as Garmin), remaining signals (resting HR, respiratory rate, active energy) automatically renormalize to 100% weight. With zero wearable metrics, the modifier stays strictly 0.0.',
      refs: [
        {
          authors: 'Plews, D. J., Laursen, P. B., Stanley, J., Kilding, A. E., & Buchheit, M.',
          year: '2013',
          title: 'Training adaptation and heart rate variability in elite endurance athletes: opening the door to effective monitoring',
          journal: 'Sports Medicine, 43(9), 773–781',
          idLabel: 'PMID 23852425',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        },
        {
          authors: 'Leys, C., Ley, C., Klein, O., Bernard, P., & Licata, L.',
          year: '2013',
          title: 'Detecting outliers: Do not use standard deviation around the mean, use absolute deviation around the median',
          journal: 'Journal of Experimental Social Psychology, 49(4), 764–766',
          idLabel: 'DOI 10.1016/j.jesp.2013.03.013',
          url: 'https://doi.org/10.1016/j.jesp.2013.03.013'
        }
      ]
    },
    scope: {
      num: '05',
      title: 'Model Boundaries & Non-Medical Scope',
      items: [
        {
          heading: 'Estimation, not laboratory assay',
          body: 'Suggested bedtime windows are inferred from wake anchors and rolling sleep debt—Noontide does not measure blood or salivary melatonin. Similarly, caffeine curves assume standard oral absorption and a user-set half-life; genetic CYP1A2 differences, pregnancy, or medications can shift true clearance.'
        },
        {
          heading: 'Not a medical device',
          body: 'Biometric baseline deviations reflect statistical differences from your recent Apple Health history. They are intended strictly for daily energy awareness and scheduling, and must not be used to diagnose, treat, or screen for medical conditions.'
        },
        {
          heading: 'On-device computation',
          body: 'All four engines run locally inside the Swift package NoontideCore with zero server uploads, zero external telemetry, and deterministic unit-test coverage.'
        }
      ]
    },
    refsHeading: 'Primary Literature',
    paramsHeading: 'Parameters in NoontideCore',
    footerLeft: '© 2026 Noontide'
  },
  zh: {
    lang: 'zh-Hans',
    pageTitle: '计算模型与文献依据 — 昼汐 Noontide',
    pageDescription: '昼汐（Noontide）核心算法说明：双过程睡眠调节模型、咖啡因一室 Bateman 药代动力学、14 天累积性睡眠债衰减与 28 天稳健个体生理基线。',
    brand: '昼汐',
    backHome: '← 返回首页',
    langSwitch: 'English',
    toc: [
      { id: 'two-process', num: '01', label: '双过程模型' },
      { id: 'caffeine-pk', num: '02', label: '咖啡因动力学' },
      { id: 'sleep-debt', num: '03', label: '睡眠债衰减' },
      { id: 'physiological-baseline', num: '04', label: '个体生理基线' }
    ],
    hero: {
      eyebrow: 'NOONTIDE · 计算模型',
      title: '计算模型与文献依据',
      intro: '昼汐中的每一条曲线与读数，均基于公开的睡眠科学、昼夜节律与药代动力学模型在 iPhone 本机实时计算。下方列出所有核心方程、参数口径与原始文献。',
      meta: ['NoontideCore (Swift 6)', '100% 本机计算', '8 篇同行评审文献']
    },
    twoProcess: {
      num: '01',
      title: '双过程睡眠调节模型',
      summary: '日间警觉度由两个独立过程叠加决定：随清醒时长单调上升的睡眠稳态压力（Process S），以及带有多日作息惯性的内源性昼夜节律振荡器（Process C）。不同于从起床单调递减的电量条，警觉度会在清晨睡眠惯性消退后逐步爬升、午后回落并在傍晚短暂托起；睡眠债与生理恢复度则共同决定当天的整体水位上限与后半天衰减斜率。咖啡因的腺苷受体遮蔽效应与午睡恢复被单独叠加，不会虚假抹平底层睡眠债。',
      controls: {
        debtLabel: '当前滚动睡眠债',
        shiftLabel: '今日较近 7 日习惯早起偏移',
        caffeineToggle: '叠加 09:00 燕麦拿铁（95 mg）',
        napToggle: '叠加 13:30 午睡（20 分钟）'
      },
      legend: {
        energy: '综合精力估值',
        baseline: '生理基线曲线',
        processS: 'Process S（睡眠压力）',
        processC: 'Process C（昼夜节律）'
      },
      readouts: {
        morningPeak: '上午高峰',
        afternoonDip: '午后低谷',
        bedtimeWindow: '建议就寝时段',
        phaseAnchor: 'Process C 锚点'
      },
      equationsTitle: '核心方程',
      equations: [
        {
          label: 'Process S（睡眠稳态压力）',
          expr: 'S(τ_S) = s_0 + (1 − s_0)(1 − e^{−(τ_S + 0.5)/18.5}) · σ(1.4 τ_S)',
          note: '锚定今日实际起床时刻 τ_S；初始压力 s_0 = 0.08 + 0.22·(debt/8) + strainPenalty。'
        },
        {
          label: 'Process C（昼夜节律与 7 日相位惯性）',
          expr: 'τ_C 锚定于 0.75 · median(近 7 日起床) + 0.25 · 今日起床',
          note: '由 24 小时主波、午后低谷偶极波（约醒后 7.8 h）、傍晚警觉回升（约 11.4 h）与夜间下行波（约 15.8 h）合成。'
        },
        {
          label: '平滑压缩与咖啡因遮蔽效应',
          expr: 'E_base = 0.52 + 0.41 · tanh((raw − 0.52) / 0.44),   ΔE_caff = 0.16 · [C]/([C] + 85) · P(τ_S, debt)',
          note: '采用 tanh 软限幅避免低谷出现硬平台；咖啡因采用米氏饱和动力学，清醒压力越大遮蔽体感越明显。'
        }
      ],
      params: [
        { symbol: 'τ_S / τ_C', value: '醒后小时数', meaning: '将稳态清醒时长与 7 日习惯生物钟相位解耦' },
        { symbol: '75% / 25%', value: '相位惯性权重', meaning: '避免单次早班机或周末晚起瞬间拉偏整个生物钟' },
        { symbol: 'K_m', value: '85 mg', meaning: '体内活性咖啡因遮蔽腺苷受体的半饱和常数' },
        { symbol: 'ΔE_nap', value: '≤ +0.10', meaning: '午睡后约 30 分钟达峰、持续约 4 小时的警觉度回升' }
      ],
      refs: [
        {
          authors: 'Borbély, A. A.',
          year: '1982',
          title: 'A two process model of sleep regulation',
          journal: 'Human Neurobiology, 1(3), 195–204',
          idLabel: 'PMID 7185792',
          url: 'https://pubmed.ncbi.nlm.nih.gov/7185792/'
        },
        {
          authors: 'Borbély, A. A., Daan, S., Wirz-Justice, A., & Deboer, T.',
          year: '2016',
          title: 'The two-process model of sleep regulation: a reappraisal',
          journal: 'Journal of Sleep Research, 25(2), 131–143',
          idLabel: 'PMID 26762182',
          url: 'https://pubmed.ncbi.nlm.nih.gov/26762182/'
        }
      ]
    },
    bateman: {
      num: '02',
      title: '咖啡因一室药代动力学模型',
      summary: '咖啡因并非饮下即瞬间达峰。昼汐采用未人为归一化的 Bateman 一室口服方程同时刻画胃肠道吸收与肝脏一级消除，并将过去 36 小时内的每一杯摄入线性叠加，推算任意时刻与睡前的体内残余量。',
      controls: {
        halfLifeLabel: '个人消除半衰期（t½）',
        doseLabel: '单次摄入剂量',
        compareLabel: '叠加对比偏快（4.0 h）与偏慢（7.0 h）代谢曲线'
      },
      readouts: {
        peakTime: '理论达峰时间（t_peak）',
        peakMg: '峰值活性浓度',
        atSixHours: '6 小时后残余',
        atTenHours: '10 小时后残余'
      },
      legend: {
        personal: '当前选定 t½',
        fast: '偏快（4.0 h）',
        slow: '偏慢（7.0 h）',
        reference: '50 mg 参考线'
      },
      equationsTitle: '核心方程',
      equations: [
        {
          label: 'Bateman 一室口服方程（生物利用度 F = 1.0）',
          expr: 'C_i(Δt) = D_i · (k_a / (k_a − k_e)) · (e^{−k_e Δt} − e^{−k_a Δt})',
          note: '由于约 45–60 分钟吸收期内肝脏同步在进行消除，100 mg 口服剂量的真实峰值约为 87–90 mg，不做虚假的 100% 重缩放。'
        },
        {
          label: '解析达峰时间',
          expr: 't_peak = ln(k_a / k_e) / (k_a − k_e),   k_e = ln(2) / t½',
          note: '取吸收速率常数 k_a = 3.8 h⁻¹ 时，达峰时间随个人半衰期在约 49 分钟（4.0 h）至 61 分钟（7.0 h）之间自然移动。'
        },
        {
          label: '多杯线性叠加与 95 mg 截止时间求解',
          expr: 'C_total(t) = Σ C_i(t − t_i)  （0 < t − t_i < 36 h）',
          note: '基于剩余睡前额度，通过 18 次二分搜索求解当日再摄入 95 mg 后仍低于睡前参考值的最晚时刻。'
        }
      ],
      params: [
        { symbol: 'k_a', value: '3.8 h⁻¹', meaning: '口服胃肠道一级吸收速率常数' },
        { symbol: 't½', value: '3.5 – 8.0 h', meaning: '个人可调消除半衰期（默认 5.4 h）' },
        { symbol: 'F', value: '1.0', meaning: '口服绝对生物利用度（人体接近 100%，首过效应极低）' },
        { symbol: '参考值', value: '30 / 50 / 75 mg', meaning: '可调睡前余量参考线（默认 50 mg）' }
      ],
      refs: [
        {
          authors: 'Drake, C., Roehrs, T., Shambroom, J., & Roth, T.',
          year: '2013',
          title: 'Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed',
          journal: 'Journal of Clinical Sleep Medicine, 9(11), 1195–1200',
          idLabel: 'PMID 24235903',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24235903/'
        },
        {
          authors: 'Blanchard, J., & Sawers, S. J.',
          year: '1983',
          title: 'The absolute bioavailability of caffeine in man',
          journal: 'European Journal of Clinical Pharmacology, 24(1), 93–98',
          idLabel: 'PMID 6832208',
          url: 'https://pubmed.ncbi.nlm.nih.gov/6832208/'
        }
      ]
    },
    sleepDebt: {
      num: '03',
      title: '累积性睡眠债衰减与午睡抵扣',
      summary: '慢性部分睡眠剥夺会呈剂量依赖性累积认知损伤，单次周末补觉无法完全清零两周缺口。昼汐按时间顺序对近 14 天执行逐日非负递推，防止过去的多睡被「预存」去抵消未来的熬夜。',
      scenarios: [
        {
          id: 'weekday',
          label: '工作日每晚少睡 1 h',
          desc: '以 7.8 h 为目标、工作日每晚睡 6.8 h，即便周末睡满，14 天净欠债仍会持续累积。'
        },
        {
          id: 'catchup',
          label: '周日单次补觉 +2 h',
          desc: '超目标补觉按 0.75 系数折算恢复，单晚多睡能缓解近期缺口，但不会直接归零。'
        },
        {
          id: 'nap',
          label: '叠加 25 分钟午睡',
          desc: '日间午睡（10–90 分钟）按 65% 抵扣睡眠债，每日抵扣上限 45 分钟。'
        }
      ],
      readouts: {
        debtLabel: '第 14 日净睡眠债',
        earlyLabel: '建议提前就寝',
        weightToday: '昨晚权重',
        weightDay14: '第 −13 日权重'
      },
      legend: {
        sleep: '每晚睡眠时长',
        goal: '每晚目标（7.8 h）',
        debt: '递推睡眠债'
      },
      equationsTitle: '核心方程',
      equations: [
        {
          label: '14 日时间正向递推（逐日非负截断）',
          expr: 'D_t = clamp(0, 12 h,  0.85 · D_{t−1} + Δ_t − N_t)',
          note: '从第 −13 日向今日逐日推进并截断下限为 0，确保睡眠债无法提前「储蓄」负值。'
        },
        {
          label: '非对称补觉与午睡抵扣',
          expr: 'Δ_t = (G − H_t)（不足时）或 0.75 · (G − H_t)（超目标时）；  N_t = min(0.75 h, 0.65 · nap_t)',
          note: '少睡按 100% 计入欠债，多睡按 75% 抵扣；日间午睡按 65% 抵扣且每日封顶 45 分钟。'
        },
        {
          label: '多源优先级与目标睡眠估算',
          expr: 'Apple 健康睡眠阶段 (3) > 手动记录 (2) > 卧床时长 × 0.92 (1)',
          note: '个人睡眠目标估算融合整体 0.60·P75 + 0.40·P50 与周末无闹钟自然醒时长（限制在 6.5–9.25 h）。'
        }
      ],
      params: [
        { symbol: 'λ', value: '0.85 / 天', meaning: '逐日指数衰减因子（14 天前单晚保留约 12% 权重）' },
        { symbol: '0.75', value: '补觉折算系数', meaning: '反映单晚补觉的边际恢复递减效应' },
        { symbol: '0.65', value: '午睡抵扣（≤ 45 分钟）', meaning: '日间小憩抵扣睡眠债的比例与单日上限' },
        { symbol: '15–60 分钟', value: '建议提前量', meaning: '当睡眠债 ≥ 30 分钟时给出的可执行提前就寝区间' }
      ],
      refs: [
        {
          authors: 'Van Dongen, H. P. A., Maislin, G., Mullington, J. M., & Dinges, D. F.',
          year: '2003',
          title: 'The cumulative cost of additional wakefulness: dose-response effects on neurobehavioral functions and sleep physiology',
          journal: 'Sleep, 26(2), 117–126',
          idLabel: 'PMID 12683469',
          url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'
        },
        {
          authors: 'Brooks, A., & Lack, L.',
          year: '2006',
          title: 'A brief afternoon nap following nocturnal sleep restriction: which nap duration is most recuperative?',
          journal: 'Sleep, 29(6), 831–840',
          idLabel: 'PMID 16796222',
          url: 'https://pubmed.ncbi.nlm.nih.gov/16796222/'
        }
      ]
    },
    baseline: {
      num: '04',
      title: '个体生理基线与自适应融合',
      summary: '即便睡满 8 小时，自主神经恢复偏低或高负荷消耗仍会让体感明显发沉。昼汐以每位用户过去 28 天自身数据的中位数与 MAD 稳健离散度为基线，对可用 Apple 健康指标做加权融合，并在不同穿戴设备间自动重归一化降级。',
      scenarios: [
        {
          id: 'normal',
          label: '处于个人基线内',
          desc: '当日指标落在个人 28 天稳健区间内，精力曲线完全遵循睡眠债与昼夜节律基础模型。'
        },
        {
          id: 'deviation',
          label: '多项恢复指标偏离',
          desc: '当 ln(HRV) 低于基线且静息心率或呼吸频率偏高时，触发单信号护栏并下调当日精力估值上限。'
        },
        {
          id: 'exertion',
          label: '高活动消耗（1.7×）',
          desc: '当日活动能量显著高于近 14 日均值时，不压低晨间起跑值，而是随清醒时长逐步加速午后至傍晚消耗。'
        }
      ],
      readouts: {
        zScore: '融合有效 Z 值',
        modifier: '精力基线修正',
        exertion: '日间消耗加速',
        activeCount: '参与融合信号'
      },
      legend: {
        history: '28 日 ln(HRV)',
        median: '个人中位数',
        band: '±1.4826 × MAD',
        today: '今日读数'
      },
      equationsTitle: '核心方程',
      equations: [
        {
          label: '对数变换与稳健 Z 分数（Median / MAD）',
          expr: 'z_k = (x_k − median(X_{28d})) / max(σ_min, 1.4826 · MAD(X_{28d}))',
          note: 'HRV 取自然对数 ln(SDNN) 校正右偏分布；中位数与绝对中位差（MAD）能避免连续数日异常拉偏个人基线。'
        },
        {
          label: '权重重归一化与单信号护栏',
          expr: 'z_eff = min(Σ w_k z_k / Σ w_k,  0.85 · min(z_k))  （当 min(z_k) ≤ −1.6）',
          note: '缺失指标自动剔除并对其余权重重归一化；若任一关键指标显著偏离，不会被其余正常指标稀释。'
        },
        {
          label: '基线修正与渐进式活动消耗',
          expr: 'mod ∈ [−0.28, +0.07]；  drain(τ_S) = min(0.13, 0.11·(ratio − 1.15)) · clamp(0, 1, (τ_S − 2)/11)',
          note: '夜间手腕温度严格要求 ≥ 3 晚基线且仅在高于基线 > +0.25 °C 时作为负向护栏参与，正常夜晚绝不稀释正向恢复分。'
        }
      ],
      signalTableHeaders: ['生理指标', '权重', '最小离散度 σ', '判断方向', '常见来源'],
      signals: [
        { signal: '自然对数 HRV（ln SDNN）', weight: '0.40', minSd: '0.12', direction: '越高越佳', devices: 'Apple Watch、Oura' },
        { signal: '静息心率', weight: '0.30', minSd: '2.5 bpm', direction: '越低越佳', devices: 'Apple Watch、佳明、Oura' },
        { signal: '夜间呼吸频率', weight: '0.25', minSd: '0.7 次/分', direction: '越低越佳', devices: 'Apple Watch、佳明、Oura' },
        { signal: '睡眠手腕温度', weight: '0.25*', minSd: '0.30 °C', direction: '仅负向（> +0.25 °C）', devices: 'Apple Watch S8+ / Ultra' },
        { signal: '近 14 日活动消耗', weight: '消耗项', minSd: '1.15× 均值', direction: '越高下行越快', devices: 'Apple Watch、佳明、iPhone' }
      ],
      degradationNote: '免冷启动与优雅降级：授权 Apple 健康后，昼汐会一次性回溯读取本机已存储的近 29 天历史原始样本（满足 ≥ 3 天即刻生效，无需等待 28 天重新积累）。对于不向 Apple 健康同步 HRV 的设备（如佳明），系统会自动基于静息心率、呼吸频率与活动消耗重归一化权重；若无任何穿戴设备，生理修正项保持严格为 0.0，平滑回退至双过程与睡眠债基础模型。',
      refs: [
        {
          authors: 'Plews, D. J., Laursen, P. B., Stanley, J., Kilding, A. E., & Buchheit, M.',
          year: '2013',
          title: 'Training adaptation and heart rate variability in elite endurance athletes: opening the door to effective monitoring',
          journal: 'Sports Medicine, 43(9), 773–781',
          idLabel: 'PMID 23852425',
          url: 'https://pubmed.ncbi.nlm.nih.gov/23852425/'
        },
        {
          authors: 'Leys, C., Ley, C., Klein, O., Bernard, P., & Licata, L.',
          year: '2013',
          title: 'Detecting outliers: Do not use standard deviation around the mean, use absolute deviation around the median',
          journal: 'Journal of Experimental Social Psychology, 49(4), 764–766',
          idLabel: 'DOI 10.1016/j.jesp.2013.03.013',
          url: 'https://doi.org/10.1016/j.jesp.2013.03.013'
        }
      ]
    },
    scope: {
      num: '05',
      title: '模型边界与非医疗声明',
      items: [
        {
          heading: '数学估算，而非实验室检测',
          body: '「建议就寝时段」由起床锚点与滚动睡眠债推算，昼汐并未测量血液或唾液褪黑素水平。同样，咖啡因曲线基于标准口服吸收假设与个人设定半衰期；CYP1A2 基因差异、妊娠或药物均可能改变真实清除速率。'
        },
        {
          heading: '非医疗器械',
          body: '生理基线偏离仅反映当日 Apple 健康数据与你个人近 28 天记录的统计学差异，旨在辅助日常精力认知与作息安排，不构成任何医疗诊断、治疗或疾病筛查建议。'
        },
        {
          heading: '纯本机确定性计算',
          body: '上述全部四套引擎均运行于独立的本地 Swift 包 NoontideCore 中，无云端上传、无行为追踪，并配有确定性单元测试验证边界条件。'
        }
      ]
    },
    refsHeading: '原始参考文献',
    paramsHeading: 'NoontideCore 参数口径',
    footerLeft: '© 2026 Noontide 昼汐'
  }
};
