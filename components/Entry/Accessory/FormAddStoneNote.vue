<script setup lang="ts">

interface Props {
    isRemaining: boolean;
}
const item = inject<any>('item');
const emit = defineEmits(['close']);
const props = defineProps<Props>();
const minVal = 0;
const sizeNumberRule = [
    (v: number) => !v || v >= minVal || `លេខមិនអាចតូចជាង ${minVal}`
];
const color = inject<any>('colors');

const loading = ref(false);
const stones = await useStone().list();
const submit = ref<any>(
    {
        entryId: null,
        stoneTypeId: null,
        photoUrl: null,
        length: null,
        weight: null,
        note: null,
        isRemaining: false
    }
);
onMounted(() => {
    submit.value.isRemaining = props.isRemaining;
    submit.value.entryId = item.id;
})
const validateForm = computed(() => {
    if (submit.value.stoneTypeId === null) {
        return true;
    }
    
    if (submit.value.weight === null || submit.value.weight == 0) {
        return true
    }
});
const validateInput = computed(() => {
    if (submit.value.stoneTypeId === null) {
        return true;
    }
})
const onSubmit = async () => {
    loading.value = true;
    const res = await useEntry().addStoneNote(submit.value);
    loading.value = false
    if (res){
        console.log('Success!🤣', res)
        emit('close', res);
    }
    else {
        console.warn('false')
    }
}
</script>

<template>
    <v-card width="300">
        <v-card-title
            class="text-body-2 font-weight-bold"
            v-text="isRemaining ? 'ទទួលត្រលប់ត្បូង':'បន្ថែមត្បូង'"
            :class="isRemaining ? `bg-${color.remainStone}`:`bg-${color.addStone}`"
        ></v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-select
                variant="outlined"
                density="comfortable"
                label="ប្រភេទត្បូង"
                v-model="submit.stoneTypeId"
                item-title="name"
                item-value="id"
                :items="stones"
            ></v-select>
            <div class="d-flex align-center justify-center">
                <UtilViewUpload
                    :crop="true"
                    :width="200"
                    :height="160"
                    @uploaded="args => {
                     submit.photoUrl = args;
                    }"
                />
            </div>
            <br>
            <v-text-field
                label="ទំហំត្បូង"
                density="comfortable"
                variant="outlined"
                type="number"
                :readonly="validateInput"
                :rules="sizeNumberRule"
                hide-spin-buttons
                v-model="submit.length"
                class="font-weight-bold"
            >
                <template #append-inner>mm</template>
            </v-text-field>
            <v-text-field
                label="ទម្ងន់ត្បូង"
                density="comfortable"
                variant="outlined"
                type="number"
                hide-spin-buttons
                v-model="submit.weight"
                :disabled="validateInput"
                :class="submit.weight < 0 ? 'text-error' :
                  submit.weight == 0 ? '' : 'text-indigo'"
                class="font-weight-bold"
            >
                <template #append-inner>L</template>
            </v-text-field>
            <v-textarea
                label="ចំណាំ"
                density="comfortable"
                variant="outlined"
                rows="2"
                hide-details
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