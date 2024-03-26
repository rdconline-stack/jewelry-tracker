<script setup lang="ts">
interface Props {
    isRemaining: boolean
}
const color = inject<any>('colors');
const item = inject<any>('item');
const emit = defineEmits(['close']);
const props = defineProps<Props>()
const loading = ref(false);
const submit = ref<any>(
    {
        photoUrl: null,
        weight: null,
        stockSelect: null,
        materialCode: null,
        netLevel: null,
        note: null,
        isRemaining: null,
    }
);
const validateForm = computed(() => {
    if (!props.isRemaining){
        if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > submit.value.stockSelect.current) {
            return true
        }
    }
    else if (props.isRemaining){
        if (submit.value.weight === null || submit.value.weight <= 0) {
            return true
        }
    }
});
const validateWeight = computed(() => {
    if (props.isRemaining) {
        if (submit.value.netLevel <= 0 || submit.value.netLevel > 100) {
            return true;
        }
    } else if (!props.isRemaining) {
        if (!submit.value.stockSelect) {
            return true;
        }
    }
})
onMounted(() => {
    submit.value.isRemaining = props.isRemaining;
})
const selectMaterialStock = (event: any) => {
    if (event) {
        submit.value.stockSelect = event;
    }
}
const onSubmit = () => {
    loading.value = true;
    console.log(submit.value)
    setInterval(() => {
        loading.value = false;
        emit('close', submit);
    }, 700);
}

</script>

<template>
    <v-card width="400">
        <v-card-title
            class="text-body-2 font-weight-bold"
            :class="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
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
            <div class="pb-1" v-if="!isRemaining">
                <MaterialSelectToUse
                    density="comfortable"
                    @selected="selectMaterialStock"
                />
            </div>
            <div class="py-1 d-flex flex-row align-center ga-2" v-if="isRemaining">
                <v-sheet
                    width="180"
                >
                    <v-select
                        variant="outlined"
                        density="comfortable"
                        label="ប្រភេទលោហះ"
                        :items="['K', 'KW', 'S']"
                        clearable
                        @click:clear="()=> {
                            submit.netLevel = 0
                        }"
                        v-model="submit.materialCode"
                    ></v-select>
                </v-sheet>
                <v-text-field
                    variant="outlined"
                    density="comfortable"
                    label="កម្រិតលោហះ"
                    type="number"
                    :disabled="!submit.materialCode"
                    hide-spin-buttons
                    :rules="[
                        v => !!v || 'តម្រូវបញ្ជូល',
                        v => v <= 100 || 'មិនអាចធំជាង 100%',
                        v => v > 0 || 'មិនអាចធំជាង 0'
                    ]"
                    v-model="submit.netLevel"
                ></v-text-field>
            </div>
            <div class="pb-3">
                <v-text-field
                    label="ទម្ងន់លោះ"
                    density="comfortable"
                    variant="outlined"
                    type="number"
                    hide-spin-buttons
                    v-model="submit.weight"
                    :disabled="validateWeight"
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