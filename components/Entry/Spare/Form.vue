<script setup lang="ts">
type Props = {
    item: any
}
const props = defineProps<Props>();
const emits = defineEmits(['close'])
const form = ref(false);
const loading = ref(false);
const weightInput = ref<number>();
const submitData = ref<any>({
    entryId: null,
    jewelryId: null,
    weightSpare: null,
    note: null,
});
const onSubmit = async () => {
    loading.value = true
    submitData.value.entryId = props.item.entryId;
    submitData.value.jewelryId = props.item.jewelryId;
    if (weightInput.value) {
        submitData.value.weightSpare = props.item.weightSpare - weightInput.value;
    }
    const res = await useEntry().modifyDetailWeighSpare(submitData.value);
    if (res) {
        loading.value = false;
        emits('close', res);
    }
}
</script>

<template>
    <v-card width="300">
        <v-form
            v-model="form"
            @submit.prevent="onSubmit"
        >
            
            <v-card-title class="font-weight-bold text-body-2">
                បន្ថែមទម្ងន់សល់ទៅជាង
            </v-card-title>
            <v-divider></v-divider>
            <v-card-text class="pa-3">
                <v-text-field
                    :readonly="loading"
                    variant="outlined"
                    label="ទម្ងន់សល់"
                    v-model="item.weightSpare"
                    readonly
                ></v-text-field>
                <v-text-field
                    :readonly="loading"
                    variant="outlined"
                    label="ទម្ងន់ផ្តល់បន្ថែម"
                    class="font-weight-bold mb-3"
                    type="number"
                    hide-spin-buttons
                    :rules="[
                        (v) => !!v || 'ត្រូវបញ្ជូល',
                        (v) => v <= item.weightSpare || 'មិនអាចធំជាងទម្ងន់សល់',
                        (v) => v > 0 || 'មិនអាចតូចជាងសូន្យ'
                    ]"
                    v-model.number="weightInput"
                >
                </v-text-field>
                <v-textarea
                    variant="outlined"
                    label="ចំណាំ"
                    rows="2"
                    hide-details
                    v-model="submitData.note"
                ></v-textarea>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    :text="$t('close')"
                    variant="text"
                    color="error"
                    @click="emits('close')"
                ></v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    :disabled="!form"
                    :loading="loading"
                    type="submit"
                    variant="elevated"
                    color="indigo"
                    :text="$t('add')"
                    append-icon="mdi-plus"
                ></v-btn>
            </v-card-actions>
        </v-form>
    </v-card>
</template>

<style scoped>

</style>