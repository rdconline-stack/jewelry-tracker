<script setup>
const filePicker = ref(null);
const isSelecting = ref(false);
const previewImages = ref([])
const uploadValue = ref(0);
const emit = defineEmits(['selected']);
const handleFileImport = () => {
  window.addEventListener("focus", () => {
    isSelecting.value = false;
  })
  if (filePicker.value) {
    filePicker.value.click();
  }
};
const onFileChanged = (e) => {
  const files = e.target.files;
  const fileArray = Array.from(files);
  fileArray.forEach(b => {
    const blobURL = window.URL.createObjectURL(b);
    previewImages.value.push(blobURL);
  })
  uploadImageAsMulti();
};
const uploadImageAsMulti = () => {
}

const onRemove = (i) => {
  previewImages.value.splice(i, 1)
}


</script>

<template>
  <v-dialog width="auto">
    <template v-slot:activator="{props}">
      <v-badge :content="previewImages.length">
        <v-btn
            text="upload រូបភាព"
            append-icon="mdi-image-plus"
            variant="flat"
            v-bind="props"
        ></v-btn>
      </v-badge>
    </template>
    <template v-slot:default="{isActive}">
      <v-card width="420">
        <v-card-title class="text-body-1 font-weight-bold">Upload រូបភាព</v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
          <v-sheet height="200" border class="align-center d-flex justify-center">
            <v-btn
                block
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
                accept="image/*"
                multiple
                @change="onFileChanged"
            >
          </v-sheet>
          <v-sheet height="5"></v-sheet>
          <v-list class="overflow-y-auto pa-0" border height="400">
            <template v-if="previewImages.length === 0">
              <div class="d-flex align-center justify-center pa-2">Empty Photo</div>
            </template>
            <template v-if="previewImages" v-for="(preview, i) in previewImages">
              <v-list-item>
                <v-row align="center" align-content="center">
                  <v-col cols="2">
                    {{ i + 1 }}.
                  </v-col>
                  <v-col cols="3" align-self="center" align="center">

                    <v-progress-circular
                        :rotate="360"
                        :size="50"
                        :width="5"
                        :model-value="uploadValue"
                        color="teal"
                    >
                    <span class="text-caption">
                      {{ uploadValue + '%' }}
                    </span>
                    </v-progress-circular>
<!--                    <v-progress-circular-->
<!--                        v-if="item.uploaded === true"-->
<!--                        :rotate="360" :size="50" :width="5"-->
<!--                        model-value="100"-->
<!--                        color="indigo"-->
<!--                    >-->
<!--                      <v-icon color="indigo">-->
<!--                        mdi-check-bold-->
<!--                      </v-icon>-->
<!--                    </v-progress-circular>-->
                  </v-col>
                  <v-col align-self="center" align="center">
                    <v-card width="120" height="80" border variant="text">
                      <v-img
                          :src="preview"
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
                        icon="mdi-close-circle"
                        variant="text"
                        color="error"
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
          <v-btn
              block
              variant="flat"
              color="indigo"
              :disabled="previewImages.length === 0"
              @click="
                 () => {
                    emit('selected', previewImages);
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