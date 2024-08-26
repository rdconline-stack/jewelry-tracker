<script setup lang="ts">
interface Props {
    width?: number,
    height?: number,
    size?: number | string,
    src?: string,
    aspectRatio?: number | string,
    cover?: boolean,
    dialog?: boolean
    border?: boolean,
}

const props = withDefaults(defineProps<Props>(), {
    width: 64,
    height: 64,
    size: 0,
    dialog: false,
    src: '',
    cover: true,
    aspectRatio: 1,
    border: true
});
const getSrc = computed(() => {
    if (dialogImg.value === true) {
        return useImageUrl(props.src, '', '');
    }
    return useImageUrl(props.src, props.width || props.size, props.height || props.size);
});
const fullView = () => {
    if (props.dialog && props.src) {
        dialogImg.value = true
    }
}
const dialogImg = ref(false);
</script>
<template>
    <v-hover v-slot="{ isHovering, props }">
        <v-card
            variant="text"
            :border="border"
            :width="size || width"
            :height="size || height"
            v-bind="props"
            @click="fullView"
        >
            <v-img
                :cover="cover"
                :aspect-ratio="aspectRatio"
                :src="getSrc || '/no-image.png'"
            >
                <template v-slot:placeholder>
                    <div class="d-flex align-center justify-center fill-height">
                        <v-progress-circular
                            color="grey-lighten-4"
                            indeterminate
                        ></v-progress-circular>
                    </div>
                </template>
                <div
                    v-if="isHovering"
                    style="height: 100%;"
                >
                    <slot name="hover"/>
                </div>
            </v-img>
        </v-card>
    </v-hover>
    <v-dialog
        v-if="dialog"
        v-model="dialogImg"
        width="auto"
    >
        <v-card min-width="850">
            <v-img
                :aspect-ratio="1"
                :src="getSrc"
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
    </v-dialog>
</template>


<style scoped>

</style>
