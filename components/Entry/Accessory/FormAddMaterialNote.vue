<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
    isRemaining: boolean
}

const color = inject<any>('colors');
const item = inject<any>('item');
const props = defineProps<Props>()
const emit = defineEmits(['close']);
onMounted(() => {
    submit.value.isRemaining = props.isRemaining;
})
const loading = ref(false);
const selectedMaterialStock = ref<any>();
const submit = ref<any>(
    {
        categoryId: null,
        materialId: null,
        entryId: null,
        note: null,
        photoUrls: null,
        materialCode: null,
        netLevel: null,
        weight: null,
        isRemaining: null,
    }
);
const materialCategory = await useMaterial().listCategory();
const selectMaterialStock = (event: any) => {
    if (event) {
        selectedMaterialStock.value = event;
    }
}
const validateWeight = computed(() => {
    if (props.isRemaining) {
        if (submit.value.netLevel <= 0 || submit.value.netLevel > 100) {
            return true;
        }
    } else if (!props.isRemaining) {
        if (!selectedMaterialStock.value) {
            return true;
        }
    }
});
const validateForm = computed(() => {
    if (!props.isRemaining) {
        if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > selectedMaterialStock.value.quantity) {
            return true
        }
    } else if (props.isRemaining) {
        if (submit.value.weight === null || submit.value.weight <= 0) {
            return true
        }
    }
});
const onSubmit = async () => {
    loading.value = true
    submit.value.entryId = item.id;
    if (submit.value.isRemaining === false) {
        submit.value.materialId = selectedMaterialStock.value.id;
        submit.value.categoryId = selectedMaterialStock.value.categoryId;
        submit.value.materialCode = selectedMaterialStock.value.materialCode;
        submit.value.netLevel = selectedMaterialStock.value.netLevel;
        const res = await useEntry().upsertMaterial(submit.value);
        if (res) {
            console.log(res)
        }
        loading.value = false
        emit('close', res)
    }
    if (submit.value.isRemaining === true) {
        const res = await useEntry().upsertMaterial(submit.value);
        if (res) {
            emit('close', res)
            loading.value = false;
        }
    }
}
watchEffect(() => {
})
</script>

<template>
    <v-card width="450">
        <v-card-title
            class="text-body-2 font-weight-bold"
            :class="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
            v-text="isRemaining ? 'ទទួលត្រលប់' : 'បន្ថែមលោះ'"
        
        ></v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
            <div class="d-flex align-center justify-center">
                <UtilViewUpload
                    :width="200"
                    :height="160"
                    :crop="true"
                    @uploaded="args => {
                        submit.photoUrls = args;
                    }"
                />
            </div>
            <br>
            <div v-if="isRemaining">
                <v-select
                    variant="outlined"
                    density="comfortable"
                    :label="$t('category')"
                    :items="materialCategory"
                    item-value="id"
                    v-model="submit.categoryId"
                ></v-select>
            </div>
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
                    hide-spin-buttons
                    :rules="[
                        (v) => v > 0 || 'មិនអាចតូចជាងស្មើ ០',
                        (v) => v <= 100 || 'មិនអាចធំ ១០០',
                    ]"
                    :disabled="!submit.materialCode"
                    v-model="submit.netLevel"
                >
                    <template #append-inner>
                        <span>%</span>
                    </template>
                </v-text-field>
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