<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    item: any
}

const prop = defineProps<Props>();
const emit = defineEmits(['close']);
const headers = ref<Header[]>([
    {
        title: $t('index'),
        key: 'index',
        sortable: false
    },
    {
        title: $t('jewelryInfo'),
        key: 'info',
        align: 'center',
        width: 400,
    },
    {
        title: $t('action'),
        key: 'action',
        align: 'end',
        sortable: false
    },
])
const serverItem = ref<any[]>();
const loading = ref(false);
const entryCategoryMap = await useEntryCategory().map();
const materials = await useMaterial().list();
const submit = ref<any>({
    photos: [],
    details: [],
    materialCode: null,
    netLevel: null,
    categoryId: null,
    jewellerIds: null,
});
provide('submitEntry', submit);
const fetchDetail = async () => {
    loading.value = true;
    const data = await useEntry().detail({entryId: prop.item.id});
    if (data) {
        serverItem.value = data.map(d => {
            d.note = {description: ''}
            return d;
        });
        loading.value = false
    }
}
onMounted(async () => {
    await fetchDetail();
    submit.value.details = serverItem.value;
    submit.value.materialCode = prop.item.materialCode;
    submit.value.netLevel = prop.item.netLevel;
    submit.value.categoryId = prop.item.categoryId;
    submit.value.jewellerIds = prop.item.jewellerIds;
    console.log(submit.value)
})
</script>

<template>
    <v-card>
        <v-toolbar
                density="compact"
                elevation="2"
                :color="entryCategoryMap[prop.item?.categoryId]?.color"
        >
            <v-toolbar-title class="text-body-1 font-weight-bold">
                {{ `${$t('jewelryUpsert')} ${entryCategoryMap[prop.item?.categoryId]?.title}` }}
                <v-icon>{{ entryCategoryMap[prop.item?.categoryId]?.icon }}</v-icon>
            </v-toolbar-title>
            <v-spacer></v-spacer>
            <v-toolbar-items>
                <template v-if="entryCategoryMap[prop.item?.categoryId]?.isMaterialStrict">
                    <v-sheet width="150" class="bg-transparent">
                        <v-select
                                :items="materials"
                                :label="$t('material')"
                                item-value="code"
                                item-title="name"
                                :model-value="prop.item?.materialCode"
                                readonly=""
                                density="comfortable"
                                hide-details
                        />
                    </v-sheet>
                    <v-sheet width="200" class="bg-transparent">
                        <v-select
                                :items="[]"
                                :label="$t('netLevel')"
                                :model-value="prop.item?.netLevel"
                                readonly=""
                                density="comfortable"
                                hide-details
                        >
                            <template #append-inner>
                                %
                            </template>
                            <template #append>
                                +/-{{ entryCategoryMap[prop.item?.categoryId]?.strictTolerant }}%
                            </template>
                        </v-select>
                    </v-sheet>
                    <v-list-item
                            :title="$t('materialStrict')"
                    ></v-list-item>
                </template>
            </v-toolbar-items>
        </v-toolbar>
        <v-divider></v-divider>
        <v-card-text class="pa-0 d-flex flex-row">
            <div class="flex-fill px-1">
                <JewelryTableAvailable
                        ref="availableRef"
                        :height="600"
                >
                    <template #action="{item}">
                        <v-btn
                                variant="flat"
                                :text="$t('choose')"
                                color="indigo"
                                append-icon="mdi-text-box-plus-outline"
                        ></v-btn>
<!--                                :disabled="!packed(item)"-->
<!--                                @click="onPick(item)"-->
                    </template>
                </JewelryTableAvailable>
            </div>
            <v-sheet width="1000" border class="ma-2" >
<!--                <v-data-table-virtual-->
<!--                        :headers="headers"-->
<!--                        :items="serverItem"-->
<!--                        :loading="loading"-->
<!--                        hover-->
<!--                        height="500"-->
<!--                >-->
<!--&lt;!&ndash;                    <template #top>&ndash;&gt;-->
<!--&lt;!&ndash;                        <v-sheet class="pa-2">&ndash;&gt;-->
<!--&lt;!&ndash;                            <v-btn&ndash;&gt;-->
<!--&lt;!&ndash;                                    variant="elevated"&ndash;&gt;-->
<!--&lt;!&ndash;                                    elevation="5"&ndash;&gt;-->
<!--&lt;!&ndash;                                    size="large"&ndash;&gt;-->
<!--&lt;!&ndash;                                    :text="$t('add')"&ndash;&gt;-->
<!--&lt;!&ndash;                                    append-icon="mdi-plus"&ndash;&gt;-->
<!--&lt;!&ndash;                                    block&ndash;&gt;-->
<!--&lt;!&ndash;                            ></v-btn>&ndash;&gt;-->
<!--&lt;!&ndash;                        </v-sheet>&ndash;&gt;-->
<!--&lt;!&ndash;                        <v-divider></v-divider>&ndash;&gt;-->
<!--&lt;!&ndash;                    </template>&ndash;&gt;-->
<!--                    <template #no-data>-->
<!--                        <span class="font-weight-bold text-error">{{ $t('noData') }}</span>-->
<!--                    </template>-->
<!--                    <template #loading>-->
<!--                        <v-skeleton-loader-->
<!--                                type="table-row@2"-->
<!--                        ></v-skeleton-loader>-->
<!--                    </template>-->
<!--                    <template #item.index="{index}">-->
<!--                        {{ index + 1 }}.-->
<!--                    </template>-->
<!--                    <template #item.info="{item}">-->
<!--                        <v-card elevation="5"-->
<!--                                class="text-body-2 d-flex flex-row align-start ga-2 justify-start my-2 pa-2">-->
<!--                            <div>-->
<!--                                <UtilImage-->
<!--                                        width="130"-->
<!--                                        :cover="true"-->
<!--                                        :dialog="true"-->
<!--                                        :src="item.photoUrls"-->
<!--                                />-->
<!--                            </div>-->
<!--                            <div class="d-flex flex-column align-start ga-2 flex-fill">-->
<!--                                <div class="font-weight-bold text-indigo">{{ item.jewelryCode }}</div>-->
<!--                                <div v-if="item.grade || item.size">កម្រិត &ទំហំ៖{{ item.grade }}-{{ item.size }}</div>-->
<!--                                <div>ទម្ងន់ដើម៖ <b>{{ item.weightInit }}</b></div>-->
<!--                                <div>ទម្ងន់អោយជាង៖ <b>{{ item.weightJeweller }}</b></div>-->
<!--                            </div>-->
<!--                        </v-card>-->
<!--                    </template>-->
<!--                </v-data-table-virtual>-->
                <JewelryTablePicked
                >
<!--                        @edit="onPick(submit.details[$event], $event)"-->
                    <template #action="{item}">
                        <v-btn icon="mdi-delete" variant="text" v-if="item.entryId"></v-btn>
                        <template v-else>
                            <v-btn icon="mdi-floppy" variant="text" color="secondary"></v-btn>
                            <v-btn
                                    icon="mdi-close-circle-outline"
                                    variant="text"
                                    density="comfortable"
                                    color="error"
                            >
                            </v-btn>
                        </template>
                    </template>
                    <template #bottom>
                        <v-divider></v-divider>
                        <div class="d-flex flex-row align-center pa-3">

                        </div>
                    </template>
                </JewelryTablePicked>
            </v-sheet>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                    :text="$t('close')"
                    variant="tonal"
                    @click="emit('close')"
            >
            </v-btn>
            <v-spacer></v-spacer>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>