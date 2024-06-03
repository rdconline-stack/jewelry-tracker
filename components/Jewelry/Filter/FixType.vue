<script setup lang="ts">

const filter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
    isFinished: false,
    isComplement: true
})
const types = useJewelry().types;
const jewelryFilter = useState<any>('jewelryFilter', () => {});
const eventMaterialAndLevel = (event:any) => {
    filter.value.materialCode = event.materialCode.value;
    filter.value.netLevel = event.net.value;
}
const onFilter = () => {
    jewelryFilter.value = {
        ...jewelryFilter.value,
        ...filter.value,
    };
}
</script>

<template>
    <div class="d-flex flex-row ga-3">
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
        <v-sheet width="230">
            <v-text-field
                variant="outlined"
                :label="$t('search')"
                density="comfortable"
                clearable
                hide-details
                v-model="filter.search"
                @keydown.enter="onFilter"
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