<script setup lang="ts">

const entrySubmitData = inject('entryFormData');
const entryDetails = inject('entryDetails');
const entryCategory = inject('entryCategory');
const mapCountEntry = ref<any>({})
defineEmits(['cancel']);
const getCountEntryByJewellerId = async () => {
    const data = await useEntry().countByJewellerId();
    if (data) {
        data.forEach(b => {
            mapCountEntry.value[b?.jewellerId] = b.count;
        })
    }
}
getCountEntryByJewellerId();
const validateSubmit = computed(() => {
    // if (submit.value.sendTo === null || submit.value.details.length === 0) {
    //     return true;
    // }
    // if (!submit.value.jewellerIds || submit.value.jewellerIds.length === 0) {
    //     return true;
    // }
    return true;
})
const loading = ref(false);

const onRemovePhoto = (event: string) => {
    entrySubmitData.value.photos.splice(entrySubmitData.value.photos.indexOf(event), 1)
}
const onSubmit = async () => {
    loading.value = true;
    const submitData = {
        categoryId: entrySubmitData.value.categoryId,
        jewellerIds: entrySubmitData.value.jewellerIds,
        photoUrls: entrySubmitData.value.photos.map((ph: any) => ph).join(';'),
        materialCode: entrySubmitData.value.materialCode,
        netLevel: entrySubmitData.value.netLevel,
        details: entryDetails.value.map((dt: any) => {
            return {
                jewelryId: dt.jewelryId,
                weightInit: dt.weightInit,
                weightJeweller: dt.weightJeweller,
                weightSpare: dt.weightSpare,
                note: dt.note
            }
        })
    }
    console.log(submitData, entrySubmitData.value)
    const res = await useEntry().add(submitData);
    loading.value = false
    if (res) {
        navigateTo(`detail?id=${res.id}`)
    }
}
</script>
<template>
    <v-card width="600">
        <v-card-title class="bg-primary">{{$t('add')}} {{$t('entry')}} {{entryCategory.title}}</v-card-title>
        <div class="pa-5">
            <v-sheet>
                <UtilPickStaff
                        variant="multi"
                        :label="$t('jewellerPicked')"
                        @selected="arg=> {entrySubmitData.jewellerIds = arg;}"
                        @clear="entrySubmitData.jewellerIds = null"
                >
                    <template #info="{item}">
                        <div v-if="mapCountEntry[item.id]>0">
                            <v-icon>mdi-note-alert</v-icon>
                            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>
                        </div>

                    </template>
                </UtilPickStaff>
            </v-sheet>
            <v-sheet>
                <UtilUploadMulti
                        width="100%"
                        :no-select="true"
                        @update:uploaded="entrySubmitData.photos.push($event)"
                        @update:remove="onRemovePhoto"
                />
            </v-sheet>
            <v-sheet class="pt-5">
                <v-textarea
                    v-if="entrySubmitData && entrySubmitData.note"
                    v-model="entrySubmitData.note.description"
                    rows="2"
                    variant="outlined"
                    :label="$t('note')"
                />
            </v-sheet>
        </div>
        <v-card-actions>
            <v-btn variant="tonal" color="warning" @click="$emit('cancel')">
                {{$t('cancel')}}
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                    variant="flat"
                    :disabled="!validateSubmit"
                    :loading="loading"
                    @click="onSubmit"
            >{{ $t('submit') }}
            </v-btn>
        </v-card-actions>
    </v-card>
</template>


<style scoped>

</style>