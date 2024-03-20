<script setup lang="ts">

const shareFilter = useState<any>('entryFilter', () => {
});
const entryCategories: Ref<any[]> = await useEntryCategory().list();
const filter = ref({
    categoryId: null,
    jewellerIds: null,
    search: null,
});
const entryLoading = useState('entryLoading', () => false);

const onSearch = () => {
    shareFilter.value = {
        ...shareFilter.value,
        ...filter.value
    };
}
defineExpose({
    onSearch
});
</script>

<template>
    <client-only>
        <div class="d-flex flex-row pa-3 align-center">
            <v-sheet width="220" class="mr-2">
                <v-select
                    variant="outlined"
                    density="comfortable"
                    :label="$t('entryCategory')"
                    v-model="filter.categoryId"
                    :items="entryCategories"
                    item-value="id"
                    hide-details
                    clearable
                >
                    <template #selection="{item}">
                        <v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
                        <span>&nbsp;{{ item.raw.title }}</span>
                    </template>
                    <template #item="{item, props}">
                        <v-list-item v-bind="props">
                            <template #prepend>
                                <v-icon :color="item.raw.color">{{ item.raw.icon }}</v-icon>
                            </template>
                            <template #title>
                                {{ item.raw.title }}
                            </template>
                        </v-list-item>
                    </template>
                </v-select>
            </v-sheet>
            <v-sheet width="320" class="mr-2">
                <UtilPickStaff
                    variant="multi"
                    filter-role="OFC"
                    :label="$t('jeweller')"
                    @selected="arg => {
                        filter.jewellerIds = arg;
                    }"
                    @clear="arg => {
                        filter.jewellerIds = null;
                    }"
                />
            </v-sheet>
            
            <v-sheet width="250">
                <v-text-field
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    :label="$t('search')"
                    v-model.trim="filter.search"
                    @keydown="onSearch"
                >
                    <template #append>
                        <v-btn
                            variant="flat"
                            icon="mdi-magnify"
                            @click="onSearch"
                            :loading="entryLoading"
                        ></v-btn>
                    </template>
                </v-text-field>
            </v-sheet>
        
        </div>
    </client-only>
</template>

<style scoped>

</style>