<script setup lang="ts">
const filter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
})
const types = useJewelry().types;
const loading = ref(false);
const jewelryFilter = useState<any>('jewelryFilter', () => {
});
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
    <div class="d-flex flex-row">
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
        <v-sheet width="200" class="mx-2">
            <v-text-field
                variant="outlined"
                label="Search"
                density="comfortable"
                clearable
                hide-details
                v-model="filter.search"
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