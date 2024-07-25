<script setup lang="ts">
interface Props {
    item: any
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const form = ref<boolean>(false);
const loading = ref(false);
const submitData = ref<any>({
    photoUrl: null,
    note: null,
    weightUpdate: null,
    weightNetUpdate: null,
    isFinished: null,
})
const weightRules = [
    (value: number) => !!value || 'ត្រូវការបញ្ចូលទម្ងន់!⚠',
    (value: number) => value >= 0 || `ទម្ងន់មិនអាចតូចជាង ០ ⚠`
];
const balanceWeight = computed(() => {
    return submitData.value.weightUpdate - props.item.weightJeweller;
})
const colorBalance = (weight: number) => {
    if (weight < 0) {
        return 'text-error'
    } else if (weight >= 0) {
        return 'text-indigo'
    }
}
const onWeightUpdateChange = (weightUpdate: number, isWeightNetUpdate: boolean) => {
    if(isWeightNetUpdate) {
        submitData.value.weightNetUpdate = weightUpdate;
    }
}
const onSubmit = async () => {
    loading.value = true;
    submitData.value.entryId = props.item.entryId;
    submitData.value.jewelryId = props.item.jewelryId;
    submitData.value.isFinished = true
    const res = await useEntry().toggleFinishDetail(submitData.value);
    emit('close', res);
    loading.value = false
}
watchEffect(() => {
    if(props.item?.weightInit) {
        submitData.value.weightNetUpdate = props.item.weightInit;
    }
})
</script>
<template>
    <v-card>
        <v-form
            v-model="form"
            @submit.prevent="onSubmit"
        >
            <v-card-title
                class="text-body-2"
            >
                <span>{{ $t('returnJewelryFromJeweller') }}</span>
                <span class="font-weight-bold text-black"> ( {{ item.entryNumber }} )</span>
                <LogicEntryCategory :id="item?.entryCategoryId" #="{color, icon, title}">
                    <v-chip
                        label
                        class="font-weight-bold"
                        :color="color"
                        :append-icon="icon"
                        :text="title"
                    ></v-chip>
                </LogicEntryCategory>
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-3 d-flex ga-2 flex-column">
                <div class="d-flex flex-column align-center justify-center my-3">
                    <UtilViewUpload
                        :width="300"
                        :height="250"
                        :crop="false"
                        @uploaded="args => {
                            submitData.photoUrl = args
                        }"
                    />
                    <LogicEntryCategory :id="item?.entryCategoryId" #="{isPhotoRequired}">
                        <b v-if="isPhotoRequired" class="text-caption font-weight-bold text-deep-orange">{{$t('photoRequired')}}</b>
                    </LogicEntryCategory>
                </div>
                <v-text-field
                    :label="$t('giveToJeweller')"
                    variant="outlined"
                    class="font-weight-bold text-indigo"
                    readonly
                    hide-details
                    reverse
                    v-model="item.weightJeweller"
                ></v-text-field>
				<v-alert
					v-if="item.complements.length > 0"
					border="end"
					color="error"
					variant="tonal"
					icon="mdi-alert"
					:text="$t('haveComplements')"
				/>
                <LogicEntryCategory :id="item?.entryCategoryId" #="{isWeightNetUpdate}">
                    <v-text-field
                        :label="$t('weightReturnFromJeweller')"
                        class="font-weight-bold"
                        reverse
                        variant="outlined"
                        type="number"
                        hide-spin-buttons
                        @focusin="$event.target.select()"
                        :rules="weightRules"
                        v-model="submitData.weightUpdate "
                        @update:model-value="onWeightUpdateChange($event, isWeightNetUpdate)"
                    >
                        <template #prepend>
                            <span class="text-caption">{{ $t('balance') }}</span>:
                            <v-sheet
                                width="70"
                                :class="['text-font-weight-bold text-end', colorBalance(balanceWeight)]"
                            >{{ balanceWeight }}
                            </v-sheet>
                        </template>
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
                        v-model="submitData.weightNetUpdate "
                        :readonly="isWeightNetUpdate"
                    >
                        <template #prepend>
                            <span class="text-caption">{{ $t('balance') }}</span>:
                            <v-sheet
                                width="70"
                                :class="['text-font-weight-bold text-end', colorBalance(balanceWeight)]"
                            >{{ (submitData.weightUpdate || 0) - (submitData.weightNetUpdate || 0) }}
                            </v-sheet>
                        </template>
                    </v-text-field>
                    <v-textarea
                        variant="outlined"
                        density="compact"
                        :label="$t('remark')"
                        rows="3"
                        hide-details
                        v-model="submitData.note"
                    ></v-textarea>
                </LogicEntryCategory>

            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    variant="text"
                    :text="$t('close')"
                    color="error"
                    @click="emit('close')
                 "
                ></v-btn>
                <v-spacer></v-spacer>
                <LogicEntryCategory :id="item?.entryCategoryId" #="{isPhotoRequired}">
                    <v-btn
                        type="submit"
                        variant="elevated"
                        color="indigo"
                        :text="$t('submit')"
                        :disabled="!form || (isPhotoRequired && !submitData.photoUrl)"
                        :loading="loading"
                        @click="onSubmit"
                    ></v-btn>
                </LogicEntryCategory>
            </v-card-actions>
        </v-form>
    </v-card>
</template>
<style scoped>

</style>