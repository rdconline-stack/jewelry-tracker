<script setup lang="ts">
interface Props {
    item: any
}
const props = defineProps<Props>();
const emits = defineEmits(['close']);
const loading = ref(false);
const submitData = ref<any>({
    photoUrl: null,
    weightAdd: null,
    description: null
});
const onSubmit = () => {
    loading.value = true;
    setInterval(()=> {
        loading.value = false;
        emits('close', submitData);
    }, 700)
}
</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2">
            បន្ថែមស្តុកទៅលើ ({{item?.title}})
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
            <div class="d-flex justify-center align-center mb-5" >
                <UtilUploadSingleImage
                    width="200"
                    @selected="args => {
                        submitData.photoUrl = args
                    }"
                />
            </div>
            <v-text-field
                variant="outlined"
                type="number"
                label="ទម្ងន់"
                v-model="submitData.weight"
            ></v-text-field>
            <v-textarea
                rows="2"
                variant="outlined"
                label="Description"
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
                :disabled="!submitData.weight || submitData.weight <= 0"
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>