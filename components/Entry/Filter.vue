<script setup lang="ts">
import {useDebounceFn} from "@vueuse/core";

const filter = inject<any>('entryFilter');

const entryLoading = useState('entryLoading', () => false);
const filterStatus = ref();
const emit = defineEmits(['search']);
const onSearch = () => {
    emit('search', filter.value);
}
const onReset = () => {
    filter.value = {
        isClosed: false,
        categoryId: null,
        jewellerIds: null,
        search: null,
        searchBy: 'multi',
        materialCode: null,
        netLevel: null,
        weight: null,
        onlyMe: true,
        startDate: null,
        endDate: null
    };
    filterStatus.value = null;
    onSearch()
}
const searchProps = [{value: 'multi', title: $t('multi')},{value: 'entry', title: $t('entry')}];

const debounceFetch = useDebounceFn(onSearch, 2000)
onMounted(() => {
    if (useRoute().query.search) {
        filter.value.search = useRoute().query.search;
        onSearch();
    }
})

</script>

<template>
    <div>

    </div>
    <div class="d-flex flex-row pa-3 ga-2 align-center">
        <v-checkbox v-model="filter.onlyMe" :label="$t('myEntry')" hide-details/>
        <v-sheet width="190" class="bg-transparent">
            <LogicEntryStatuses v-slot="{statuses}">
                <v-select
                    variant="outlined"
                    density="comfortable"
                    :label="$t('status')"
                    :items="statuses"
                    item-value="filter"
                    v-model="filterStatus"
                    hide-details
                    @update:modelValue="(arg) => {
                            filter = {
                                ...filter,
                                ...(arg || {})
                            }
                        }"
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
            </LogicEntryStatuses>
        </v-sheet>

        <v-sheet class="bg-transparent">
            <UtilDateRange
                :width="300"
                @select="args => {
                    filter.startDate = args.start;
                    filter.endDate = args.end;
                }"
            />
        </v-sheet>
        <v-sheet width="310" class="bg-transparent">
            <UtilPickStaff
                variant="multi"
                :label="$t('jeweller')"
                @selected="arg => {
                        filter.jewellerIds = arg;
                    }"
                @clear="() => {
                        filter.jewellerIds = null;
                    }"
            />
        </v-sheet>
        <v-sheet width="180" class="bg-transparent">
            <UtilMaterialAndNetLevel
                :show-weight="false"
                :label="$t('material')"
                v-model:net-level="filter.netLevel"
                v-model:material-code="filter.materialCode"
            />
        </v-sheet>
        <v-sheet width="500" class="bg-transparent">
            <v-text-field
                variant="filled"
                density="comfortable"
                hide-details
                :label="$t('search')"
                @update:model-value="debounceFetch"
                v-model.lazy="filter.search"
            >
                <template #prepend>
                    <v-sheet width="140" class="mr-n4 elevation-0">
                        <v-select
                            :items="searchProps"
                            v-model="filter.searchBy"
                            variant="solo-filled"
                            hide-details
                        ></v-select>
                    </v-sheet>
                </template>
                <template #append>
                    <v-btn
                        :disabled="entryLoading"
                        variant="flat"
                        color="primary"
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