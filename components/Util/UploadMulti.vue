<script setup>

const filePicker = ref(null);
const isSelecting = ref(false);
const uploadingImages = ref([]);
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
    console.log(e.target.files)
    console.log(fileArray)
    const images = fileArray.map((file) => {
        const blobURL = window.URL.createObjectURL(file);
        const img = {
            preview: blobURL,
            uploadingValue: 0,
            uploading: false,
            uploadedUrl: null,
            formData: null
        };
        const formData = new FormData();
        formData.append("file", file, file.name);
        img.formData = formData;
        return img;
    });
    uploadingImages.value.push(
        ...images
    );
    uploadImageAsMulti(uploadingImages.value);
};
const uploadImageAsMulti = (images = []) => {
    images.forEach(img => {
        if(!img.uploadedUrl) {
            img.uploading = true;
            useUploader()
                .upload(img.formData)
                .then(url => {
                    img.uploadedUrl = url;
                    img.uploadingValue = 100;
                    img.uploading = false;
                });
        }
    });
}

const onRemove = (i) => {
    uploadingImages.value.splice(i, 1)
}


</script>

<template>
    <v-dialog width="auto">
        <template v-slot:activator="{props}">
            <v-badge :content="uploadingImages.length">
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
                    <v-sheet height="80" border class="align-center d-flex justify-center">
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
                    <v-list class="overflow-y-auto pa-0" border height="300">
                        <template v-if="uploadingImages.length === 0">
                            <div class="d-flex align-center justify-center pa-2">Empty Photo</div>
                        </template>
                        <template v-if="uploadingImages" v-for="(preview, i) in uploadingImages">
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
                                                :model-value="preview.uploadingValue"
                                                :indeterminate="preview.uploading"
                                                color="teal"
                                        >
                                            <span class="text-caption">
                                              {{ preview.uploadingValue + '%' }}
                                            </span>
                                        </v-progress-circular>
                                    </v-col>
                                    <v-col align-self="center" align="center">
                                        <v-card width="120" height="80" border variant="text">
                                            <v-img
                                                    :src="preview.preview"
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
                            :disabled="uploadingImages.length === 0"
                            @click="
                             () => {
                                emit('selected', uploadingImages);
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