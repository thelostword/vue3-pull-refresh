import type {
  AllowedComponentProps,
  ComponentCustomProps,
  DefineComponent,
  VNodeProps,
} from 'vue'
import PullRefreshComponent from './PullRefresh.vue'
import './pull-refresh.css'
import type { PullRefreshProps, PullRefreshSlots } from './types'

export type { PullRefreshProps, PullRefreshSlots, PullStatus } from './types'
type VuePublicProps = VNodeProps & AllowedComponentProps & ComponentCustomProps

export type PullRefreshComponent = DefineComponent<PullRefreshProps> & {
  new (): {
    $props: VuePublicProps & PullRefreshProps & {
      'onUpdate:modelValue'?: (value: boolean) => void
      onRefresh?: () => void
    }
    $slots: PullRefreshSlots
  }
}

const PullRefresh = PullRefreshComponent as unknown as PullRefreshComponent

export { PullRefresh }
export default PullRefresh
