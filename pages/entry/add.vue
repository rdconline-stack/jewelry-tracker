<script setup lang="ts">
definePageMeta({
    layout: false,
    validate: async (route) => {
        return typeof route.query.categoryId === 'string' && /^\d+$/.test(route.query.categoryId)
    }
})
/*
    DATA DECLARATION
 */
const categoryIdQuery = useRoute().query.categoryId;
const categoryId = computed(() => parseInt(<string>useRoute().query.categoryId));
const entryCategory = (await useEntryCategory().map()).value[categoryIdQuery];
const entryDetails = ref<any[]>([]);
const entryFormData = ref<any>({
    photos: [],
    details: [],
    materialCode: null,
    netLevel: null,
    categoryId: entryCategory.id,
    jewellerIds: null,
    remark: null,
    description: ''
});
provide('entryFormData', entryFormData);
provide('entryDetails', entryDetails);
provide('entryCategory', entryCategory);
/*
    UTILITY ACTION DATA
 */
const pickDialog = ref(false);

const loading = ref(false);
const sliceIndex = ref(-1);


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
const onPickItem = (item: any, slice: number = -1) => {
    sliceIndex.value = slice;
    pickingItem.value = {...item};
    pickingItem.value.jewelryId = item.jewelryId || item.id;
    pickingItem.value.jewelryCode = item.jewelryCode || item.code;
    pickingItem.value.weightInit = (item.weightInit || item.initWeight);
    pickingItem.value.weightSpare = item.weightSpare || 0;
    pickingItem.value.weightJeweller = (item.weightJeweller || item.weightInit);
    pickingItem.value.note = {...(item.note || {description: ''})};
    pickDialog.value = true;
}

/*
    FUNCTION DECLARATION
 */
const isMaterialValid = (item: any) => {
    let valid = true;
    if (entryCategory?.isMaterialStrict) {
        valid = (
            (
                (!entryFormData.value.materialCode || (entryFormData.value.materialCode === item.materialCode)) &&
                (!entryFormData.value.netLevel || (
                    (item.netLevel >= entryFormData.value.netLevel - entryCategory.strictTolerant) &&
                    (item.netLevel <= entryFormData.value.netLevel + entryCategory.strictTolerant)
                ))
            )
        );
    }
    return valid;
}
const isPicked = (event: any) => {
    return entryDetails.value.some((element: any) => {
        return element.jewelryId === event.id;
    })
};
const isPickable = (item: any) => {
    return isMaterialValid(item) && !isPicked(item);
}


const onAdd = () => {
    if (sliceIndex.value >= 0) {
        entryDetails.value.splice(sliceIndex.value, 1, {...pickingItem.value})
    } else {
        if (entryDetails.value.length === 0 && entryCategory.isMaterialStrict) {
            entryFormData.value.materialCode = entryFormData.value.materialCode || pickingItem.value.materialCode;
            entryFormData.value.netLevel = entryFormData.value.netLevel || pickingItem.value.netLevel;
        }
        entryDetails.value.push({...pickingItem.value});
    }
    pickDialog.value = false;
}
onMounted(() => {
    watchEffect(() => {
        if (!entryDetails.value.length) {
            entryFormData.value.materialCode = null;
            entryFormData.value.netLevel = null;
        }
    })
})

</script>

<template>
    <suspense>
        <v-card v-if="entryCategory">
            <EntryFormToolbar/>
            <div class="d-flex flex-row">
                <div class="flex-fill px-1">
                    <JewelryTableAvailable
                        ref="availableRef"
                    >
                        <template #action="{item}">
                            <v-btn
                                variant="flat"
                                :text="$t('choose')"
                                color="indigo"
                                append-icon="mdi-text-box-plus-outline"
                                :disabled="!isPickable(item)"
                                @click="onPickItem(item)"
                            ></v-btn>
                        </template>
                    </JewelryTableAvailable>
                    <v-dialog
                        persistent
                        width="auto"
                        v-model="pickDialog"
                        no-click-animation
                    >
                        <template #default="{isActive}">
                            <EntryFormPickJewelry
                                :item="pickingItem"
                                v-model:weight-jeweller="pickingItem.weightJeweller"
                                v-model:description="pickingItem.note.description"
                                @update:weight-jeweller="pickingItem.weightSpare = pickingItem.weightInit - pickingItem.weightJeweller"
                                @cancel="pickDialog = false"
                                @add="onAdd"
                            />
                        </template>

                    </v-dialog>
                </div>
                <v-sheet width="800" border class="ma-2" rounded>
                    <JewelryTablePicked
                        :minus-height="190"
                        @edit="onPickItem(entryDetails[$event], $event)"
                    >
                        <template #bottom>
                            <div class="d-flex flex-row ga-2 align-center pa-2">
                                <v-sheet width="500">
                                    <v-text-field
                                        v-model="entryFormData.remark"
                                        :label="$t('remark')"
                                        density="comfortable"
                                        variant="outlined"
                                        hide-details
                                    />
                                </v-sheet>
                                <v-sheet rounded class="flex-fill">
                                    <v-btn
                                        height="45"
                                        block
                                        append-icon="mdi-file-check-outline"
                                        :disabled="entryDetails.length < 1"
                                    >
                                        {{ $t('toCreate') }}

                                        <v-dialog
                                            activator="parent"
                                            persistent
                                            max-width="340"
                                        >
                                            <template v-slot:default="{ isActive }">
                                                <EntryFormSubmission
                                                    @cancel="isActive.value = false"
                                                />
                                            </template>
                                        </v-dialog>
                                    </v-btn>
                                </v-sheet>
                            </div>
                        </template>
                    </JewelryTablePicked>
                </v-sheet>
            </div>
        </v-card>
        <template #fallback>
            Loading...
        </template>
    </suspense>
</template>


<style scoped>

</style>