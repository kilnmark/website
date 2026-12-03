<script setup lang="ts">
import { links, nav } from '~/data/site'

const isScrolled = ref(false)

function updateScrolled() {
  isScrolled.value = window.scrollY > 40
}

onMounted(() => {
  updateScrolled()
  window.addEventListener('scroll', updateScrolled, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', updateScrolled))
</script>

<template>
  <header class="sticky top-0 z-40">
    <div
      class="km-header-feather"
      aria-hidden="true"
    />
    <div
      class="km-top-bar h-1 w-full"
      aria-hidden="true"
    />
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-6 transition-[padding] duration-200 sm:px-8"
      :class="isScrolled ? 'py-3' : 'py-5'"
    >
      <a
        href="#top"
        class="group inline-flex items-center gap-3 rounded-md"
        aria-label="Kilnmark home"
      >
        <KilnmarkMark
          class="size-8 shrink-0 text-teal-400 transition-transform duration-200 group-hover:scale-[1.04]"
        />
        <span
          class="text-xl leading-none font-semibold tracking-[-0.02em] text-stone-50"
        >Kilnmark</span>
      </a>

      <nav
        class="flex items-center gap-1 sm:gap-2"
        aria-label="Primary"
      >
        <a
          v-for="item in nav"
          :key="item.href"
          :href="item.href"
          class="hidden rounded-md px-3.5 py-2 text-[0.95rem] font-medium text-stone-200 transition-colors hover:text-teal-300 md:inline-flex"
        >{{ item.label }}</a>
        <UButton
          :to="links.github"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="subtle"
          icon="i-simple-icons-github"
          class="ml-1"
        >
          GitHub
        </UButton>
      </nav>
    </div>
  </header>
</template>
