<script setup lang="ts">
interface Props {
    item: any
}

const props = defineProps<Props>();
const emits = defineEmits(['close']);
const loading = ref(false);
const submitData = ref<any>({
    photoUrls: null,
    materialId: null,
    quantity: null,
    toUserId: null,
    note: null
});
const categoryMap = await useMaterial().categoryCategoryMap();

onMounted(() => {
})

const onSubmit = async () => {
    loading.value = true;
    if (props.item.id) {
        submitData.value.materialId = props.item.id
    }
    const res = await useMaterial().createTransferMaterial(submitData);
    if (res) {
        console.log('response: ', res)
        emits('close', submitData);
    }
    loading.value = false;
}
watchEffect(() => {
    console.log('Prop', props.item)
})
</script>

<template>
    <v-card>
        <v-card-title class="font-weight-bold text-body-2 text-indigo d-flex align-center ga-2">
            <v-icon>mdi-upload</v-icon>
            ផ្ទេរចេញ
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
        <v-card-text
            class="pa-3"
        >
            <div class="pa-3 d-flex justify-center">
                <UtilViewUpload
                    :crop="true"
                    @uploaded="args => {
                        submitData.photoUrls = args
                    }"
                />
            </div>
            <div class="pb-5">
                <UtilAccountUserPick
                    label="ផ្ទេរទៅកាន់"
                    @selected="arg => {
                        submitData.toUserId = arg;
                    }"
                />
            </div>
            <div class="text-body-2 pb-5">ស្តុកបច្ចុប្បន្ន៖ <b>{{ item.quantity }}</b></div>
            <v-text-field
                prepend-inner-icon="mdi-weight"
                class="font-weight-bold"
                variant="outlined"
                type="number"
                label="ទម្ងន់ផ្ទេរចេញ"
                reverse
                hide-spin-buttons
                :rules="[
                    v => v <= item.quantity || 'លើសស្តុកបច្ចុប្បន្ន'
                ]"
                v-model="submitData.quantity"
            ></v-text-field>
            <v-sheet height="10"></v-sheet>
            <v-textarea
                rows="2"
                variant="outlined"
                label="Description(Optional)"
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
                append-icon="mdi-plus-thick"
                :disabled="!submitData.quantity ||
                            submitData.quantity <= 0 ||
                             !submitData.toUserId ||
                             submitData.quantity > item.quantity
                "
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>