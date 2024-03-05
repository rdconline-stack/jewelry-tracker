<script setup>

const emit = defineEmits(['search']);
defineProps({
    loading: Boolean
})
const jewelryTypes = useJewelry().types;
const categories = await useJewelry().categories();
const materials = await useMaterial().list();
const customerGroups = await useCustomer().groupList();
const serverFilter = ref({
    isManufacturing: null,
    search: null,
    materialCode: null,
    netLevel: null,
    customerGroup: null,
    isFinished: false,
    isLocked: false
});
const onSearch = () => {
    emit('search', serverFilter.value);
};
</script>

<template>
    <v-sheet class="d-flex flex-row align-center justify-space-around">
        <v-sheet width="150">
            <v-select
                    variant="outlined"
                    :label="$t('jewelryType')"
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
        <v-sheet width="150">
            <v-select
                    variant="outlined"
                    :label="$t('category')"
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
        <v-sheet width="140">
            <v-select
                    hide-details
                    variant="outlined"
                    density="compact"
                    :label="$t('material')"
                    :items="materials"
                    item-title="name"
                    item-value="code"
                    v-model="serverFilter.materialCode"
                    clearable=""
                    chips
            >
                <template #chip="{item}">
                    <v-chip>{{ item.value }}</v-chip>
                </template>
            </v-select>
        </v-sheet>
        <v-sheet width="100">
            <v-text-field
                    variant="outlined"
                    :label="$t('netLevel')"
                    placeholder="30, 50,....."
                    hide-details
                    density="compact"
                    @focusin="$event.target.select()"
                    v-model="serverFilter.netLevel"
            >
            </v-text-field>
        </v-sheet>
        <v-sheet width="150">
            <v-select
                    hide-details
                    variant="outlined"
                    density="compact"
                    :label="$t('customerGroup')"
                    :items="customerGroups"
                    item-title="code"
                    item-value="code"
                    v-model="serverFilter.customerGroup"
                    clearable=""
            >
                <template #chip="{item}">
                    <v-chip :color="item.raw.color">
                        {{ item.value }}
                    </v-chip>
                </template>
                <template #item="{item, props}">
                    <v-list-item v-bind="props" :class="`text-${item.raw.color}`"></v-list-item>
                </template>
            </v-select>
        </v-sheet>
        <v-sheet width="300">
            <v-text-field
                    variant="outlined"
                    :label="$t('search')"
                    placeholder="Code,....."
                    hide-details
                    density="compact"
                    clearable=""
                    v-model.trim="serverFilter.search"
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
