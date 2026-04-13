<template>
  <main class="page-shell">
    <section class="demo-area" aria-label="Pull refresh demo">
      <div class="demo-copy">
        <p class="eyebrow">Local playground</p>
        <h1>Pull down at the top of the list.</h1>
        <p>
          Drag inside the feed to trigger a refresh. The newest item is inserted
          after the loading state finishes.
        </p>
      </div>

      <div class="demo-layout">
        <section class="demo-viewport" aria-label="Scrollable feed">
          <PullRefresh
            v-model="loading"
            v-bind="pullRefreshProps"
            @refresh="refreshList"
          >
            <template #header="{ status, distance }">
              <div class="refresh-header">
                <span class="refresh-dot" :class="{ loading: status === 'loading' }" />
                <span>{{ headerText(status, distance) }}</span>
              </div>
            </template>

            <div class="feed">
              <article
                v-for="item in items"
                :key="item.id"
                class="feed-item"
              >
                <img :src="item.image" :alt="item.title" />
                <div>
                  <p class="item-kicker">{{ item.kicker }}</p>
                  <h2>{{ item.title }}</h2>
                  <p>{{ item.summary }}</p>
                </div>
              </article>
            </div>
          </PullRefresh>
        </section>

        <aside class="control-panel" aria-label="Playground controls">
          <h2>Controls</h2>

          <label class="field">
            <span>Header height: {{ headerHeight }}px</span>
            <input v-model.number="headerHeight" type="range" min="48" max="120" />
          </label>

          <label class="field">
            <span>Damping: {{ damping.toFixed(2) }}</span>
            <input v-model.number="damping" type="range" min="0.2" max="1" step="0.05" />
          </label>

          <label class="field switch-field">
            <span>Disable pull refresh</span>
            <input v-model="disabled" type="checkbox" />
          </label>

          <button type="button" :disabled="loading" @click="runManualRefresh">
            {{ loading ? 'Refreshing...' : 'Run refresh' }}
          </button>
        </aside>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import PullRefresh, {
  type PullRefreshProps,
  type PullStatus,
} from '../../src'

interface FeedItem {
  id: number
  image: string
  kicker: string
  title: string
  summary: string
}

const images = [
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=320&q=80',
  'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=320&q=80',
]

const loading = ref(false)
const disabled = ref(false)
const headerHeight = ref(72)
const damping = ref(0.6)
const refreshCount = ref(0)

const items = ref<FeedItem[]>([
  {
    id: 1,
    image: images[0],
    kicker: 'Morning route',
    title: 'Market streets are open',
    summary: 'Fresh entries stay in the same scroll surface as the component.',
  },
  {
    id: 2,
    image: images[1],
    kicker: 'Forest note',
    title: 'A slower drag has more resistance',
    summary: 'Tune damping to feel how the pull distance responds.',
  },
  {
    id: 3,
    image: images[2],
    kicker: 'Field report',
    title: 'Release after the threshold',
    summary: 'The refresh event fires only after the header height is reached.',
  },
  {
    id: 4,
    image: images[3],
    kicker: 'Night watch',
    title: 'Slots receive live status',
    summary: 'The header slot can render pulling, loosing, and loading states.',
  },
])

const pullRefreshProps = computed<PullRefreshProps>(() => ({
  disabled: disabled.value,
  headerHeight: headerHeight.value,
  damping: damping.value,
  animationDuration: 220,
  pullingText: 'Keep pulling',
  loosingText: 'Release to refresh',
  loadingText: 'Refreshing',
}))

function headerText(status: PullStatus, distance: number) {
  if (status === 'loading') return 'Refreshing feed'
  if (status === 'loosing') return 'Release to refresh'
  if (status === 'pulling') return `Pulling ${Math.round(distance)}px`
  return 'Pull down to refresh'
}

function runManualRefresh() {
  if (loading.value || disabled.value) return

  loading.value = true
  refreshList()
}

function refreshList() {
  if (disabled.value) return

  loading.value = true
  setTimeout(() => {
    refreshCount.value += 1
    const image = images[refreshCount.value % images.length]

    items.value.unshift({
      id: Date.now(),
      image,
      kicker: `Update ${refreshCount.value}`,
      title: 'A new item arrived',
      summary: 'The parent controls loading and resets v-model when finished.',
    })

    loading.value = false
  }, 900)
}
</script>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  background: #f5f7f6;
  color: #17201c;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
}

:global(button),
:global(input) {
  font: inherit;
}

.page-shell {
  min-height: 100vh;
  padding: 32px;
}

.demo-area {
  width: min(1180px, 100%);
  margin: 0 auto;
}

.demo-copy {
  max-width: 640px;
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #007c72;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 12px;
  font-size: 2.3rem;
  line-height: 1.1;
}

.demo-copy p:last-child {
  margin-bottom: 0;
  color: #51615b;
  line-height: 1.6;
}

.demo-layout {
  display: grid;
  grid-template-columns: minmax(320px, 560px) minmax(260px, 360px);
  gap: 24px;
  align-items: start;
}

.demo-viewport {
  height: 620px;
  overflow: hidden;
  border: 1px solid #cfd9d6;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 18px 48px rgba(23, 32, 28, 0.12);
}

.refresh-header {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #007c72;
  font-weight: 700;
}

.refresh-dot {
  width: 12px;
  height: 12px;
  border: 2px solid #007c72;
  border-top-color: #ff5d45;
  border-radius: 50%;
}

.refresh-dot.loading {
  animation: spin 800ms linear infinite;
}

.feed {
  min-height: 900px;
  padding: 18px;
}

.feed-item {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #e2e8e5;
}

.feed-item:first-child {
  padding-top: 0;
}

.feed-item img {
  width: 112px;
  height: 92px;
  object-fit: cover;
  border-radius: 8px;
}

.item-kicker {
  margin-bottom: 6px;
  color: #ff5d45;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.feed-item h2 {
  margin-bottom: 8px;
  font-size: 1.04rem;
}

.feed-item p:last-child {
  margin-bottom: 0;
  color: #5e6b66;
  line-height: 1.45;
}

.control-panel {
  padding: 22px;
  border: 1px solid #cfd9d6;
  border-radius: 8px;
  background: #ffffff;
}

.control-panel h2 {
  margin-bottom: 18px;
  font-size: 1.2rem;
}

.field {
  display: grid;
  gap: 10px;
  margin-bottom: 18px;
  color: #31403a;
  font-weight: 700;
}

.field input[type='range'] {
  width: 100%;
  accent-color: #007c72;
}

.switch-field {
  grid-template-columns: 1fr auto;
  align-items: center;
}

.switch-field input {
  width: 18px;
  height: 18px;
  accent-color: #007c72;
}

button {
  width: 100%;
  min-height: 44px;
  border: 0;
  border-radius: 8px;
  background: #17201c;
  color: #ffffff;
  cursor: pointer;
  font-weight: 800;
}

button:disabled {
  cursor: wait;
  opacity: 0.62;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 840px) {
  .page-shell {
    padding: 18px;
  }

  h1 {
    font-size: 1.75rem;
  }

  .demo-layout {
    grid-template-columns: 1fr;
  }

  .demo-viewport {
    height: 560px;
  }

  .feed-item {
    grid-template-columns: 88px 1fr;
    gap: 12px;
  }

  .feed-item img {
    width: 88px;
    height: 78px;
  }
}
</style>
