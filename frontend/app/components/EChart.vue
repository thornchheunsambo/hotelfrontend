<template>
  <div ref="el" class="echart" :style="{ height }"></div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    option: Record<string, any>
    height?: string
  }>(),
  { height: '300px' }
)

const el = ref<HTMLElement | null>(null)
let chart: any = null
let resizeObserver: ResizeObserver | null = null

onMounted(async () => {
  const echarts = await import('echarts')
  if (!el.value) return
  chart = echarts.init(el.value)
  chart.setOption(props.option)

  resizeObserver = new ResizeObserver(() => chart && chart.resize())
  resizeObserver.observe(el.value)
})

watch(
  () => props.option,
  (next) => {
    if (chart) chart.setOption(next, true)
  },
  { deep: true }
)

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  chart?.dispose()
  chart = null
})
</script>
