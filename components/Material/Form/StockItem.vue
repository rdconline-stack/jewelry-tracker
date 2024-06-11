<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
    type: 'EDIT' | 'ADD';
    userId?: number;
    item?: any;
}

const prop = defineProps<Props>();
const emit = defineEmits(['close']);
const submitData = ref<any>({
    id: null,
    userId: null,
    categoryId: null,
    title: null,
    materialCode: null,
    netLevel: null,
    initialQuantity: null
});
const cloneSubmitData = ref<any>({});
const loading = ref(false);
const displayCategory = shallowRef<any>({
    avatarUrl: null,
    title: null
});
const materialCategoryMap = useState<any>('materialCategoryMap');
const updateCategory = (event: any) => {
    displayCategory.value = {
        title: event.title,
        avatarUrl: event.avatarUrl

    }
}
const materialCodeList = ref<any[]>([]);
const validateSubmit = computed(() => {
    if (prop.type === 'ADD') {
        if (
            submitData.value.categoryId === null
            || submitData.value.materialCode === null
            || submitData.value.initialQuantity === null
            || submitData.value.netLevel === null
        ) {
            return true
        }
    } else if (prop.type === 'EDIT' && cloneSubmitData.value) {
        if (
            submitData.value.categoryId === cloneSubmitData.value.categoryId
            && submitData.value.title === cloneSubmitData.value.title
            && submitData.value.materialCode === cloneSubmitData.value.materialCode
            && submitData.value.netLevel === cloneSubmitData.value.netLevel
        ) {
            return true;
        }
    }
    return false;
})
const onSubmit = async () => {
    loading.value = true;
    const res = await useMaterial().upsertHolderStock(submitData.value);
    if (res) {
        emit('close', res);
    }
    loading.value = false
}
onMounted(async () => {
    materialCodeList.value = (await useMaterial().list()).value;
    if (prop.type === 'EDIT') {
        if (prop.item) {
            submitData.value.id = prop.item.id;
            submitData.value.userId = prop.item.userId;
            submitData.value.categoryId = prop.item.categoryId;
            submitData.value.title = prop.item.title;
            submitData.value.materialCode = prop.item.materialCode;
            submitData.value.netLevel = prop.item.netLevel;
            cloneSubmitData.value = Object.assign(cloneSubmitData.value, submitData.value);
            displayCategory.value = {
                title: materialCategoryMap.value[prop.item.categoryId].title,
                avatarUrl: materialCategoryMap.value[prop.item.categoryId].avatarUrl
            }
        }
    } else if (prop.type === 'ADD') {
        if (prop.userId) {
            submitData.value.id = null;
            submitData.value.userId = prop.userId;
            submitData.value.initialQuantity = 0;
        }
    }
})
</script>

<template>
    <v-card>
        <v-card-title
            class="text-body-2 pa-4 d-flex ga-2 align-center font-weight-bold"
            :class="type === 'ADD' ? 'text-indigo' : ''"
        >
            <template v-if="type === 'ADD'">
                <v-icon>mdi-view-grid-plus-outline</v-icon>
                {{ $t('add') + $t('stock') }}
            </template>
            <template v-else-if="type === 'EDIT'">
                <v-icon>mdi-archive-edit-outline</v-icon>
                {{ $t('edit') + $t('stock') }}
            </template>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <UtilMaterialStockCategory
                :is-grid="true"
                #default="{dialog}"
                @selected:id="value => {
                    submitData.categoryId = value;
                }"
                @selected:model="updateCategory"
            >
                <v-text-field
                    density="default"
                    :label="$t('category')"
                    :active="!!submitData.categoryId"
                    variant="outlined"
                    append-inner-icon="mdi-palette-swatch"
                    @click:append-inner="dialog"
                >
                    <template #default>
                        <v-card
                            variant="tonal"
                            v-if="submitData.categoryId"
                            label
                            class="font-weight-bold d-flex align-center px-2 pa-1 ga-2"
                        >
                            <v-avatar size="15">
                                <UtilImage
                                    :src="displayCategory.avatarUrl"
                                />
                            </v-avatar>
                            {{ displayCategory.title }}
                        </v-card>
                    </template>
                </v-text-field>
            </UtilMaterialStockCategory>
            <v-text-field
                variant="outlined"
                :label="$t('title')"
                v-model="submitData.title"
                placeholder="ex: លស់ប្រភេទ..."
            ></v-text-field>
            <div class="d-flex flex-row ga-2">
                <v-sheet width="180">
                    <v-select
                        variant="outlined"
                        clearable
                        :label="$t('material')"
                        item-value="code"
                        :items="materialCodeList"
                        v-model="submitData.materialCode"

                    ></v-select>
                </v-sheet>
                <v-sheet class="flex-fill">
                    <v-select
                        variant="outlined"
                        :label="$t('netLevel')"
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
                :disabled="type=== 'EDIT'"
                :label="$t('quantity') + $t('stock')"
                v-model="submitData.initialQuantity"
                type="number"
                hide-details
                hide-spin-buttons
                @focusin="$event.target.select()"
            ></v-text-field>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                @click="emit('close', null)"
                variant="tonal"
                :text="$t('close')"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="flat"
                color="success"
                :disabled="validateSubmit"
                :text="type === 'ADD' ? $t('submit') : $t('edit')"
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>