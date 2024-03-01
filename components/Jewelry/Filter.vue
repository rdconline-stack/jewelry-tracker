
<script setup>

const emit = defineEmits(['search']);
defineProps({
    loading: Boolean
})
const jewelryTypes = useJewelry().types;
const categories = await useJewelry().categories();
const serverFilter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
    customerGroup: null,
    isFinished: false
});
const onSearch = () => {
    emit('search', serverFilter.value);
};
</script>

<template>
    <v-sheet class="d-flex flex-row align-center pa-2">
        <v-sheet width="150" class="mr-2">
            <v-select
                    variant="outlined"
                    :label="$text('jewelryType')"
                    chips
                    hide-details
                    density="compact"
                    :items="jewelryTypes"
                    item-title="title"
                    item-value="value"
                    v-model="serverFilter.isManufacturing"
                    class="text-caption font-weight-bold"
            >

            </v-select>
        </v-sheet>
        <v-sheet width="150" class="mr-2">
            <v-select
                    variant="outlined"
                    :label="$text('category')"
                    chips
                    hide-details
                    density="compact"
                    :items="categories"
                    item-title="title"
                    item-value="id"
                    v-model="serverFilter.categoryId"
                    class="text-caption font-weight-bold"
            >

            </v-select>
        </v-sheet>
        <v-sheet width="300" class="mr-2">
            <v-text-field
                    variant="outlined"
                    :label="$text('search')"
                    placeholder="Code,....."
                    hide-details
                    density="compact"
                    clearable=""
                    v-model="serverFilter.search"
            >
            </v-text-field>
        </v-sheet>
        <v-btn
                variant="flat"
                icon="mdi-magnify"
                :loading="loading"
                @click.exact="onSearch"
        >
        </v-btn>
    </v-sheet>
</template>
