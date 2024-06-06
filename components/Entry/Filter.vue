<script setup lang="ts">
import {useDebounceFn} from "@vueuse/core";
const filter = inject('entryFilter');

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
        materialCode: null,
        netLevel: null,
        weight: null
    };
    filterStatus.value = null;
}

const debounceFetch = useDebounceFn(onSearch, 2000)
onMounted(() => {
    if(useRoute().query.search) {
        filter.value.search = useRoute().query.search;
        onSearch();
    }
})

</script>

<template>
    <div class="d-flex flex-row pa-2 py-3 ga-2 align-center">

        <v-sheet width="200" class="bg-transparent">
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
            <v-sheet width="250" class="bg-transparent">
            <LogicEntryCategory v-slot="{categories}">
                <v-select
                        variant="outlined"
                        density="comfortable"
                        hide-details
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
        <v-sheet width="320" class="bg-transparent">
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
        <v-sheet width="250" class="bg-transparent">
            <UtilMaterialAndNetLevel
                    :show-weight="false"
                    :label="$t('materialAndNetPick')"
                    v-model:net-level="filter.netLevel"
                    v-model:material-code="filter.materialCode"
            />
        </v-sheet>
        <v-sheet width="300" class="bg-transparent">
            <v-text-field
                    variant="outlined"
                    density="comfortable"
                    hide-details
                    :label="$t('search')"
                    @update:model-value="debounceFetch"
                    v-model="filter.search"
            >
                <template #append>
                    <v-btn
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