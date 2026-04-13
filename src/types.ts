export type PullStatus = 'normal' | 'pulling' | 'loosing' | 'loading'

export interface PullRefreshProps {
  modelValue?: boolean
  pullingText?: string
  loosingText?: string
  loadingText?: string
  headerHeight?: number
  animationDuration?: number
  damping?: number
  disabled?: boolean
}

export interface PullRefreshSlots {
  header?: (props: { status: PullStatus; distance: number }) => any
  default?: () => any
}
