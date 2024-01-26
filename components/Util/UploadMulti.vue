<script setup lang="ts">
const filePicker = ref(null);
const isSelecting = ref(false);
const uploadValue = ref(0);
const interval = ref<any>(-1);
const emit = defineEmits(['selected']);
const items = ref([
  {
    src: 'https://i.pinimg.com/564x/de/e9/f0/dee9f0821e2f946e74f616922874ed11.jpg',
    uploaded: false,
  },
  {
    src: 'https://i.pinimg.com/564x/11/31/e2/1131e22d62a6d61ff6fa95fb96c92c7f.jpg',
    uploaded: false,
  },
  {
    src: 'https://i.pinimg.com/564x/59/7f/ea/597feaf117a92e7185a2eab42d24b16d.jpg',
    uploaded: true,
  }
]);
const onRemove = (i: number) => {
  items.value.splice(i, 1)
}
onMounted(() => {
  interval.value = setInterval(() => {
    if (uploadValue.value === 100) {
      return (uploadValue.value = 0)
    }
    uploadValue.value += 10;
  }, 200);
});
onBeforeUnmount(() => {
  clearInterval(interval.value);
})
const handleFileImport = () => {
  window.addEventListener("focus", () => {
    isSelecting.value = false;
  })
  if (filePicker.value) {
    filePicker.value.click();
  }
};


</script>

<template>
  <v-dialog width="auto" >
    <template v-slot:activator="{props}">
      <v-badge :content="items.length">
        <v-btn
            text="upload រូបភាព"
            append-icon="mdi-image-plus"
            variant="flat"
            v-bind="props"
        ></v-btn>
      </v-badge>
    </template>
    <template v-slot:default="{isActive}">
      <v-card width="400">
        <v-card-title class="text-body-1 font-weight-bold">Upload រូបភាព</v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
          <v-sheet height="200" border class="align-center d-flex justify-center">
            <v-btn
                block=""
                class="h-100"
                variant="tonal"
                append-icon="mdi-camera"
                @click="handleFileImport"
            >
              upload image
            </v-btn>
            <input
                ref="filePicker"
                class="d-none"
                type="file"
                name="files"
                multiple
            >
          </v-sheet>
          <v-sheet height="5"></v-sheet>
          <v-list class="overflow-y-auto pa-0" border height="400">
            <template v-if="items.length === 0">
              <div class="d-flex align-center justify-center pa-2">Empty Photo</div>
            </template>
            <template v-if="items" v-for="(item, i) in items">
              <v-list-item>
                <v-row align="center" align-content="center">
                  <v-col cols="1">
                    {{ i + 1 }}.
                  </v-col>
                  <v-col cols="3" align-self="center" align="center">
                    <v-progress-circular
                        v-if="item.uploaded === false"
                        :rotate="360" :size="50" :width="5" :model-value="uploadValue" color="teal"
                    >
                    <span class="text-caption">
                      {{ uploadValue + '%' }}
                    </span>
                    </v-progress-circular>
                    <v-progress-circular
                        v-if="item.uploaded === true"
                        :rotate="360" :size="50" :width="5"
                        model-value="100"
                        color="indigo"
                    >
                      <v-icon color="indigo">
                        mdi-check-bold
                      </v-icon>
                    </v-progress-circular>
                  </v-col>
                  <v-col align-self="center" align="center">
                    <v-card width="120" height="80" border variant="text">
                      <v-img
                          cover=""
                          :lazy-src="item.src"
                          :src="item.src"
                      >
                        <template v-slot:placeholder>
                          <div class="d-flex align-center justify-center fill-height">
                            <v-progress-circular
                                color="grey-lighten-4"
                                indeterminate
                            ></v-progress-circular>
                          </div>
                        </template>
                      </v-img>
                    </v-card>
                  </v-col>
                  <v-col cols="2">
                    <v-btn
                        icon="mdi-cancel"
                        size="small"
                        variant="text"
                        @click="onRemove(i)"
                    ></v-btn>
                  </v-col>
                </v-row>
              </v-list-item>
              <v-divider></v-divider>
            </template>
          </v-list>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-btn block=""
                 variant="flat"
                 color="indigo"
                 :disabled="items.length === 0"
                 @click="
                 () => {
                    emit('selected', items);
                    isActive.value = false;
                }"
          >Select
          </v-btn>
        </v-card-actions>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>