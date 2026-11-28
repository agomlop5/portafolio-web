<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, ChevronDown } from 'lucide-vue-next'
import type { Asignatura } from '@/data/formacion'
import { proyectos, type Proyecto } from '@/data/projects'

defineProps<{ asignaturas: Asignatura[] }>()

const abierta = ref<string | null>(null)

function alternar(slug: string) {
  abierta.value = abierta.value === slug ? null : slug
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function ects(n: number) {
  return String(n).replace('.', ',')
}

function trabajosDe(a: Asignatura): Proyecto[] {
  return a.proyectos
    .map((s) => proyectos.find((p) => p.slug === s))
    .filter((p): p is Proyecto => p !== undefined)
}
</script>

<template>
  <ul class="border-t border-ink">
    <li v-for="(a, i) in asignaturas" :key="a.slug" class="border-b border-ink">
      <h4>
        <button
          :id="`asig-${a.slug}`"
          type="button"
          class="group flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cobalt"
          :aria-expanded="abierta === a.slug"
          :aria-controls="`panel-asig-${a.slug}`"
          @click="alternar(a.slug)"
        >
          <span class="flex items-baseline gap-4">
            <span class="font-mono text-xs uppercase tracking-widest text-ink/60">
              {{ pad(i + 1) }}
            </span>
            <span
              class="font-display text-xl uppercase leading-tight transition-colors group-hover:text-cobalt md:text-2xl"
            >
              {{ a.nombre }}
            </span>
          </span>
          <span class="flex shrink-0 items-center gap-3">
            <span class="hidden font-mono text-xs uppercase tracking-wider text-ink/60 sm:inline">
              {{ a.periodo }}
            </span>
            <ChevronDown
              class="h-5 w-5 motion-safe:transition-transform motion-safe:duration-200"
              :class="abierta === a.slug ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </span>
        </button>
      </h4>

      <div
        v-show="abierta === a.slug"
        :id="`panel-asig-${a.slug}`"
        role="region"
        :aria-labelledby="`asig-${a.slug}`"
        class="pb-6 md:pl-10"
      >
        <p class="mb-3 font-mono text-xs uppercase tracking-wider text-ink/60">
          {{ a.periodo }}
          <template v-if="a.ects !== undefined"> · {{ ects(a.ects) }} ECTS</template>
        </p>

        <div class="max-w-3xl space-y-3">
          <p v-for="(p, j) in a.descripcion" :key="j" class="text-base leading-relaxed md:text-lg">
            {{ p }}
          </p>
        </div>

        <div v-if="trabajosDe(a).length" class="mt-5">
          <p class="mb-2 font-mono text-xs uppercase tracking-widest text-ink/60">Trabajos</p>
          <ul class="flex flex-wrap gap-2">
            <li v-for="t in trabajosDe(a)" :key="t.slug">
              <RouterLink
                :to="`/proyectos/${t.categoria}/${t.slug}`"
                class="inline-block border border-ink px-3 py-1.5 font-mono text-xs uppercase transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                {{ t.titulo }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </li>
  </ul>
</template>