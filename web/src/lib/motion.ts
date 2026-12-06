/*
 * lib/motion.ts —— 体验组（D）维护的 motion（motion/react）共享动效预设。
 *
 * 依据：契约 §7（motion.ts 归体验组所有）、local-survey.md 2.6（动效分工：
 * motion 负责入出场/位移/透明度）、契约 §10.4（reduced-motion 全覆盖——
 * 本文件不内置 reduced 逻辑，调用方通过 useReducedMotion 选择静默 variant）。
 *
 * 设计纪律（契约 §9）：
 * - 只动 opacity / transform（位移），不做发光、渐变、涟漪类效果；
 * - 时长与缓动统一收敛在此处，页面不得各自散落魔法数字；
 * - 禁令范围内的视觉变化（颜色跳变、辉光出现等）不作为动画目标。
 */

/** 统一缓动曲线：纸感风格用温和的 ease-out，不用弹跳夸张曲线。 */
export const EASE_OUT = [0.22, 0.61, 0.36, 1] as const

/** 入场：轻微上移 + 淡入。 */
export const fadeInUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
} as const

/** 入场：纯淡入（reduced-motion 降级时也用这一档，位移量为零）。 */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: EASE_OUT },
  },
} as const

/** 容器编排：子项错峰入场（stagger）。 */
export const staggerChildren = (staggerSeconds = 0.06, delaySeconds = 0) =>
  ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerSeconds,
        delayChildren: delaySeconds,
      },
    },
  }) as const

/**
 * reduced-motion 降级变体：只有零时长的透明度到位，
 * 供组件在 prefers-reduced-motion: reduce 时替换上面任意入场变体。
 */
export const reducedVariant = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { duration: 0 } },
} as const

/** 页面区块进场常用组合：容器 stagger + 子项 fadeInUp。 */
export const sectionVariants = {
  container: staggerChildren(0.06),
  item: fadeInUp,
} as const
