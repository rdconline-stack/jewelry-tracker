<script setup lang="ts">
import {netLevels} from "~/types/util";

const prop = defineProps(['categoryId'])

const categoryMap = ref<any>({});
const materials = ref<any[]>([]);
const levels: any[] = netLevels;
const submit = ref<any>({
    photos: [],
    details: [],
    materialCode: null,
    netLevel: null,
    categoryId: null,
    jewellerIds: null,
});
const availableRef = ref();
provide('submitEntry', submit);


onMounted(async () => {
    categoryMap.value = (await useEntryCategory().map()).value;
    materials.value = (await useMaterial().list()).value;
    // await getCountEntryByJewellerId();
})
</script>

<template>

    <v-alert v-else color="accent" class="text-center">
        <h4>{{$t('noData')}}</h4>
    </v-alert>
</template>

<style scoped>

</style>