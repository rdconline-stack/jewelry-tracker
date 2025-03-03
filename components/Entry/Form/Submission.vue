<script
    setup
    lang="ts"
>

const {push} = useRouter();

const emit = defineEmits(['cancel']);

const entrySubmitData = inject<any>('entryFormData');
const entryDetails = inject<any>('entryDetails');
const entryCategory = inject<any>('entryCategory');
const mapCountEntry = ref<any>({})
const getCountEntryByJewellerId = async () => {
  const data = await useEntry().countByJewellerId();
  if (data) {
    data.forEach(b => {
      mapCountEntry.value[b?.jewellerId] = b.count;
    })
  }
}

const validateSubmit = computed(() => {
  return true;
})
const loading = ref(false);
const updateSelectJewellers = (event: any) => {
  entrySubmitData.value.jewellerIds = event;
}
const onRemovePhoto = (event: string) => {
  entrySubmitData.value.photos.splice(entrySubmitData.value.photos.indexOf(event), 1)
}
const onImageFileSelected = (event: any) => {
  loading.value = true;
  setTimeout(() => loading.value = false, 1500);
}
const onSubmit = async () => {
  loading.value = true;
  const submitData = {
    categoryId: entrySubmitData.value.categoryId,
    jewellerIds: entrySubmitData.value.jewellerIds,
    photoUrls: entrySubmitData.value.photos.map((ph: any) => ph).join(';'),
    materialCode: entrySubmitData.value.materialCode,
    netLevel: entrySubmitData.value.netLevel,
    description: entrySubmitData.value.description,
    details: entryDetails.value.map((dt: any) => {
      return {
        jewelryId: dt.jewelryId,
        weightInit: dt.weightInit,
        weightJeweller: dt.weightJeweller,
        weightSpare: dt.weightSpare,
        note: dt.note,
        photoUrl: dt.photoUrl
      }
    })
  }
  const res = await useEntry().add(submitData);
  loading.value = false
  if (res) {
    emit('cancel')

    await push({
      name: 'entry-list',
      query: {
        entryNumber: res.entryNumber,
      }
    })
  }
}
onMounted(() => {
  getCountEntryByJewellerId();
})
</script>
<template>
  <v-card width="500">
    <v-card-title class="text-body-2 d-flex align-center ga-2 bg-indigo-darken-4 pa-3">
      <v-icon icon="mdi-check-decagram"></v-icon>
      <span>{{ $t('add') }} {{ $t('entry') }} {{ entryCategory.title }}</span>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-2">
      <UtilPickStaff
          class="mb-3 mt-2 mx-2"
          variant="multi"
          :label="$t('jewellerPicked')"
          @selected="updateSelectJewellers"
          @clear="entrySubmitData.jewellerIds = null"
      >
        <template #info="{item}">
          <div v-if="mapCountEntry[item.id]>0">
            <v-icon>mdi-note-alert</v-icon>
            <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>
          </div>
        </template>
      </UtilPickStaff>
      <v-divider></v-divider>
      <b
          v-if="entryCategory.isPhotoRequired"
          class="text-caption font-weight-bold text-deep-orange"
      >{{ $t('photoRequired') }}</b>
      <UtilUploadMulti
          :no-select="true"
          @selected="onImageFileSelected"
          @update:uploaded="entrySubmitData.photos.push($event)"
          @update:remove="onRemovePhoto"
      />
    </v-card-text>
    <v-card-actions>
      <v-btn
          color="error"
          :text="$t('cancel')"
          @click="$emit('cancel')"
      >
      </v-btn>
      <v-spacer></v-spacer>
      <v-btn
          variant="flat"
          :disabled="!validateSubmit || (entryCategory.isPhotoRequired && !entrySubmitData.photos.length)"
          :loading="loading"
          @click="onSubmit"
      >{{ $t('submit') }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>


<style scoped>

</style>