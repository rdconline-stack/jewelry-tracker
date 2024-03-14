<script setup lang="ts">
interface Props {
    isRemaining: boolean
}

const emit = defineEmits(['close']);
const props = defineProps<Props>()
const loading = ref(false);
const submit = ref<any>(
    {
        photoUrl: null,
        weight: null,
        stockSelect: null,
        note: null,
        isRemaining: null,
    }
);
const onSubmit = () => {
    loading.value = true;
    console.log(submit.value)
    setInterval(() => {
        loading.value = false;
        emit('close', submit);
    }, 700);
}
const selectMaterialStock = (event: any) => {
    if (event) {
        submit.value.stockSelect = event;
    }
}
const validateForm = computed(() => {
   
    if ( submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > submit.value.stockSelect.current) {
        return true
    }
});
onMounted(() => {
    submit.value.isRemaining = props.isRemaining;
})
</script>

<template>
    <v-card width="400">
        <v-card-title
            class="text-body-2 font-weight-bold"
            :class="isRemaining ? 'bg-red-darken-4' : ''"
            v-text="isRemaining ? 'ទទួលត្រលប់' : 'បន្ថែមលោះ'"
        ></v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
            <div class="d-flex align-center justify-center">
                <UtilUploadSingleImage
                    :width="200"
                    :height="160"
                    @selected="args => {
                        submit.photoUrl = args;
                    }"
                />
            </div>
            <br>
            <div class="pb-1">
                <MaterialSelectToUse
                    density="comfortable"
                    @selected="selectMaterialStock"
                />
            </div>
            <div class="pb-3">
                <v-text-field
                    label="ទម្ងន់លោះ"
                    density="comfortable"
                    variant="outlined"
                    type="number"
                    hide-spin-buttons
                    v-model="submit.weight"
                    :disabled="!submit.stockSelect"
                    :rules="[
                    v => v <= submit.stockSelect.current || 'លើសស្តុក'
                ]"
                    :class="submit.weight < 0 ? 'text-error' :
                  submit.weight == 0 ? '' : 'text-indigo'"
                    class="font-weight-bold"
                ></v-text-field>
            </div>
            <v-textarea
                label="ចំណាំ"
                density="compact"
                variant="outlined"
                rows="2"
                v-model="submit.note"
            ></v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                text="close"
                variant="text"
                color="error"
                @click="emit('close')"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="flat"
                color="indigo"
                text="submit"
                :loading="loading"
                :disabled="validateForm"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>