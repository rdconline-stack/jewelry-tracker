<script setup lang="ts">

definePageMeta({
    layout: false,
    validate: async (route) => {
        return typeof route.params.id === 'string' && /^\d+$/.test(route.params.id)
    }
})
/*
    DATA DECLARATION
 */
const photos = ref([]);
const entryFormData = ref(await useEntry().findById({entryId: useRoute().params.id}));
const entryDetails = ref<any[]>(await useEntry().detail({entryId: entryFormData.value.id}));
const entryCategory = (await useEntryCategory().map()).value[entryFormData.value.categoryId];
// const entryFormData = ref<any>({
//     photos: [],
//     details: [],
//     materialCode: null,
//     netLevel: null,
//     categoryId: entryCategory.id,
//     jewellerIds: null,
//     remark: null,
//     note: {
//         description: ''
//     }
// });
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
    pickingItem.value.weightInit = item.weightInit;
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

const onDelete = async (item: any) => {
    loading.value = true;
    const res = await useEntry().upsertDetail({
        entryId: entryFormData.value.id,
        jewelryId: item.jewelryId,
        isDeleted: true
    });
    if(res) {
        entryDetails.value = await useEntry().detail({entryId: entryFormData.value.id});
    }
    loading.value = false;
}
const onAdd = async () => {
    loading.value = true;
    const res = await useEntry().upsertDetail({
        entryId: entryFormData.value.id,
        jewelryId: pickingItem.value.jewelryId,
        weightInit: pickingItem.value.weightInit,
        weightSpare: pickingItem.value.weightSpare,
        weightJeweller: pickingItem.value.weightJeweller,
        note: pickingItem.value.note
    })
    loading.value = true;
    if(res) {
        pickDialog.value = false;
        entryDetails.value = await useEntry().detail({entryId: entryFormData.value.id});
    }
}
const onRemovePhoto = (photo: string) => {
    photos.value.splice(photos.value.indexOf(photo), 1)
}
onMounted(() => {
    if(entryFormData.value && entryFormData.value.photoUrls) {
        photos.value = entryFormData.value.photoUrls.split(';').filter((p: string) => p);
    }
})

</script>

<template>
    <suspense>
        <v-card v-if="entryCategory">
            <EntryFormToolbar />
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
                    >
                        <template v-slot:default="{isActive}">
                            <EntryFormPickJewelry
                                    :item="pickingItem"
                                    v-model:weight-jeweller="pickingItem.weightJeweller"
                                    v-model:description="pickingItem.note.description"
                                    @update:weight-jeweller="pickingItem.weightSpare = pickingItem.weightInit - pickingItem.weightJeweller"
                                    :loading="loading"
                                    @cancel="pickDialog = false"
                                    @add="onAdd"
                            />
                        </template>

                    </v-dialog>
                </div>
                <v-sheet width="800" border class="ma-2" elevation="5">
                    <JewelryTablePicked
                            @edit="onPickItem(entryDetails[$event], $event)"
                            :minus-height="300"
                    >
                        <template #action="{item}">
                            <v-btn variant="text" icon="mdi-delete" color="warning" ></v-btn>
                        </template>
                        <template #bottom >
                            <div class="px-5 pb-2 d-flex flex-column ga-2">
                                <v-text-field
                                        v-model="entryFormData.remark"
                                        :label="$t('remark')"
                                        density="comfortable"
                                        variant="outlined"
                                        hide-details
                                />
                                <div class="d-flex justify-space-between align-center">
                                    <v-sheet width="200" class="d-flex ga-5 align-center">
                                        <UtilPhotos :src="photos">
                                            <template #action="{url}">
                                                <div class="d-flex justify-end">
                                                    <v-btn icon="mdi-close" color="error" density="comfortable" @click="onRemovePhoto(url)"></v-btn>
                                                </div>
                                            </template>
                                        </UtilPhotos>
                                        <v-btn variant="tonal" :title="$t('addMore')">
                                            <v-icon>mdi-plus</v-icon>
                                            <v-dialog activator="parent" max-width="340">
                                                <template v-slot:default="{ isActive }">
                                                    <UtilUploadMulti
                                                            :no-select="true"
                                                            @update:uploaded="photos.push($event)"
                                                            @update:remove="onRemovePhoto"
                                                    />
                                                </template>
                                            </v-dialog>
                                        </v-btn>
                                    </v-sheet>
                                    <v-btn size="large" prepend-icon="mdi-floppy">{{$t('submit')}}</v-btn>
                                </div>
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