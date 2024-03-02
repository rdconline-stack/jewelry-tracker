<script setup lang="ts">
definePageMeta({
  middleware: "protected"
});
const onSelectedDateRange = (event:any)=> {

}
const onSelectedDate = (event: any) => {
}
</script>

<template>
  <div class="d-flex flex-row">
    <v-sheet
        width="450"
        :height="$vuetify.display.height - 48"
    >

    </v-sheet>
    <div
       class="flex-fill bg-indigo-lighten-5"
    >
    </div>
  </div>
</template>

<style scoped>

</style>