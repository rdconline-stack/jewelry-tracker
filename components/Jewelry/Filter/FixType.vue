<script setup lang="ts">
import {netLevels} from "~/types/util";

const filter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
})
const types = useJewelry().types;
const loading = ref(false);
const materialList = await useMaterial().list();
const levels = netLevels;
const jewelryFilter = useState<any>('jewelryFilter', () => {});
const onFilter = () => {
    loading.value = true;
    
    setInterval(() => {
        loading.value = false;
    }, 700)
    jewelryFilter.value = {
        ...jewelryFilter.value,
        ...filter.value,
    }
}
</script>

<template>
    <div class="d-flex flex-row ga-3">
        <v-sheet width="200">
            <v-select
                variant="outlined"
                label="ប្រភេទគ្រឿង"
                density="comfortable"
                hide-details
                clearable
                :items="types"
                v-model="filter.isManufacturing"
            ></v-select>
        </v-sheet>
        <v-sheet width="200">
            <v-select
                variant="outlined"
                label="លោហះធាតុ"
                density="comfortable"
                clearable
                hide-details
                item-value="code"
                v-model="filter.materialCode"
                :items="materialList"
            ></v-select>
        </v-sheet>
        <v-sheet width="150">
            <v-select
                variant="outlined"
                label="កម្រិតលោហះ"
                density="comfortable"
                hide-details
                clearable
                v-model="filter.netLevel"
                :items="levels"
            >
                <template #append-inner>
                    <span>%</span>
                </template>
            </v-select>
        </v-sheet>
        <v-sheet width="200">
            <v-text-field
                variant="outlined"
                label="Search"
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
            :loading="loading"
            @click="onFilter"
        ></v-btn>
    </div>
</template>

<style scoped>

</style>