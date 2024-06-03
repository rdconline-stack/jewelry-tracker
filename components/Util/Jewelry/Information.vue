<script setup lang="ts">
interface Props {
    item: any;
    width?: number;
    elevation?: number
}
defineProps<Props>()
</script>

<template>
    <v-card
        :width="width || 200"
        :elevation="elevation || 2"
        class="text-body-2 d-flex flex-row align-start ga-2 justify-start my-2 pa-2"
    >
        <div>
            <UtilImage
                :width="120"
                :height="80"
                :cover="true"
                :dialog="true"
                :src="item.avatarUrl"
            />
        </div>
        <div class="d-flex flex-column align-start ga-2 flex-fill">
            <div class="font-weight-bold text-indigo">{{ item.jewelryCode }} {{item.code}}</div>
            <div v-if="item.grade || item.size">កម្រិត &ទំហំ៖{{ item.grade }}-{{ item.size }}</div>
            <div>{{ $t('weightInit') }}៖ <b>{{ item.weightInit }}</b></div>
            <UtilMaterialView
                size="small"
                v-if="item.materialCode"
                :code="item.materialCode"
                :level="item.netLevel"
            />
        </div>
    </v-card>
</template>

<style scoped>

</style>