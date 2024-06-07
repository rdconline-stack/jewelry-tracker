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
    size: 0,
    dialog: false,
    src: '',
    cover: false,
    aspectRatio: 1,
    border: true
});
const getSrc = computed(() => {
    return useImageUrl(props.src, props.width || props.size || 0, props.height || props.size || 0);
});
</script>
<template>
    <v-dialog width="auto">
        <template v-slot:activator="{props}">
            <v-hover v-slot="{ isHovering }">
                <v-card
                    :border="border"
                    variant="text"
                    :width="width || size || 80"
                    :height="height || size || 80"
                    v-bind="props"
                >
                    <v-img
                        :cover="cover"
                        :aspect-ratio="aspectRatio"
                        :src="getSrc || '/no-image.png'"
                        v-bind="dialog ? props : ''"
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
        </template>
        <template #default="{ isActive }">

            <v-card width="850" v-if="src">
                <v-img
                    :aspect-ratio="1"
                    :src="getSrc || '/no-image.png'"
                >
                </v-img>
            </v-card>
        </template>
    </v-dialog>
</template>


<style scoped>

</style>
