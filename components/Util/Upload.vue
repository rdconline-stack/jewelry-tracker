<script setup lang="ts">
import imageCompression from 'browser-image-compression';

interface Props {
    class?: string,
    color?: string,
    hideButton?: boolean,
    crop?: boolean,
    cropRatio?: number,
    watermarkText?: string
	initUrl?: string,
}

const props = withDefaults(defineProps<Props>(), {
    class: '',
    hideButton: false,
    crop: false
});

const selectFile = ref<any>(null);
const isSelecting = ref(false);
const filePicker = ref<any>(null);
const uploadImage = ref<any>(null);
const form = ref<any>(null);
const uploading = ref(false);
const cropDialog = ref(false);
const cropImage = ref(null);
const previewDialog = ref(false);
const emit = defineEmits([
    'preview',
    'uploaded'
]);
const blobURL = ref<any>();
const customRatio = ref<number>();
const handleFileImport = () => {
    window.addEventListener("focus", () => {
        isSelecting.value = false;
    })
    if (filePicker.value) {
        filePicker.value.click();
    }
}
const onFileChanged = async (e: any) => {
    selectFile.value = e.target.files.item(0);
    blobURL.value = window.URL.createObjectURL(selectFile.value);
    const options = {
        maxSizeMB: 0.8,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    }
    uploadImage.value = await imageCompression(selectFile.value, options);
    emit('preview', blobURL.value);
    if (props.crop) {
        cropDialog.value = true;
    } else {
        doUpload();
    }
};
const doUpload = async () => {
    uploading.value = true;
    let wImg = uploadImage.value;
    // if(props.watermarkText) {
    //     wImg = await useWatermark().withText(
    //         uploadImage.value,
    //         props.watermarkText
    //     );
    // }
    // blobURL.value = window.URL.createObjectURL(wImg);
    // emit('preview', blobURL.value);
    const formData = new FormData();
    formData.append("file", wImg, "upload.png");
    const response = await useUploader().upload(formData);
    emit('uploaded', response);
    uploading.value = false;
}
const cropChange = ($event: any) => {
    cropImage.value = $event;
}
const onCrop = () => {
    cropDialog.value = false;
    useImage().compress(cropImage.value, 1, 1, (compressed: any) => {
        emit("preview", URL.createObjectURL(compressed));
        uploadImage.value = compressed;
        doUpload();
    });
}
const onView = () => {

}
onMounted(() => {
    if (props.cropRatio) {
        customRatio.value = props.cropRatio;
    }
})
</script>

<template>
    <form ref="form" class="d-flex flex-column ga-2 align-center">
        <v-btn
            variant="flat"
            prepend-icon="mdi-image-move"
            text="Pick"
            @click="handleFileImport"
            :loading="uploading"
            :class="props.class || ''"
            :color="color || 'primary'"
            v-if="!hideButton"
        ></v-btn>
        <div class="d-flex justify-center ga-5">
            <v-btn
                variant="flat"
                icon="mdi-eye"
                @click="previewDialog = true"
                :class="props.class || ''"
                v-if="!hideButton && blobURL || initUrl"
            ></v-btn>
            <v-btn
                variant="flat"
                icon="mdi-crop"
                @click="cropDialog = true"
                :class="props.class || ''"
                :color="color || 'primary'"
                v-if="!hideButton && blobURL"
            ></v-btn>
        </div>
        <input
            ref="filePicker"
            class="d-none"
            type="file"
            name="file"
            accept="image/*"
            @change="onFileChanged"
        >
        <v-dialog v-model="cropDialog" width="auto" persistent>
            <v-card width="350" min-height="200">
                <v-card-text class="d-flex flex-column align-center">
                    <v-card width="300">
                        <UtilCropper :img="blobURL" :aspect-ratio="customRatio" @crop="cropChange"/>
                    </v-card>
                    <v-radio-group v-model="customRatio" inline hide-details>
                        <v-radio
                            label="n:n"
                            :value="null"
                        ></v-radio>
                        <v-radio
                            label="1:1"
                            :value="1"
                        ></v-radio>
                        <v-radio
                            label="4:3"
                            :value="4/3"
                        ></v-radio>
                        <v-radio
                            label="ថតកាត"
                            :value="3.5/4.5"
                        ></v-radio>
                    </v-radio-group>
                </v-card-text>
                <v-card-actions>
                    <v-btn
                        color="error"
                        variant="text"
                        @click="cropDialog = false"
                    >
                        បោះបង់
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-btn
                        color="secondary"
                        variant="text"
                        @click="handleFileImport"
                    >
                        រើសម្ដងទៀត
                    </v-btn>
                    <v-btn
                        color="primary"
                        variant="flat"
                        @click="onCrop()"
                    >
                        កាត់
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-dialog max-width="500" v-model="previewDialog">
            <v-img
                :src="cropImage || blobURL || initUrl"
            />
        </v-dialog>
    </form>
</template>

<style scoped>

</style>
