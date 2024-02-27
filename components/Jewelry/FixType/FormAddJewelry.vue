<script setup lang="ts">
const emit = defineEmits(['close']);

const submitData = ref({

})
const onSubmit = async ( ) => {
  const response = await useJewelry().add(submitData.value);
  console.log(response);
}
</script>

<template>
  <v-form>
    <v-card>
      <v-card-title class="text-body-2 font-weight-bold text-indigo">
        <v-icon>mdi-plus</v-icon>
        <span>បង្កើតគ្រឿងជួសជុលថ្ងី</span>
      </v-card-title>
      <v-divider></v-divider>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn
            variant="text"
            text="close"
            @click="emit('close')"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </v-form>
</template>

<style scoped>

</style>