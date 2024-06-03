<script setup lang="ts">

const shareFilter = useState<any>('entryFilter', () => {
});
const filter = ref<any>({
    isClosed: false,
    categoryId: null,
    jewellerIds: null,
    search: null,
});
const entryLoading = useState('entryLoading', () => false);
const emit = defineEmits(['search']);
const onSearch = () => {
    shareFilter.value = {
        ...shareFilter.value,
        ...filter.value
    };
    emit('search', shareFilter.value);
}
const onReset = () => {
    filter.value = {
        isClosed: false,
        categoryId: null,
        jewellerIds: null,
        search: null,
    };
}
onMounted(() => {
    if(useRoute().query.search) {
        filter.value.search = useRoute().query.search;
        onSearch();
    }
})

</script>

<template>
    <div class="d-flex flex-row pa-2 py-3 ga-2 align-center">

        <v-checkbox
                density="compact"
                :label="$t('closeEntry')"
                v-model="filter.isClosed"
                hide-details
        ></v-checkbox>
        <v-sheet width="250">
            <LogicEntryCategory v-slot="{categories}">
                <v-select
                        variant="outlined"
                        density="comfortable"
                        hide-details
                        clearable
                        class="text-caption"
                        :label="$t('entryCategory')"
                        :items="categories"
                        v-model="filter.categoryId"
                        item-value="id"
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
            </LogicEntryCategory>
        </v-sheet>
        <v-sheet width="320">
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
                    @keydown.enter="onSearch"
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
        <v-btn icon="mdi-refresh" variant="text" color="warning" @click="onReset"></v-btn>

    </div>
</template>

<style scoped>

</style>