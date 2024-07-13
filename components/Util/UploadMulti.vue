<script setup>
import imageCompression from 'browser-image-compression';
const filePicker = ref(null);
const isSelecting = ref(false);
const uploadingImages = ref([]);
const emit = defineEmits(['selected', 'update:uploaded', 'update:remove']);
defineProps(['noSelect', 'width'])
const handleFileImport = () => {
    window.addEventListener("focus", () => {
        isSelecting.value = false;
    })
    if (filePicker.value) {
        filePicker.value.click();
    }
};
const onFileChanged = async (e) => {
    const options = {
        maxSizeMB: 0.8,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    }
    const files = e.target.files;
    const fileArray = Array.from(files);
    const images = await Promise.all(fileArray.map(async (file) => {
        try {
            const compressedFile = await imageCompression(file, options);
            const blobURL = window.URL.createObjectURL(compressedFile);
            const img = {
                preview: blobURL,
                uploadingValue: 0,
                uploading: false,
                uploadedUrl: null,
                formData: null
            };
            // const uploadFile = await useWatermark().withText(compressedFile, '');
            const formData = new FormData();
            formData.append("file", compressedFile, file.name);
            img.formData = formData;
            return img;
        } catch (error) {
            console.log(error);
        }
    }));
    uploadingImages.value.push(
        ...images
    );
    uploadImageAsMulti(uploadingImages.value);
};
const uploadImageAsMulti = (images = []) => {
    images.forEach(img => {
        if (!img.uploadedUrl) {
            img.uploading = true;
            useUploader()
                .upload(img.formData)
                .then(url => {
                    img.uploadedUrl = url;
                    img.uploadingValue = 100;
                    img.uploading = false;
                    emit('update:uploaded', url)
                });
        }
    });
}

const onRemove = (i) => {
    emit('update:remove', uploadingImages.value[i].uploadedUrl)
    uploadingImages.value.splice(i, 1)
}


</script>

<template>
<!--    <v-dialog width="auto">-->
<!--        <template v-slot:activator="{props}">-->
<!--            <v-badge :content="uploadingImages.length">-->
<!--                <v-btn-->
<!--                    :text="$t('uploadImage')"-->
<!--                    append-icon="mdi-image-plus"-->
<!--                    variant="flat"-->
<!--                    v-bind="props"-->
<!--                ></v-btn>-->
<!--            </v-badge>-->
<!--        </template>-->
<!--        <template v-slot:default="{isActive}">-->
<!--        </template>-->
            <v-card elevation="0">
                <v-card-text class="pa-2">
                    <v-sheet height="80" border class="align-center d-flex justify-center">
                        <v-btn
                            block
                            class="h-100 font-weight-bold text-body-1"
                            variant="tonal"
                            append-icon="mdi-card-multiple"
                            :text="$t('uploadImage')"
                            @click="handleFileImport"
                        >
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
                    <v-list class="overflow-y-auto pa-0" border height="300">
                        <template v-if="uploadingImages.length === 0">
                            <UtilEmpty :size="150" title=" " text=" "/>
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
                                            <v-dialog max-width="500">
                                                <template v-slot:activator="{ props: activatorProps }">
                                                    <v-img
                                                        :src="preview.preview"
                                                        v-bind="activatorProps"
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

                                                <template v-slot:default="{ isActive }">
                                                    <v-img
                                                        :src="preview.preview"
                                                    />
                                                </template>
                                            </v-dialog>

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
                <v-card-actions v-if="!noSelect">
                    <v-btn
                        block
                        variant="flat"
                        color="indigo"
                        :text="$t('select')"
                        :disabled="uploadingImages.length === 0"
                        @click="
                             () => {
                                emit('selected', uploadingImages);
                                isActive.value = false;
                            }"
                    >
                    </v-btn>
                </v-card-actions>
            </v-card>
<!--    </v-dialog>-->
</template>

<style scoped>

</style>