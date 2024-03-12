<script setup lang="ts">
interface Props {
    type: 'EDIT' | 'ADD';
    item?: any;
}

const prop = defineProps<Props>();
const submitData = ref<SubmitData>({
    tag: null,
    title: null,
    materialCode: null,
    netLevel: null
});
if (prop.type === 'EDIT') {
    submitData.value.tag = prop.item.tag;
    submitData.value.title = prop.item.title;
    submitData.value.materialCode = prop.item.materialCode;
    submitData.value.netLevel = prop.item.netLevel;
} else if (prop.type === 'ADD') {
    console.log('add mode')
}
const emit = defineEmits(['close']);
const tags = ref<String[]>(['លួស', 'ទង'])
type SubmitData = {
    tag: string | null;
    title: string | null;
    materialCode: string | null;
    netLevel: number | null;
}
const loading = ref(false);
const materialCodeList = ref(['K', 'S', 'KW'])
const validateDisable = computed(() => {
    return submitData.value.tag == null || submitData.value.netLevel == null || submitData.value.netLevel < 0 || submitData.value.netLevel > 100
})
const onSubmit = () => {
    loading.value = true;
    setInterval(() => {
        emit('close', submitData);
        loading.value = false
    }, 700);
}
const onSubmitUpdate = () => {
    loading.value = true;
    setInterval(() => {
        emit('close', submitData);
        loading.value = false
    }, 700);
}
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
                v-model="submitData.tag"
            ></v-select>
            <v-text-field
                variant="outlined"
                density="comfortable"
                label="TITLE"
                v-model="submitData.title"
            ></v-text-field>
            <div class="d-flex flex-row ga-2">
                <v-sheet width="170">
                    <v-select
                        variant="outlined"
                        density="comfortable"
                        clearable
                        label="ធាតុ"
                        :items="materialCodeList"
                        v-model="submitData.materialCode"
                    ></v-select>
                </v-sheet>
                <v-sheet class="flex-fill">
                    <v-text-field
                        variant="outlined"
                        density="comfortable"
                        type="number"
                        label="កម្រិត"
                        hide-spin-buttons
                        reverse
                        :disabled="!submitData.materialCode"
                        :rules="[
                            v => !!v || 'មិនអាចគ្មានតួលេខ',
                            v => v > 0 || 'មិនអាចតូចជាងសូន្យ',
                            v => v <= 100 || 'មិនអាចធំជាង 100 %'
                        ]"
                        v-model.number="submitData.netLevel"
                    >
                        <template #append-inner>
                            %
                        </template>
                    </v-text-field>
                </v-sheet>
            </div>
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