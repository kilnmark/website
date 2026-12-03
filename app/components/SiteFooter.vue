<script setup lang="ts">
import { links } from '~/data/site'

const year = new Date().getFullYear()

const footerLinks = [
  { label: 'Source', href: links.github },
  { label: 'License', href: links.license },
  { label: 'Contributing', href: links.contributing },
  { label: 'Trademarks', href: links.trademarks }
]
</script>

<template>
  <footer class="km-groove km-footer-surface py-12">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8">
      <div class="flex items-center gap-3.5">
        <KilnmarkMark class="size-8 shrink-0 text-teal-500" />
        <p class="text-sm text-stone-500">
          &copy; {{ year }} The Kilnmark Authors. Open source under Apache-2.0.
        </p>
      </div>
      <nav
        aria-label="Footer"
        class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-stone-400"
      >
        <a
          v-for="link in footerLinks"
          :key="link.label"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-teal-300"
        >{{ link.label }}</a>
      </nav>
    </div>
  </footer>
</template>
