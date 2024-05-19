<script setup lang="ts">
interface Props {
    width?: number,
    height?: number,
    src?: Array<string> | string,
}

const props = withDefaults(defineProps<Props>(), {
    width: 80,
    height: 80,
});
const srcArray = computed(() => {
    if (!props.src) {
        return [];
    }
    let imageArray = [];
    if (Array.isArray(props.src)) {
        imageArray = props.src.filter((s: string) => s);
    } else {
        imageArray = props.src.split(';').filter((s: string) => s)
    }
    return imageArray;
})
</script>

<template>
    <v-dialog width="auto">
        <template v-slot:activator="{props}">
            <v-card
                    :width="<number>width"
                    :height="<number>height"
                    v-bind="props"
            >
                <UtilImage
                        aspect-ratio="1"
                        cover=""
                        :width="width"
                        :height="height"
                        :src="srcArray[0]"
                ></UtilImage>
            </v-card>
        </template>
        <template #default="{isActive}">
            <v-card width="900">
                <v-carousel>
                    <template v-for="s in srcArray">
                        <v-carousel-item
                                :src="useImageUrl(s, 0, 0)"
                                :lazy-src="useImageUrl(s, <number>width, <number>height)"
                        ></v-carousel-item>
                    </template>
                </v-carousel>
            </v-card>
        </template>
    </v-dialog>
</template>

<style scoped>

</style>