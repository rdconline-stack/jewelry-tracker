<script setup>
const props = defineProps(['width', 'height', 'initView', 'crop']);
const emit = defineEmits(['uploaded']);
const previewImg = ref('');
const uploadedName = ref('');
const onPreview = (img) => {
    previewImg.value = img;
};
const onUploaded = (imgUrl) => {
    uploadedName.value = imgUrl;
    emit('uploaded', imgUrl);
};
</script>

<template>
    <v-hover v-slot="{ isHovering, props }">
        <v-card
                :width="width || 200"
                :height="height || 150"
                elevation="0"
                border
                :color="uploadedName ? 'success': 'primary'"
                variant="outlined"
                v-bind="props"
                :class="{ 'on-hover': isHovering }"
        >
            <v-img :src="previewImg || initView || '/no_image.svg'">
                <v-expand-transition>
                    <v-sheet
                            :width="width || 200"
                            :height="height || 150"
                            color="transparent"
                            class="d-flex justify-center align-center"
                    >
                        <UtilUpload
                                :hide-button="!isHovering"
                                @preview="onPreview($event)"
                                @uploaded="onUploaded($event)"
                                :crop="!!crop"
                        />
                    </v-sheet>
                </v-expand-transition>
                <template #placeholder>
                    <div class="d-flex align-center justify-center fill-height">
                        <v-progress-circular
                                color="grey-lighten-4"
                                indeterminate
                        ></v-progress-circular>
                    </div>
                </template>
            </v-img>
        </v-card>
    </v-hover>
</template>

<style scoped>
.v-card {
    transition: opacity .4s ease-in-out;
}

.v-card:not(.on-hover) {
    opacity: 0.8;
}

</style>
