<template>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>
<style>
html {
    overflow-y: auto;
}
</style>
<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: 'en'
  },
  title: 'ជួសជុល(DEV)',
  titleTemplate: title => title !== '' ? `${title} . Fixing ` : title,
  link: [
    {
      rel: 'icon',
      type: 'image/webp',
      href: '/technician.webp',
    },
  ],
})
</script>