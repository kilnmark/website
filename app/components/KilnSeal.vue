<script setup lang="ts">
// A fired seal: the mark in the centre, the tree hash it vouches for around
// the rim, and a faint ember glow from the kiln behind it.
const props = withDefaults(defineProps<{ tree: string }>(), {})

const uid = useId()
const rimId = `km-rim-${uid}`
const glazeId = `km-glaze-${uid}`
const glowId = `km-glow-${uid}`

const rimText = computed(() => `Kilnmark · tree ${props.tree} · signed · verified · `)
</script>

<template>
  <svg
    viewBox="0 0 160 160"
    role="img"
    :aria-label="`Seal: tree ${tree} verified`"
  >
    <defs>
      <path
        :id="rimId"
        d="M80 80m-60 0a60 60 0 1 1 120 0a60 60 0 1 1-120 0"
      />
      <linearGradient
        :id="glazeId"
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop
          offset="0"
          stop-color="var(--km-glaze-light)"
        />
        <stop
          offset="1"
          stop-color="var(--km-glaze-deep)"
        />
      </linearGradient>
      <radialGradient :id="glowId">
        <stop
          offset="0"
          stop-color="var(--km-ember)"
          stop-opacity=".45"
        />
        <stop
          offset="1"
          stop-color="var(--km-ember)"
          stop-opacity="0"
        />
      </radialGradient>
    </defs>

    <circle
      cx="80"
      cy="80"
      r="80"
      :fill="`url(#${glowId})`"
    />
    <circle
      cx="80"
      cy="80"
      r="74"
      fill="color-mix(in oklab, var(--color-stone-950) 88%, var(--km-glaze-deep))"
      :stroke="`url(#${glazeId})`"
      stroke-width="3"
    />
    <circle
      cx="80"
      cy="80"
      r="47"
      fill="none"
      stroke="var(--km-glaze-mid)"
      stroke-opacity=".55"
      stroke-width="1.25"
    />
    <text
      fill="var(--color-teal-200)"
      font-family="var(--font-mono)"
      font-size="11.5"
      font-weight="700"
      letter-spacing="0.6"
    >
      <textPath
        :href="`#${rimId}`"
        textLength="372"
        lengthAdjust="spacing"
      >{{ rimText }}</textPath>
    </text>
    <KilnmarkMark
      x="56"
      y="56"
      width="48"
      height="48"
      style="color: var(--km-glaze-light)"
    />
  </svg>
</template>
