<script setup lang="ts">
definePageMeta({
    layout: false,
})
const availableRef = ref();
const entryDetails = ref<any[]>([]);
const entryFormData = ref<any>({
    photos: [],
    details: [],
    materialCode: null,
    netLevel: null,
    categoryId: null,
    jewellerIds: null,
    remark: null,
    description: ''
});
const entryCategory = computed(() => {
    const map = useState<any>('entryCategoryMap')?.value;
    return entryFormData.value.categoryId && map? map[entryFormData.value.categoryId] : {};
});

provide('entryFormData', entryFormData);
provide('entryDetails', entryDetails);
provide('entryCategory', entryCategory);

/*
    UTILITY ACTION DATA
 */
const pickDialog = ref(false);

const loading = ref(false);

const pickingItem = ref<any>({
    infoItem: {},
    id: null,
    weightInit: null,
    weightSpare: 0,
    weightJeweller: null,
    weightUpdate: null,
    weightNetUpdate: null,
    note: {
        description: null
    }
});
const onPickItem = (item: any) => {
    pickingItem.value.infoItem = item;
    pickingItem.value.jewelryId = item.id;
    pickingItem.value.weightInit = item.initWeight;
    pickingItem.value.weightSpare = 0;
    pickingItem.value.weightJeweller = pickingItem.value.weightInit;
    pickingItem.value.weightUpdate = (item.updatedWeight || item.initWeight);
    pickingItem.value.weightNetUpdate = (item.updatedWeight || item.initWeight);
    entryFormData.value.materialCode = pickingItem.value.materialCode;
    entryFormData.value.netLevel = pickingItem.value.netLevel;
    entryDetails.value.push({...pickingItem.value});
    pickDialog.value = true;
}
const weightRules = [
    (value: number) => !!value || 'ត្រូវការបញ្ចូលទម្ងន់!⚠',
    (value: number) => value >= 0 || `ទម្ងន់មិនអាចតូចជាង ០ ⚠`
];
const onWeightUpdateChange = (weightUpdate: number, isWeightNetUpdate: boolean) => {
    if(isWeightNetUpdate) {
        pickingItem.value.weightNetUpdate = weightUpdate;
    }
}
const onSubmit = async () => {
    loading.value = true;
    const submitData = {
        categoryId: entryFormData.value.categoryId,
        jewellerIds: entryFormData.value.jewellerIds,
        photoUrls: entryFormData.value.photos.map((ph: any) => ph).join(';'),
        materialCode: entryFormData.value.materialCode,
        netLevel: entryFormData.value.netLevel,
        description: entryFormData.value.description,
        autoClose: true,
        details: [
            {
                jewelryId: pickingItem.value.jewelryId,
                weightInit: pickingItem.value.weightInit,
                weightJeweller: pickingItem.value.weightJeweller,
                weightSpare: pickingItem.value.weightSpare,
                weightUpdate: pickingItem.value.weightUpdate,
                weightNetUpdate: pickingItem.value.weightNetUpdate,
                note: pickingItem.value.note
            }
        ]};
    const res = await useEntry().add(submitData);
    loading.value = false
    if (res) {
        pickDialog.value = false;
        availableRef.value.onFetchData({});
    }
}
onMounted(() => {
    useEntryCategory().list();
})
onUpdated(() => {
    useStaff().list()
})
</script>

<template>
    <suspense>
        <v-card>
            <v-toolbar
                density="compact"
                elevation="2"
            >
                <v-btn
                    icon="mdi-arrow-left"
                    dark
                    to="/entry"
                >
                </v-btn>
                <v-toolbar-title class="text-body-1 font-weight-bold">
                    {{ $t('fastEntry') }}
                    <v-icon color="purple">mdi-flash</v-icon>
                </v-toolbar-title>
                <v-spacer></v-spacer>
                <v-toolbar-items>
                    <v-sheet width="400" class="bg-transparent">
                        <LogicEntryCategory #="{categories}">
                            <v-select
                                variant="filled"
                                density="comfortable"
                                :items="categories"
                                item-value="id"
                                v-model="entryFormData.categoryId"
                                hide-details
                            >
                                <template #prepend>
                                    {{ $t('entryCategory') }}
                                </template>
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

                </v-toolbar-items>
            </v-toolbar>

            <div>
                <div class="flex-fill px-1">
                    <JewelryTableAvailable
                        ref="availableRef"
                    >
                        <template #action="{item}">
                            <v-btn
                                variant="flat"
                                color="indigo"
                                append-icon="mdi-text-box-plus-outline"
                                :text="$t('choose')"
                                :disabled="!entryFormData.categoryId"
                                @click="onPickItem(item)"
                            ></v-btn>
                        </template>
                    </JewelryTableAvailable>
                </div>

            </div>
        </v-card>
        <template #fallback>
            Loading...
        </template>
    </suspense>
    <v-dialog
        persistent
        width="auto"
        v-model="pickDialog"
        no-click-animation
    >
        <v-card>
            <v-card-title>{{pickingItem?.infoItem?.code}}</v-card-title>
            <div class="pa-5">
                <div class="d-flex justify-space-between ga-2">
                    <v-sheet width="300">
                        <v-text-field
                            style="width: 100%"
                            variant="filled"
                            :label="$t('weightJeweller')"
                            class="font-weight-bold text-body-1"
                            readonly
                            :model-value="pickingItem.weightInit"
                        ></v-text-field>
                        <v-textarea
                            v-model="entryFormData.remark"
                            :label="$t('remark')"
                            rows="2"
                            density="comfortable"
                            variant="outlined"
                            hide-details
                        />
                    </v-sheet>
                    <UtilImage :dialog="true" :src="pickingItem?.infoItem?.avatarUrl" :width="200" :height="150"/>
                </div>
                <LogicEntryCategory :id="entryFormData?.entryCategoryId" #="{isWeightNetUpdate}">
                    <div class="d-flex justify-space-between ga-5 pt-5">
                        <v-text-field
                            :label="$t('weightReturnFromJeweller')"
                            class="font-weight-bold"
                            reverse
                            variant="outlined"
                            type="number"
                            hide-spin-buttons
                            @focusin="$event.target.select()"
                            :rules="weightRules"
                            v-model="pickingItem.weightUpdate "
                            @update:model-value="onWeightUpdateChange($event, isWeightNetUpdate)"
                        >
                        </v-text-field>
                        <v-text-field
                            :label="$t('netWeight')"
                            class="font-weight-bold"
                            reverse
                            variant="outlined"
                            type="number"
                            hide-spin-buttons
                            @focusin="$event.target.select()"
                            :rules="weightRules"
                            v-model="pickingItem.weightNetUpdate "
                            :readonly="isWeightNetUpdate"
                        >
                        </v-text-field>

                    </div>
                </LogicEntryCategory>
                <UtilPickStaff
                    class="mb-3 mt-2"
                    variant="multi"
                    :label="$t('jewellerPicked')"
                    @clear="entryFormData.jewellerIds = null"
                >
<!--                    @selected="updateSelectJewellers"-->
<!--                    <template #info="{item}">-->
<!--                        <div v-if="mapCountEntry[item.id]>0">-->
<!--                            <v-icon>mdi-note-alert</v-icon>-->
<!--                            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>-->
<!--                        </div>-->
<!--                    </template>-->
                </UtilPickStaff>
                <v-divider></v-divider>
                <UtilUploadMulti
                    :no-select="true"
                    @update:uploaded="entryFormData.photos.push($event)"
                    @update:remove="(arg) => {
                        entryFormData.photos.splice(entryFormData.photos.indexOf(arg), 1)
                    }"
                />
            </div>
            <v-card-actions>
                <v-btn
                    color="error"
                    :text="$t('cancel')"
                    @click="pickDialog = false">
                </v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    variant="flat"
                    :disabled="!pickingItem.weightUpdate"
                    :loading="loading"
                    @click="onSubmit"
                >{{ $t('submit') }}
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

</template>


<style scoped>

</style>