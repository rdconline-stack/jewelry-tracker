<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
    type?: 'EDIT' | 'ADD';
    item?: any;
}

type SubmitData = {
    userId: number | null;
    categoryId: string | null;
    title: string | null;
    materialCode: string | null;
    netLevel: number | null
    initialQuantity: number| null
}
const prop = defineProps<Props>();
const submitData = ref<SubmitData>({
    userId: null,
    categoryId: null,
    title: null,
    materialCode: null,
    netLevel: null,
    initialQuantity: null
});
if (prop.type === 'EDIT') {
    submitData.value.categoryId = prop.item.categoryId;
    submitData.value.title = prop.item.title;
    submitData.value.materialCode = prop.item.materialCode;
    submitData.value.netLevel = prop.item.netLevel;
} else if (prop.type === 'ADD') {
    console.warn('add mode')
}
const emit = defineEmits(['close']);
const itemAccount = inject<any>('itemAccount');
const tags = ref<any[]>([]);
const netLevel = netLevels;
const loading = ref(false);
const materialCodeList = await useMaterial().list();
const validateDisable = computed(() => {
    return submitData.value.categoryId == null
            || submitData.value.netLevel == null
            || submitData.value.netLevel < 0
            || submitData.value.netLevel > 100
});
const getCategoryList = async () => {
    const categoryMaterialList = await useMaterial().listCategory(true);
    if (categoryMaterialList) {
        tags.value = categoryMaterialList.value;
    }
}
const onSubmit = async () => {
    submitData.value.userId = itemAccount.userId;
    loading.value = true;
    const res = await useMaterial().upsertHolderStock(submitData);
    loading.value = false
    if (res){
        emit('close');
    }
}
const onSubmitUpdate = () => {
    loading.value = true;
    setInterval(() => {
        emit('close', submitData);
        loading.value = false
    }, 700);
}
onMounted(() => {
    getCategoryList()
})
watchEffect(() => {
    console.log('Inject:', itemAccount)
})
</script>

<template>
    <v-card>
        <v-card-title
            class="text-body-2 font-weight-bold"
            :class="type === 'ADD' ? 'text-indigo' : ''"
        >
            <template v-if="type === 'ADD'">
                <v-icon>mdi-tooltip-plus-outline</v-icon>
                បង្កើតស្តុកថ្មី
            </template>
            <template v-else-if="type === 'EDIT'">
                <v-icon>mdi-archive-edit-outline</v-icon>
                កែប្រែពត៏មានស្តុកថ្មី ({{ item.title }})
            </template>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-select
                variant="outlined"
                density="comfortable"
                label="ប្រភេទ"
                chips
                class="font-weight-bold"
                :items="tags"
                item-value="id"
                v-model="submitData.categoryId"
            ></v-select>
            <v-text-field
                variant="outlined"
                density="comfortable"
                label="TITLE"
                v-model="submitData.title"
            ></v-text-field>
            <div class="d-flex flex-row ga-2">
                <v-sheet width="180">
                    <v-select
                        variant="outlined"
                        density="comfortable"
                        clearable
                        label="ធាតុ"
                        item-value="code"
                        :items="materialCodeList"
                        v-model="submitData.materialCode"
                        
                    ></v-select>
                </v-sheet>
                <v-sheet class="flex-fill">
                    <v-select
                        variant="outlined"
                        density="comfortable"
                        type="number"
                        label="កម្រិត"
                        suffix="%"
                        :items="netLevels"
                        :disabled="!submitData.materialCode"
                        v-model.number="submitData.netLevel"
                    >
                    </v-select>
                </v-sheet>
            </div>
            <v-text-field
                variant="outlined"
                density="comfortable"
                label="ស្តុក"
                v-model.number="submitData.initialQuantity"
                type=number
            ></v-text-field>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                @click="emit('close')"
                variant="tonal"
                text="close"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                v-if="type === 'ADD'"
                @click="onSubmit"
                :loading="loading"
                :disabled="validateDisable"
                variant="elevated"
                elevation="5"
                color="indigo"
                text="submit"
            ></v-btn>
            <v-btn
                v-if="type === 'EDIT'"
                @click="onSubmitUpdate"
                :loading="loading"
                :disabled="validateDisable"
                variant="elevated"
                elevation="5"
                color="indigo"
                text="update"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>