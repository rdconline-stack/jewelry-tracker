<script setup lang="ts">
definePageMeta({
  middleware: "protected"
})
</script>

<template>
  <div>
    <div class="d-flex flex-row align-center justify-space-between pa-3">
      <JewelryFixTypeFilter/>
      <v-dialog
          persistent
          width="600"
      >
        <template #activator="{props}">
          <v-btn
              variant="elevated"
              text="បន្ថែមគ្រឿងជួសជុល"
              v-bind="props"
          ></v-btn>
        </template>
        <template #default="{isActive}">

          <JewelryFixTypeFormAddJewelry
              @close="isActive.value = false"
          />
        </template>
      </v-dialog>
    </div>
    <client-only>
        <JewelryFixType/>
    </client-only>
  </div>
</template>

<style scoped>

</style>