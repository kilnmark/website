<script setup lang="ts">
import { hero, how, install, links, principles, problem, roadmap } from '~/data/site'
</script>

<template>
  <div
    id="top"
    class="relative isolate min-h-dvh bg-stone-950 text-stone-200"
  >
    <div
      class="km-top-pattern pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]"
      aria-hidden="true"
    />
    <div
      class="km-hero-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]"
      aria-hidden="true"
    />

    <SiteHeader />

    <main>
      <!-- Hero: the claim on the left, a real firing on the right. -->
      <section class="pt-14 pb-28 sm:pt-20 lg:pt-24 lg:pb-36">
        <div class="mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <h1 class="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-stone-50">
              {{ hero.title }}
            </h1>
            <p class="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-stone-300">
              {{ hero.description }}
            </p>
            <div class="mt-10 flex flex-wrap items-center gap-4">
              <UButton
                to="#install"
                size="lg"
                icon="i-lucide-terminal"
              >
                Install the CLI
              </UButton>
              <UButton
                :to="links.github"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                variant="subtle"
                size="lg"
                icon="i-simple-icons-github"
              >
                View on GitHub
              </UButton>
            </div>
            <p class="mt-6 text-sm text-stone-500">
              {{ hero.note }}
            </p>
          </div>

          <div class="min-w-0 lg:col-span-6 lg:pl-4">
            <HeroTerminal />
          </div>
        </div>
      </section>

      <!-- The problem: a statement and a plain list, no cards. -->
      <section class="km-groove km-band py-20 sm:py-28">
        <div class="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div class="lg:col-span-5">
            <h2 class="font-display text-3xl leading-tight sm:text-[2.25rem] text-stone-50">
              {{ problem.title }}
            </h2>
            <p class="mt-5 max-w-md text-lg leading-relaxed text-stone-400">
              {{ problem.description }}
            </p>
          </div>
          <ul class="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <li
              v-for="item in problem.items"
              :key="item.title"
              class="flex gap-4"
            >
              <span
                class="km-pillar-bar shrink-0"
                aria-hidden="true"
              />
              <div>
                <h3 class="text-base font-semibold text-stone-100">
                  {{ item.title }}
                </h3>
                <p class="mt-1.5 leading-relaxed text-stone-400">
                  {{ item.description }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- How it works: a real sequence, so it is numbered. -->
      <section
        id="how"
        class="km-groove py-20 sm:py-28"
      >
        <div class="mx-auto max-w-6xl px-6 sm:px-8">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl leading-tight sm:text-[2.25rem] text-teal-300">
              {{ how.title }}
            </h2>
            <p class="mt-4 text-lg leading-relaxed text-stone-400">
              {{ how.description }}
            </p>
          </div>

          <ol class="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            <li
              v-for="(step, i) in how.steps"
              :key="step.title"
              class="flex flex-col"
            >
              <div class="flex items-center gap-3">
                <span class="km-icon-surface flex size-11 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold text-teal-300">
                  {{ i + 1 }}
                </span>
                <h3 class="text-xl text-stone-50">
                  {{ step.title }}
                </h3>
              </div>
              <p class="mt-5 flex-1 leading-relaxed text-stone-300">
                {{ step.description }}
              </p>
              <code class="km-code mt-5 block overflow-x-auto rounded-md px-3 py-2 font-mono text-xs whitespace-nowrap text-stone-300">{{ step.command }}</code>
            </li>
          </ol>

          <div class="km-callout mt-16 flex flex-col gap-4 rounded-xl p-7 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
            <span class="km-icon-surface flex size-12 shrink-0 items-center justify-center rounded-lg">
              <UIcon
                name="i-lucide-shuffle"
                class="size-6 text-teal-300"
              />
            </span>
            <div>
              <h3 class="text-lg text-stone-50">
                {{ how.next.title }}
              </h3>
              <p class="mt-2 max-w-3xl leading-relaxed text-stone-300">
                {{ how.next.description }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Principles: a two-column list separated by seams. -->
      <section
        id="principles"
        class="km-groove km-band py-20 sm:py-28"
      >
        <div class="mx-auto max-w-6xl px-6 sm:px-8">
          <h2 class="max-w-2xl font-display text-3xl leading-tight sm:text-[2.25rem] text-stone-50">
            {{ principles.title }}
          </h2>
          <dl class="mt-12 grid gap-x-16 md:grid-cols-2">
            <div
              v-for="item in principles.items"
              :key="item.title"
              class="km-groove flex gap-5 py-7"
            >
              <span class="km-icon-surface flex size-12 shrink-0 items-center justify-center rounded-lg">
                <UIcon
                  :name="item.icon"
                  class="size-6 text-teal-300"
                />
              </span>
              <div>
                <dt class="text-base font-semibold text-stone-100">
                  {{ item.title }}
                </dt>
                <dd class="mt-1.5 leading-relaxed text-stone-400">
                  {{ item.description }}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      <!-- Roadmap: a timeline, so numbered. -->
      <section
        id="roadmap"
        class="km-groove py-20 sm:py-28"
      >
        <div class="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div class="lg:col-span-4">
            <h2 class="font-display text-3xl leading-tight sm:text-[2.25rem] text-teal-300">
              {{ roadmap.title }}
            </h2>
            <p class="mt-4 text-lg leading-relaxed text-stone-400">
              {{ roadmap.description }}
            </p>
          </div>
          <ol class="relative lg:col-span-8">
            <li
              v-for="(m, i) in roadmap.milestones"
              :key="m.title"
              class="relative flex gap-5 pb-9 last:pb-0"
            >
              <span
                v-if="i < roadmap.milestones.length - 1"
                class="absolute top-11 bottom-0 left-[1.3rem] w-px bg-stone-800"
                aria-hidden="true"
              />
              <span
                class="relative flex size-11 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                :class="m.status === 'In progress' ? 'km-btn-primary' : 'km-icon-surface text-stone-400'"
              >M{{ i + 1 }}</span>
              <div class="pt-1.5">
                <div class="flex flex-wrap items-center gap-3">
                  <h3 class="text-lg text-stone-50">
                    {{ m.title }}
                  </h3>
                  <UBadge
                    :label="m.status"
                    :color="m.status === 'In progress' ? 'primary' : 'neutral'"
                    variant="subtle"
                  />
                </div>
                <p class="mt-1.5 max-w-xl leading-relaxed text-stone-400">
                  {{ m.description }}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- Install -->
      <section
        id="install"
        class="km-groove km-band py-20 sm:py-28"
      >
        <div class="mx-auto max-w-6xl px-6 sm:px-8">
          <div class="km-card rounded-2xl p-7 sm:p-10 lg:p-12">
            <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div class="min-w-0 lg:col-span-4">
                <h2 class="font-display text-3xl leading-tight sm:text-[2.25rem] text-stone-50">
                  {{ install.title }}
                </h2>
                <p class="mt-4 text-lg leading-relaxed text-stone-400">
                  {{ install.description }}
                </p>
              </div>
              <div class="min-w-0 lg:col-span-8">
                <CopyCommand :command="install.command" />
                <UButton
                  :to="links.releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="neutral"
                  variant="subtle"
                  icon="i-lucide-download"
                  class="mt-4"
                >
                  {{ install.download }}
                </UButton>
                <div
                  class="km-divider my-8"
                  aria-hidden="true"
                />
                <ol class="grid gap-5">
                  <li
                    v-for="step in install.steps"
                    :key="step.command"
                    class="grid gap-1.5 sm:grid-cols-[13rem_1fr] sm:items-baseline sm:gap-6"
                  >
                    <code class="font-mono text-sm text-teal-300">{{ step.command }}</code>
                    <span class="text-stone-400">{{ step.description }}</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
