<script setup lang="ts">
interface Props {
  width?: number
}

const props = defineProps<Props>();
</script>

<template>
  <v-sheet
      :width="width"
      min-width="200"
  >
    <v-dialog
        width="500"
    >
      <template #activator="{props}">
        <v-text-field
            variant="outlined"
            density="comfortable"
            label="ជ្រើសរើសអតិថិនជន"
            reverse
            readonly
            clearable
        >
          <template #prepend>
            <v-btn
                icon="mdi-account"
            >

            </v-btn>
          </template>
        </v-text-field>
      </template>
    </v-dialog>
  </v-sheet>
</template>

<style scoped>

</style>