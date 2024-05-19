<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    entryId: number
}

const prop = defineProps<Props>();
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
const entryCategoryMap = ref<any>({});
const materials = ref<any[]>([]);
const sliceIndex = ref(-1);
const inputWeightJeweller: any = ref(null);
const pickingItem = ref<any>({
    infoItem: {},
    id: null,
    weightInit: null,
    weightSpare: 0,
    weightJeweller: null,
    note: {
        description: null
    }
});
const pickDialog = ref(false);
const submit = ref<any>({
    photos: [],
    materialCode: null,
    netLevel: null,
    categoryId: null,
    jewellerIds: null,
});
provide('submitEntry', submit);
const entryDetails = inject('entryDetails');
const fetchDetail = async () => {
    loading.value = true;
    const data = await useEntry().findById({entryId: prop.item.id});
    if (data) {
        serverItem.value = data.map(d => {
            d.note = {description: ''}
            return d;
        });
        loading.value = false
    }
}
const isPicked = (event: any) => {
    return submit.value.details.some((element: any) => {
        return element.jewelryId === event.id;
    })
};
const packed = (item: any) => {
    let valid = true;
    if (entryCategoryMap.value[prop.type]?.isMaterialStrict) {
        valid = (
            (
                (!submit.value.materialCode || (submit.value.materialCode === item.materialCode)) &&
                (!submit.value.netLevel || (
                    (item.netLevel >= submit.value.netLevel - entryCategoryMap.value[prop.type].strictTolerant) &&
                    (item.netLevel <= submit.value.netLevel + entryCategoryMap.value[prop.type].strictTolerant)
                ))
            )
        );
    }
    return valid && !isPicked(item);
}
const onPick = (item: any, slice: number = -1) => {
    sliceIndex.value = slice;
    pickingItem.value = {...item};
    pickingItem.value.jewelryId = item.jewelryId || item.id;
    pickingItem.value.jewelryCode = item.jewelryCode || item.code;
    pickingItem.value.weightInit = item.weightInit;
    pickingItem.value.weightSpare = item.weightSpare || 0;
    pickingItem.value.weightJeweller = (item.weightJeweller || item.weightInit);
    pickingItem.value.note = {...(item.note || {})};
    pickDialog.value = true;
    setTimeout(() => {
        if (inputWeightJeweller.value) {
            inputWeightJeweller.value.focus();
        }
    }, 100);
}
const onAdd = () => {
    if (sliceIndex.value >= 0) {
        submit.value.details.splice(sliceIndex.value, 1, {...pickingItem.value})
    } else {
        if (submit.value.details.length === 0 && entryCategoryMap.value[prop.type].isMaterialStrict) {
            submit.value.materialCode = submit.value.materialCode || pickingItem.value.materialCode;
            submit.value.netLevel = submit.value.netLevel || pickingItem.value.netLevel;
        }
        submit.value.details.push({...pickingItem.value});
    }
}
onMounted(async () => {
    await fetchDetail();
    entryCategoryMap.value = (await useEntryCategory().map()).value;
    materials.value = (await useMaterial().list());
    // submit.value.details = serverItem.value;
    // submit.value.materialCode = prop.item.materialCode;
    // submit.value.netLevel = prop.item.netLevel;
    // submit.value.categoryId = prop.item.categoryId;
    // submit.value.jewellerIds = prop.item.jewellerIds;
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
                                @click="onPick(item)"
                                :disabled="!packed(item)"
                        ></v-btn>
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
                        @edit="onPick(submit.details[$event], $event)"
                >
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
        <v-dialog
                persistent
                width="auto"
                v-model="pickDialog"
        >
            <template v-slot:default="{isActive}">
                <v-card width="350">
                    <v-card-title
                            v-text="pickingItem.jewelryCode"
                            class="text-body-2"
                    ></v-card-title>
                    <v-divider></v-divider>
                    <v-card-text class="pa-4">
                        <v-row dense>
                            <v-col>
                                <v-text-field
                                        variant="outlined"
                                        density="compact"
                                        :label="$t('weightInit')"
                                        readonly
                                        :model-value="pickingItem.weightInit"
                                ></v-text-field>
                            </v-col>
                            <v-col>
                                <v-text-field
                                        variant="outlined"
                                        density="compact"
                                        :label="$t('weightSpare')"
                                        class="text-error font-weight-bold"
                                        :model-value="pickingItem.weightSpare || 0"
                                        readonly
                                ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-text-field
                                variant="outlined"
                                density="compact"
                                :label="$t('weightJeweller')"
                                hide-spin-buttons
                                ref="inputWeightJeweller"
                                type="number"
                                v-model.number="pickingItem.weightJeweller"
                                @update:model-value="pickingItem.weightSpare = pickingItem.weightInit - pickingItem.weightJeweller"
                                @focusin="$event.target.select()"
                        ></v-text-field>
                        <v-textarea
                                :label="$t('note')"
                                variant="outlined"
                                density="compact"
                                rows="2"
                                hide-details
                                v-model="pickingItem.note.description"
                        >

                        </v-textarea>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                        <v-btn
                                variant="text"
                                :text="$t('cancel')"
                                color="error"
                                @click="isActive.value = false;"
                        >
                        </v-btn>
                        <v-spacer></v-spacer>
                        <v-btn
                                variant="elevated"
                                :text="$t('addToList')"
                                color="indigo"
                                :disabled="pickingItem.weightJeweller <= 0 || pickingItem.weightJeweller > pickingItem.weightInit"
                                @click.once="() => {
                                    isActive.value = false;
                                    onAdd();
                                  }"
                        ></v-btn>
                    </v-card-actions>
                </v-card>
            </template>

        </v-dialog>
    </v-card>
</template>

<style scoped>

</style>