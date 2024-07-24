<script setup lang="ts">
type Prop = {
    entryId: number;
    jewelryId: number;
    entryCategoryId: number;
}
const props = defineProps<Prop>();
const emits = defineEmits(['close'])
const form = ref(false);
const loading = ref(false);
const submitData = ref<any & Prop>(
    {
        photoUrl: null,
        note: null,
        weightUpdate: null,
        isFinished: null,
    }
)
const onSubmit = async () => {
    submitData.value.entryId = props.entryId;
    submitData.value.jewelryId = props.jewelryId;
    submitData.value.isFinished = true
    loading.value = true;
    const res = await useEntry().toggleFinishDetail(submitData.value);
    if (res) {
        emits('close', res);
        loading.value = false
    }
    
}
</script>

<template>
    <v-card width="300">
        <v-form
            v-model="form"
            @submit.prevent="onSubmit"
        >
            <v-card-title class="text-body-2 font-weight-bold">
                <span>ដកគ្រឿងចេញ</span>
            </v-card-title>
            
            <v-divider></v-divider>
            <v-card-text class="pa-2 d-flex flex-column ga-5">
                <div class="d-flex align-center justify-center">
                    <UtilViewUpload
                        :width="200"
                        :height="150"
                        :crop="true"
                        @uploaded="args => {
                        submitData.photoUrl = args;
                    }"
                    />
                    <LogicEntryCategory :id="entryCategoryId" #="{isPhotoRequired}">
                        <b v-if="isPhotoRequired" class="text-caption font-weight-bold text-deep-orange">{{$t('photoRequired')}}</b>
                    </LogicEntryCategory>
                </div>
                <v-text-field
                    :label="$t('finishWeight')"
                    variant="outlined"
                    type="number"
                    :readonly="loading"
                    :rules="[
                        (v) => !!v || 'ត្រុវការបញ្ចូល'
                    ]"
                    v-model="submitData.weightUpdate"
                    hide-details
                    hide-spin-buttons
                ></v-text-field>
                <v-textarea
                    rows="2"
                    :label="$t('note')"
                    variant="outlined"
                    :readonly="loading"
                    v-model="submitData.note"
                ></v-textarea>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    variant="text"
                    :text="$t('close')"
                    @click="emits('close')"
                >
                </v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    :disabled="!form"
                    :loading="loading"
                    type="submit"
                    :text="$t('save')"
                    variant="elevated"
                    elevation="5"
                    color="success"
                >
                
                </v-btn>
            </v-card-actions>
        </v-form>
    </v-card>
</template>

<style scoped>

</style>