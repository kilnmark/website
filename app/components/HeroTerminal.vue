<script setup lang="ts">
import { firing } from '~/data/site'

type Tone = 'cmd' | 'out' | 'ok' | 'note' | 'gap'
const toneClass: Record<Tone, string> = {
  cmd: 'text-stone-50',
  out: 'text-stone-400',
  ok: 'text-teal-300',
  note: 'text-stone-500 italic',
  gap: 'h-3'
}
</script>

<template>
  <figure class="relative">
    <div class="km-terminal overflow-hidden rounded-xl">
      <div class="flex items-center justify-between px-5 py-3">
        <span class="font-mono text-xs text-stone-500">~/projects/your-repo</span>
        <KilnmarkMark class="size-4 text-stone-600" />
      </div>
      <div
        class="km-divider"
        aria-hidden="true"
      />
      <pre
        class="overflow-x-auto px-5 pt-5 pb-24 font-mono sm:pb-14 text-[0.8rem] leading-relaxed sm:text-sm"
        aria-label="Example terminal session: prove on one machine, verify on another"
      ><span
          v-for="(line, i) in firing.lines"
          :key="i"
          class="km-fire-line block whitespace-pre"
          :class="toneClass[line.tone]"
          :style="{ '--i': i }"
        ><template v-if="line.tone === 'cmd'"><span
          class="text-teal-400 select-none"
          aria-hidden="true"
        >$ </span></template>{{ line.text }}</span></pre>
    </div>

    <KilnSeal
      :tree="firing.tree"
      class="km-seal-stamp pointer-events-none absolute -right-2 -bottom-10 size-28 drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] sm:-right-8 sm:size-40"
      :style="{ '--stamp-delay': `${firing.lines.length * 0.26 + 0.5}s` }"
    />
    <figcaption class="sr-only">
      Proofs made on one machine verify on another, because they are keyed on the tree hash.
    </figcaption>
  </figure>
</template>
