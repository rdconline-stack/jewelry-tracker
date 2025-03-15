<script
    setup
    lang="ts"
>
import type {EstimateItem, WaxSubmit} from "~/types/cast";
import {useArrayFilter, useArrayFind, useToNumber} from "@vueuse/core";
import type {IntRange} from "~/types/util";

const prop = defineProps<{
  items: number[];
  materialCode: string;
  netLevel: IntRange<0, 100>;
}>();
const detail = defineModel<any>('detail')
const emit = defineEmits<{
  (e: 'off', item: any): void;
}>();
const submitData = ref<WaxSubmit>({
  type: 'cast',
  remark: null,
  materialCode: null,
  netLevel: null,
  photoUrls: null,
  details: [],
  weightWax: 0,
  weightEstimate: 0,
  note: null,
});
const factor = ref<number>(0);
const photos = ref<any[]>([]);
const form = ref(false);
const title = ref($t('setupWax'));
const loading = ref(false);
const refRemark = ref();
const estimateRef = ref();
const estimateItems = useState<EstimateItem[]>('castEstimate');
const dialog = ref(false)
const rules = {
  smallest: (value: any) => {
    switch (submitData.value.type) {
      case 'cast':
        return value > 0 || $t('cannotSmallerThan') + '1'
      case 'manually':
        return value >= 0 || $t('cannotSmallerThan') + '0'
      default:
        return true;
    }
  },
  wax: (value: any) => {
    if (submitData.value.type === 'cast') {
      return value > 0 || $t('cannotSmallerThan') + '1'
    }
    if (submitData.value.type === 'manually') {
      return value > 0 || $t('cannotSmallerThan') + '0'
    }
    return false
  },
  require: (value: any) => !!(value != undefined && value != null && value !== '') || $t('needToFill'),
  cannotBigger: (value: any, count: number) => value <= count || $t('cannotBiggerThan') + count,
  cannotSmaller: (value: any, count: number) => value >= count || $t('cannotSmallerThan') + count,
}
const updatedType = (event: any) => {
  if (event === 'cast') {
    submitData.value.remark = null;
    submitData.value.weightEstimate = 0
    refRemark.value.focus();
  } else if (event === 'manually') {
    submitData.value.remark = 0;
    submitData.value.weightEstimate = null;
    submitData.value.weightWax = 0
    estimateRef.value.focus();
  }
}
const estimateComputed = () => {
  let filtered: any = {};
  if (estimateItems.value && estimateItems.value.length > 0) {
    filtered = useArrayFind(estimateItems.value, (value: any) => (
        value.materialCode === prop.materialCode
        && value.netLevel === prop.netLevel
    )).value;
    factor.value = filtered.factor;
  }
}
const updatedWax = () => {
  if (submitData.value.weightWax) {
    submitData.value.weightEstimate = useToNumber(submitData.value.weightWax).value * factor.value;
  }
}
const uploadedPhoto = (event: any) => {
  photos.value.push(event);
}
const removePhoto = (event: any) => {
  if (photos.value && photos.value.length > 0) {
    photos.value = useArrayFilter(photos.value, (value: any) => value != event).value;
  }
}
const onSubmit = async () => {
  loading.value = true;
  submitData.value.materialCode = prop.materialCode;
  submitData.value.netLevel = prop.netLevel;
  submitData.value.details = prop.items;
  if (photos.value && photos.value.length > 0) {
    submitData.value.photoUrls = '';
    photos.value.forEach(value => {
      submitData.value.photoUrls += `${value};`
    })
  }
  const res = await useCast().create(submitData.value);
  if (res) {
    loading.value = false;
    dialog.value = false;
    if (!dialog.value) {
      emit('off', res);
    }
  }
}
const onEdit = async () => {
  loading.value = true;
  if (photos.value && photos.value.length > 0) {
    submitData.value.photoUrls = '';
    photos.value.forEach(value => {
      submitData.value.photoUrls += `${value};`
    })
  }
  const res = await useCast().edit({
    id: detail.value.id,
    note: submitData.value.note,
    photoUrls: submitData.value.photoUrls,
    remark: submitData.value.remark,
    weightWax: submitData.value.weightWax,
    weightEstimate: submitData.value.weightEstimate
  });
  if (res) {
    loading.value = false;
    dialog.value = false;
    if (!dialog.value) {
      emit('off', res);
    }
  }
}
onMounted(() => {
  estimateComputed();
  refRemark.value.focus();
  watchEffect(() => {
    if (detail.value) {
      submitData.value.remark = detail.value?.remark;
      submitData.value.weightWax = detail.value?.weightWax;
      submitData.value.weightEstimate = detail.value?.weightEstimate;
      submitData.value.note = detail.value?.note;
    }
  })
})
</script>

<template>
  <v-card>
    <v-form
        v-model="form"
    >
      <v-card-title
          class="text-body-2 d-flex flex-row align-center ga-2"
      >
        <v-icon
            icon="mdi-plus-box-outline"
        />
        <strong>{{ title }}</strong>
        <v-spacer/>
        <UtilMaterialView
            :level="netLevel"
            :code="materialCode"
        />
      </v-card-title>
      <v-divider/>
      <div class="d-flex flex-row">
        <v-sheet
            width="400"
            class=" ga-2 pa-2"
        >
          <div class="d-flex flex-row justify-center pb-4">
            <v-btn-toggle
                v-model="submitData.type"
                divided
                border
                mandatory
                rounded
                @update:model-value="updatedType"
            >
              <v-btn
                  prepend-icon="mdi-fire"
                  :text="$t('byCast')"
                  value="cast"
              />
              <v-btn
                  prepend-icon="mdi-account-star-outline"
                  :text="$t('byManually')"
                  value="manually"
              />
            </v-btn-toggle>
          </div>
          <div class="d-flex flex-row ga-1">

            <v-text-field
                :label="$t('castNumber')"
                variant="outlined"
                :readonly="submitData.type === 'manually'"
                type="number"
                v-model="submitData.remark"
                append-inner-icon="mdi-counter"
                hide-spin-buttons
                ref="refRemark"
                :rules="[
							rules.require,
							rules.smallest,
							rules.cannotBigger(submitData.remark, 200)
						]"
            />
          </div>
          <div class="my-4"></div>
          <div class="d-flex flex-row ga-1">
            <v-sheet width="150">
              <v-text-field
                  v-if="submitData.type === 'cast'"
                  :label="$t('weightWax')"
                  variant="outlined"
                  type="number"
                  v-model="submitData.weightWax"
                  prepend-inner-icon="mdi-barley"
                  hide-spin-buttons
                  :rules="[
								rules.wax(submitData.weightWax)
							]"
                  @update:model-value="updatedWax"
              >
              </v-text-field>
            </v-sheet>
            <v-sheet width="100">
              <v-text-field
                  prefix="x"
                  class="text-orange-darken-3"
                  v-model="factor"
                  :label="$t('factor')"
                  variant="outlined"
                  type="number"
                  @update:model-value="updatedWax"
              ></v-text-field>
            </v-sheet>
            <v-text-field
                :label="$t('weightEstimate') + `(${$t('usedMaterial')})`"
                variant="outlined"
                type="number"
                class="font-weight-bold"
                ref="estimateRef"
                :readonly="submitData.type === 'cast'"
                v-model="submitData.weightEstimate"
                append-inner-icon="mdi-gold"
                hide-spin-buttons
                :rules="[
								rules.require,
								rules.cannotSmaller(submitData.weightEstimate, 1)
							]"
                prefix="≈"
            />
          </div>
          <div class="my-4"></div>
          <v-textarea
              variant="outlined"
              :label="$t('remark')"
              rows="2"
              v-model="submitData.note"
          />
        </v-sheet>
        <v-sheet width="400">
          <UtilUploadMulti
              :noSelect="true"
              @update:uploaded="uploadedPhoto"
              @update:remove="removePhoto"
          />
        </v-sheet>
      </div>
      <div>
      </div>
      <v-divider/>
      <v-card-actions>
        <v-btn
            :text="$t('close')"
            @click="emit('off', null)"
        />
        <v-spacer/>
        <v-btn
            :disabled="loading || !form"
            :text="$t('submit')"
            variant="flat"
            @click="dialog=true"
        />
      </v-card-actions>
    </v-form>
  </v-card>
  <v-dialog
      persistent
      width="auto"
      v-model="dialog"
  >
    <v-card
        class="mx-auto"
        :subtitle="$t('checkBeforeClose')"
        :title="$t('areYouSure') + '?'"
    >
      <template #append>
        <v-chip
            rounded
            color="indigo"
            class="font-weight-bold"
        >{{ submitData.remark }}
        </v-chip>
      </template>
      <v-divider/>
      <v-card-actions>
        <v-btn
            :text="$t('close')"
            @click="dialog=false"
        />
        <v-spacer/>
        <v-btn
            v-if="!detail"
            :loading="loading"
            :disabled="loading"
            variant="flat"
            :text="$t('submit')"
            @click="onSubmit"
        />
        <v-btn
            v-if="detail"
            :loading="loading"
            :disabled="loading"
            variant="flat"
            color="warning"
            :text="$t('edit')"
            @click="onEdit"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>

</style>