<script setup lang="ts">
import type {ReportState} from "~/types/report";

const prop = defineProps<{
    state: ReportState,
    filterObject: any
}>()
const emit = defineEmits(['close']);
const entryCategories = ref<any[]>();
const holders = ref<any[]>();
const materialCodes = ref<any[]>();
const filter = ref<any>({
    search: null,
    createdBys: [],
    jewellerIds: [],
    entryCategoryIds: [],
    materialCode: null,
    minNetLevel: null,
    maxNetLevel: null,
});
const levels = ref([0, 100])
const onFilter = () => {
    filter.value.minNetLevel = levels.value[0]
    filter.value.maxNetLevel = levels.value[1]
    emit('close', toRaw(filter.value))
}
onMounted(async () => {
    entryCategories.value = (await useEntryCategory().list()).value;
    holders.value = (await useMaterial().listHolder()).value;
    materialCodes.value = (await useMaterial().list()).value;
    filter.value = Object.assign(filter.value, prop.filterObject);
    if (prop.filterObject.minNetLevel) {
        levels.value[0] = prop.filterObject.minNetLevel;
        levels.value[1] = prop.filterObject.maxNetLevel;
    }
})
</script>

<template>
    <v-card min-width="350" min-height="400" width="300">
        <v-card-title class="text-body-2 font-weight-bold d-flex align-center ga-2 pa-3">
            <v-icon>mdi-filter</v-icon>
            <span>{{ $t('filter') }}</span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-text-field
                placeholder="លេខបញ្ជី, គ្រឿង......"
                variant="outlined"
                :label="$t('search')"
                v-model="filter.search"
            />
            <v-select
                chips
                variant="outlined"
                multiple
                item-value="id"
                :items="entryCategories"
                :label="$t('entry') + $t('type')"
                v-model="filter.entryCategoryIds"
                clearable
            />
            <v-select
                :label="$t('material')"
                variant="outlined"
                :items="materialCodes"
                item-value="code"
                item-title="name"
                clearable
                v-model="filter.materialCode"
            ></v-select>
            <div class="pt-4 d-flex flex-row ga-3">
                <div>{{ $t('netLevel') }}:</div>
                <v-range-slider
                    :step="5"
                    thumb-label="always"
                    v-model="levels"
                ></v-range-slider>
            </div>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                @click="emit('close', null)"
                :text="$t('close')"
            >
            </v-btn>

            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                color="primary"
                :text="$t('filter')"
                @click="onFilter"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>