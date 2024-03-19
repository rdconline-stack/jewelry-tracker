
<template>
    <div>
        <Cropper
            v-if="img"
            class="cropper"
            :src="img"
            :stencil-props="aspect"
            @change="change"
        />
    </div>
</template>
<script>
import {Cropper} from 'vue-advanced-cropper';
import 'vue-advanced-cropper/dist/style.css';

export default {
    props: ['img', 'aspectRatio'],
    emits: ['crop'],
    methods: {
        change({coordinates, canvas}) {
            const image = new Image();
            image.src = canvas.toDataURL();
            this.$emit('crop', image);
        }
    },
    components: {Cropper},
    computed: {
        aspect() {
            return this.aspectRatio ? {aspectRatio: this.aspectRatio} : {};
        }
    }
}
</script>
