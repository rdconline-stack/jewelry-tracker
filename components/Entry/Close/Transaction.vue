<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    height?: number;
    id?: any;
}

const props = defineProps<Props>();
onMounted(async () => {
    await getDetail();
})
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        sortable: false,
        width: 20
    },
    {
        title: $t('type'),
        align: 'start',
        key: 'type',
        sortable: false
    },
    {
        title: $t('updatedBy'),
        align: 'start',
        key: 'updatedByProfile',
        sortable: false
    },
    {
        title: $t('updatedAt'),
        align: 'start',
        key: 'updatedAt',
        sortable: false
    },
    {
        title: $t('jewelryInfo'),
        align: 'start',
        key: 'jewelryInfo',
        sortable: false
    },
    {
        title: $t('early'),
        align: 'end',
        key: 'early',
        sortable: false
    },
    {
        title: $t('change'),
        align: 'end',
        key: 'changes',
        sortable: false
    },
]);
const items = ref<any[]>();
const loading = ref(false);
const entryDetailState = useState<any[]>('entryDetailState');
const getDetail = async () => {
    loading.value = true
    const data = await useEntry().entryNotes({entryId: props.id});
    if (data) {
        items.value = data;
        loading.value = false;
        items.value = items.value?.filter(arr => {
                return arr && arr.label;
            }
        );
    }
}
const findEntryDetail = (jewelryId: number) => {
    if (entryDetailState.value) {
        return entryDetailState.value.find((d) => d.jewelryId === jewelryId) || {};
    }
    return {};
}
</script>

<template>
    <v-data-table-virtual
        :height="height ? $vuetify.display.height - height : 600"
        :items="items"
        :headers="headers"
        :loading="loading"
        fixed-header
        hover
    >
        <template #top>
            <div class="d-flex flex-row justify-end pa-2">
                <v-sheet width="200">
                    <v-select
                        density="compact"
                        :label="$t('type')"
                        hide-details
                        prepend-inner-icon="mdi-arrow-split-horizontal"
                        variant="outlined"
                    ></v-select>
                </v-sheet>
            </div>
            <v-divider></v-divider>
        </template>
        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.type="{item}">
            <v-chip
                size="small"
                class="text-uppercase"
                label
            >{{ item.label }}
            </v-chip>
        </template>
        <template #item.updatedByProfile="{value}">
            <UtilUser
                class="my-1"
                :first-name="value.firstname"
                :last-name="value.lastname"
                :avatar-url="value.coverbackground"
            />
        </template>
        <template #item.updatedAt="{value}">
            <UtilDateView
                class="text-caption"
                :date="value"
                format="DD/MM/YYYY hh:mm"
                :show-day="true"
            />
        </template>
        <template #item.jewelryInfo="{item}">
            <div v-if="item.jewelryId">
                <div class="font-weight-bold text-caption">{{ findEntryDetail(item.jewelryId).jewelryCode }}</div>
                <UtilMaterialView
                    size="small"
                    :code="findEntryDetail(item.jewelryId).materialCode"
                    :level="findEntryDetail(item.jewelryId).netLevel"
                />
            </div>
        </template>
        <template #item.initPhotoUrl="{value}">
            <div class="d-flex align-center justify-center">
                <UtilImage
                    :src="value"
                    :cover="true"
                    :dialog="true"
                    :width="50"
                    :height="50"
                />
            </div>
        </template>
        <template #no-data>
            <span>{{ $t('noData') }}</span>
        </template>
        <template #loading>
            <v-skeleton-loader
                type="list-item-two-line@2"
            ></v-skeleton-loader>
        </template>
    </v-data-table-virtual>
</template>

<style scoped>

</style>