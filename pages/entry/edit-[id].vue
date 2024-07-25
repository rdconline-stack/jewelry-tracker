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
const entryFormData = ref(await useEntry().findById({entryId: useRoute().params.id}));
const entryDetails = ref<any[]>(await useEntry().detail({entryId: entryFormData.value.id}));
const entryCategory = (await useEntryCategory().map()).value[entryFormData.value.categoryId];
const editData = ref({
    inputChanged: false,
    photos: [],
    remark: null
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
    note: null
});
const onPickItem = (item: any, slice: number = -1) => {
    sliceIndex.value = slice;
    pickingItem.value = {...item};
    pickingItem.value.jewelryId = item.jewelryId || item.id;
    pickingItem.value.jewelryCode = item.jewelryCode || item.code;
    pickingItem.value.weightInit = (item.weightInit || item.updatedWeight || item.initWeight);
    pickingItem.value.weightSpare = item.weightSpare || 0;
    pickingItem.value.weightJeweller = (item.weightJeweller || item.updatedWeight || item.weightInit);
    pickingItem.value.note = item.note;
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

const onDeleteItem = async (item: any) => {
    loading.value = true;
    const res = await useEntry().upsertDetail({
        entryId: entryFormData.value.id,
        jewelryId: item.jewelryId,
        isDeleted: true
    });
    if (res) {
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
        note: pickingItem.value.note,
        photoUrl: pickingItem.value.photoUrl
    })
    loading.value = false;
    if (res) {
        pickDialog.value = false;
        entryDetails.value = await useEntry().detail({entryId: entryFormData.value.id});
    }
}
const onRemovePhoto = (photo: string) => {
    editData.value.photos.splice(editData.value.photos.indexOf(photo), 1)
    editData.value.inputChanged = true;
}
const setEditData = () => {
    editData.value.photos = entryFormData.value.photoUrls.split(';').filter((p: string) => p);
    editData.value.remark = entryFormData.value.remark;
    editData.value.inputChanged = false;
}
const saveEditingData = async () => {
    loading.value = true;
    const res = await useEntry().edit({
        id: entryFormData.value.id,
        remark: editData.value.remark,
        photoUrls: editData.value.photos.join(';')
    });
    loading.value = false;
    if (res) {
        entryFormData.value = await useEntry().findById({entryId: useRoute().params.id});
    }
}
const onDeleteEntry = async () => {
    loading.value = true;
    const res = await useEntry().delete({
        id: entryFormData.value.id,
        isDeleted: true
    });
    loading.value = false;
    if (res) {
        entryFormData.value = await useEntry().findById({entryId: useRoute().params.id});
    }
}
onMounted(() => {
    if (entryFormData.value && entryFormData.value.photoUrls) {
        setEditData();
    }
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
                        <template #action="{item}" v-if="entryFormData.isDeletable">
                            <v-btn
                                    variant="flat"
                                    :text="$t('choose')"
                                    :disabled="!isPickable(item)"
                                    color="indigo"
                                    append-icon="mdi-text-box-plus-outline"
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
                                    :is-photo-required="entryCategory.isPhotoRequired"
                                    v-model:weight-jeweller="pickingItem.weightJeweller"
                                    v-model:note="pickingItem.note"
                                    v-model:photoUrl="pickingItem.photoUrl"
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
                            :minus-height="310"
                    >
                        <template #action="{item}">
                            <v-btn
                                    color="warning"
                                    variant="tonal"
                                    prepend-icon="mdi-close"
                                    class="text-caption"
                                    :loading="loading"
                                    v-if="entryFormData.isDeletable"
                            >
                                {{ $t('remove') }}
                                <v-menu activator="parent">
                                    <v-list>
                                        <v-list-item
                                                @click="onDeleteItem(item)"
                                        >
                                            <v-list-item-title>{{ $t('remove') }}?</v-list-item-title>
                                            <v-list-item-subtitle>{{ item.jewelryCode }}</v-list-item-subtitle>
                                        </v-list-item>
                                    </v-list>
                                </v-menu>
                            </v-btn>
                            <span title="blank" v-else>&nbsp;</span>
                        </template>
                        <template #bottom>
                            <v-divider thickness="10"></v-divider>
                            <div class="px-5 pb-2 d-flex flex-column ga-2">
                                <h4>{{ $t('basicData') }}</h4>
                                <v-text-field
                                        v-model="editData.remark"
                                        @update:modelValue="editData.inputChanged = true;"
                                        :label="$t('remark')"
                                        :readonly="!entryFormData.isDeletable"
                                        density="comfortable"
                                        variant="outlined"
                                        hide-details
                                />
                                <div class="d-flex justify-space-between align-center">
                                    <v-sheet width="250" class="d-flex ga-5 align-center">
                                        <UtilPhotos :src="editData.photos">
                                            <template #action="{url}" v-if="entryFormData.isDeletable">
                                                <div class="d-flex justify-end pa-2">
                                                    <v-btn
                                                            icon="mdi-close"
                                                            color="error"
                                                            density="compact"
                                                            size="small"
                                                            :title="$t('delete')"
                                                            @click="onRemovePhoto(url)"
                                                    ></v-btn>
                                                </div>
                                            </template>
                                            <template #hover v-if="entryFormData.isDeletable">
                                                <div class="d-flex justify-center align-center fill-height">
                                                    <v-btn color="secondary" icon="$edit" density="comfortable"></v-btn>
                                                </div>
                                            </template>
                                        </UtilPhotos>
                                        <template v-if="entryFormData.isDeletable">
                                            <v-btn variant="tonal" :title="$t('addMore')">
                                                <v-icon>mdi-plus</v-icon>
                                                <v-dialog activator="parent" max-width="340">
                                                    <template v-slot:default="{ isActive }">
                                                        <UtilUploadMulti
                                                                :no-select="true"
                                                                @update:uploaded="arg => {
                                                                    editData.photos.push(arg);
                                                                    editData.inputChanged = true;
                                                                }"
                                                                @update:remove="onRemovePhoto"
                                                        />
                                                    </template>
                                                </v-dialog>
                                            </v-btn>
                                            <v-btn
                                                    icon="$loading"
                                                    color="secondary"
                                                    variant="text"
                                                    @click="setEditData"
                                                    :disabled="!editData.inputChanged"
                                            ></v-btn>
                                        </template>
                                    </v-sheet>
                                    <v-spacer></v-spacer>
                                    <v-btn
                                            prepend-icon="$delete"
                                            size="large"
                                            variant="tonal"
                                            color="warning"
                                            class="mx-2"
                                            v-if="entryFormData.isDeletable"
                                    >
                                        {{ $t('delete') }}
                                        <v-dialog activator="parent" persistent width="auto">
                                            <template #default="{isActive}">
                                                <UtilAskToDelete
                                                        :text="`${$t('delete')}?`"
                                                        :title="entryFormData.entryNumber"
                                                        @disprove="isActive.value = false"
                                                        @confirm="onDeleteEntry"
                                                />
                                            </template>
                                        </v-dialog>
                                    </v-btn>
                                    <v-btn
                                            size="large"
                                            prepend-icon="mdi-floppy"
                                            :disabled="!editData.inputChanged"
                                            v-if="entryFormData.isDeletable"
                                            @click="saveEditingData"
                                    >
                                        {{ $t('save') }}
                                    </v-btn>
                                </div>
                            </div>
                        </template>
                    </JewelryTablePicked>
                    <v-overlay
                            :model-value="loading"
                            class="align-center justify-center"
                    >
                        <v-progress-circular indeterminate></v-progress-circular>
                    </v-overlay>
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