<script setup lang="ts">
interface Props {
    item: any
}

const props = defineProps<Props>();
const emits = defineEmits(['close']);
const loading = ref(false);
const submitData = ref<any>({
    weightTransfer: null,
    receiver: null,
    description: null
});
const onSubmit = () => {
    console.log(submitData.value)
    loading.value = true;
    setInterval(() => {
        loading.value = false;
        emits('close', submitData);
    }, 700)
}
</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2 text-indigo">
            <v-icon>mdi-upload</v-icon>
            ផ្តេរចេញក្រៅ ({{ item?.title }})
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text
            class="pa-3"
        >
            <div class="pb-5">
                <UtilPickStaff
                    filter-role="OFC"
                    label="ផ្ទេរទៅកាន់"
                    @selected="arg => {
                  
                        submitData.receiver = arg;
                    }"
                />
            </div>
            <div class="text-body-2 pb-5">ស្តុកបច្ចុប្បន្ន៖ <b>{{ item.current }}</b></div>
            <v-text-field
                prepend-inner-icon="mdi-weight"
                class="font-weight-bold"
                variant="outlined"
                type="number"
                label="ទម្ងន់ផ្ទេរចេញ"
                reverse
                hide-spin-buttons
                :rules="[
                    v => v <= item.current || 'លើសស្តុកបច្ចុប្បន្ន'
                ]"
                v-model="submitData.weightTransfer"
            ></v-text-field>
            <v-sheet height="10"></v-sheet>
            <v-textarea
                rows="2"
                variant="outlined"
                label="Description(Optional)"
                v-model="submitData.description"
            ></v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="text"
                text="close"
                color="error"
                @click="emits('close')"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                elevation="5"
                text="submit"
                append-icon="mdi-plus-thick"
                :disabled="!submitData.weightTransfer ||
                            submitData.weightTransfer <= 0 ||
                             !submitData.receiver ||
                             submitData.weightTransfer > item.current
                "
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>