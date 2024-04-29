<script setup>
const props = defineProps(['width', 'height']);
const emit = defineEmits(['selected'])
const filePicker = ref(null);
const isSelecting = ref(false);
const selectFile = ref(null);
const previewImage = ref(null);
const handleFileImport = () => {
    window.addEventListener("focus", () => {
        isSelecting.value = false;
    })
    if (filePicker.value) {
        filePicker.value.click();
    }
};
const onFileChanged = (e) => {
    selectFile.value = e.target.files.item(0);
    const blobURL = window.URL.createObjectURL(selectFile.value);
    previewImage.value = blobURL;
    console.log(previewImage.value)
    uploadImage();
};

const uploadImage = () => {
}
onMounted(() => {
    emit('selected', previewImage)
})
</script>

<template>
    <div>
        <v-form @submit.prevent="uploadImage">
            <v-card
                border
                variant="text"
                v-bind="props"
                height="auto"
            >
                
                <v-card-text class="pa-1">
                    <v-sheet
                        v-if="!previewImage"
                        :width="width || 120"
                        :height="height || 90"
                        class="d-flex flex-column align-center  justify-center text-capitalize"
                    >
                        {{$t('emptyPhoto')}}
                        <br>
                        <v-icon class="mt-3" size="40">mdi-camera</v-icon>
                    </v-sheet>
                    <v-dialog width="800">
                        <template #activator="{props}">
                            <v-img
                                v-if="previewImage"
                                :width="width || 120"
                                :height="height || 90"
                                :src="previewImage"
                                :lazy-src="previewImage"
                                v-bind="props"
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
                        </template>
                        <template #default>
                            <v-card height="700">
                                <v-img
                                    :src="previewImage"
                                ></v-img>
                            </v-card>
                        </template>
                    </v-dialog>
                
                </v-card-text>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        @click="handleFileImport"
                        block
                        variant="flat"
                        append-icon="mdi-file-upload"
                        type="submit"
                        :text="$t('uploadImage')"
                    >
                    
                    </v-btn>
                    <input
                        ref="filePicker"
                        class="d-none"
                        type="file"
                        name="files"
                        accept="image/*"
                        @change="onFileChanged"
                    >
                
                </v-card-actions>
            </v-card>
        </v-form>
    </div>
</template>

<style scoped>

</style>