<script setup lang="ts">
const props = defineProps<{ command: string }>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.command)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard blocked (insecure context or permissions): leave the
    // command selectable instead.
  }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="km-code flex items-center gap-3 rounded-lg py-2 pr-2 pl-4">
    <code class="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-stone-100">
      <span
        class="text-teal-400 select-none"
        aria-hidden="true"
      >$ </span>{{ command }}
    </code>
    <UButton
      color="neutral"
      variant="subtle"
      size="sm"
      :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
      :aria-label="copied ? 'Copied' : 'Copy command'"
      @click="copy"
    >
      <span class="hidden sm:inline">{{ copied ? 'Copied' : 'Copy' }}</span>
    </UButton>
    <span
      class="sr-only"
      aria-live="polite"
    >{{ copied ? 'Command copied to clipboard' : '' }}</span>
  </div>
</template>
