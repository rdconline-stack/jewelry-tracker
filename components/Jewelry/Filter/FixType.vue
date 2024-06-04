<script setup lang="ts">
import {useDebounceFn} from "@vueuse/core";
const emit = defineEmits(['filter'])
const filter = ref({
    isManufacturing: null,
    materialCode: null,
    netLevel: null,
    customerId: null,
    search: null,
})
const types = useJewelry().types;
const eventMaterialAndLevel = (event:any) => {
    filter.value.materialCode = event.materialCode.value;
    filter.value.netLevel = event.net.value;
}
const onFilter = () => {
    emit('filter', filter.value);
}
const throttleFilter = useDebounceFn(onFilter, 1000);
</script>

<template>
    <div class="d-flex flex-row ga-2">
        <v-sheet width="200">
            <v-select
                :label="$t('type')"
                variant="outlined"
                density="comfortable"
                hide-details
                clearable
                :items="types"
                v-model="filter.isManufacturing"
            ></v-select>
        </v-sheet>
        <v-sheet width="200">
            <UtilMaterialAndNetLevel
                :label="$t('materialAndNetPick')"
                :show-weight="false"
                @filter="eventMaterialAndLevel"
            />
        </v-sheet>
        <v-sheet width="250">
            <v-text-field
                :label="$t('customer')"
                variant="outlined"
                density="comfortable"
                prepend-inner-icon="mdi-account"
                hide-details
            ></v-text-field>
        </v-sheet>
        <v-sheet width="230">
            <v-text-field
                variant="outlined"
                :label="$t('search')"
                density="comfortable"
                clearable
                hide-details
                v-model="filter.search"
                @update:model-value="throttleFilter"
            ></v-text-field>
        </v-sheet>
        <v-btn
            variant="elevated"
            icon="mdi-magnify"
            @click="onFilter"
        ></v-btn>
    </div>
</template>

<style scoped>

</style>