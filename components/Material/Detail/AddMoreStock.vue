<script setup lang="ts">
interface Props {
    item: any
}

const props = defineProps<Props>();
const emits = defineEmits(['close']);
const loading = ref(false);
const submitData = ref<any>({
    materialId: null,
    photoUrls: null,
    quantity: null,
    note: null
});
const categoryMap = await useMaterial().categoryCategoryMap();
const onSubmit = async () => {
    loading.value = true;
    if (props.item.id) {
        submitData.value.materialId = props.item.id
    }
    const res = await useMaterial().upsertMaterialStock(submitData);
    console.log('Upsert Stock', res);
    if (res) {
        emits('close', res)
    }
    loading.value = false
}

</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2 d-flex align-center">
            
            បន្ថែមស្តុកទៅលើ
            <v-chip label size="small"
                    class="font-weight-bold"
                    variant="elevated"
                    v-if="item.categoryId"
                    color="indigo-lighten-5"
                    elevation="1"
            >{{ categoryMap[item.categoryId].title }}
            </v-chip>
            <span v-if="item.title">({{ item.title }})</span>
            <UtilMaterialView
                :level="item.netLevel"
                :code="item.materialCode"
            />
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-2">
            <div class="d-flex justify-center align-center mb-5">
                <UtilViewUpload
                    :crop="true"
                    width="200"
                    @uploaded="args => {
                        submitData.photoUrls = args
                    }"
                />
            </div>
            <v-text-field
                variant="outlined"
                type="number"
                label="ទម្ងន់"
                v-model.number="submitData.quantity"
            ></v-text-field>
            <v-textarea
                rows="2"
                variant="outlined"
                label="Description"
                v-model="submitData.note"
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
                append-icon="mdi-arrow-down"
                color="success"
                :disabled="!submitData.quantity"
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>