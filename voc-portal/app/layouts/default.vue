<template>
  <div class="default"><slot /></div>
  <div class="footer" height="auto">Agarwood VOC &copy;2026 - present. Created By YouYaCoder</div>
</template>

<script setup lang="ts"></script>
<style scoped lang="scss">
.default {
  @apply min-h-screen flex flex-col;
}
.footer {
  @apply bg-[var(--wm-bg-color-base)] text-center text-gray-400 py-2;
  border-top: 1px solid var(--wm-border-color-base)
}
</style>
