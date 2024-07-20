<script setup lang="ts">
interface Props {
    isRemaining: boolean
}

const props = defineProps<Props>()
const color = inject<any>('colors');
const item = inject<any>('item');
const emit = defineEmits(['close']);
const loading = ref(false);
const selectedMaterialStock = shallowRef<any>({
    currentQuantity: null,
    title: null,
    materialCode: null,
    netLevel: null,
    categoryId: null,
});
const materialTitle = ref(null)
const submit = ref<any>(
    {
        categoryId: null,
        materialId: null,
        entryId: null,
        note: null,
        photoUrls: null,
        materialCode: null,
        netLevel: null,
        weight: 0,
        isRemaining: null,
    }
);
const materialCategory = ref<any[]>([]);
const materials = ref<any[]>([]);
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
        if (submit.value.weight === null || submit.value.weight <= 0 || submit.value.weight > selectedMaterialStock.value.currentQuantity) {
            return true
        }
    } else if (props.isRemaining) {
        if (submit.value.weight === null || submit.value.weight <= 0) {
            return true
        }
    }
});
const warnText = computed(() => {
    if (!props.isRemaining && selectedMaterialStock.value) {
        if (submit.value.weight > selectedMaterialStock.value.currentQuantity) {
            return $t('cannotBiggerThan') + ' ' + selectedMaterialStock.value.currentQuantity;
        }
    }
    if (submit.value.weight <= 0) {
        return $t('needBiggerThan') + ' 0';
    }

});
const updateMaterialDetail = (event) => {
    materialTitle.value = event.title
}
const updatedMaterialStockUsage = (ctx: any) => {
    selectedMaterialStock.value = {
        currentQuantity: ctx.quantity,
        title: ctx.title,
        materialCode: ctx.materialCode,
        netLevel: ctx.netLevel,
        categoryId: ctx.categoryId,
    }
}
const onSubmit = async () => {
    submit.value.isRemaining = props.isRemaining;
    loading.value = true
    submit.value.entryId = item.id;
    if (!props.isRemaining) {
        submit.value.categoryId = selectedMaterialStock.value.categoryId;
        submit.value.materialCode = selectedMaterialStock.value.materialCode;
        submit.value.netLevel = selectedMaterialStock.value.netLevel;
        const res = await useEntry().upsertMaterial(submit.value);
        loading.value = false
        emit('close', res)
    } else if (props.isRemaining) {
        const res = await useEntry().upsertMaterial(submit.value);
        if (res) {
            emit('close', res)
            loading.value = false;
        }
    }
}
onMounted(async () => {
    materialCategory.value = (await useMaterial().listCategory()).value;
    materials.value = (await useMaterial().list()).value
    await useMaterial().listInventoryMaterial(true, {onlyMe: true})
})
</script>

<template>
    <v-card width="380">
        <v-card-title
            class="text-body-2 font-weight-bold"
            :class="isRemaining ? `bg-${color.remainMaterial}` : `bg-${color.addMaterial}`"
            v-text="isRemaining ? $t('return') + ' ' + $t('material') : $t('add') + ' ' + $t('material')"

        ></v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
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
                <LogicMaterialCategory #="{categories}">
                    <v-select
                        :items="<any[]>categories"
                        item-title="title"
                        item-value="id"
                        variant="outlined"
                        :label="$t('category')"
                        v-model="submit.categoryId"
                    >
                        <template #selection="{item}">
                            <UtilImage :src="item.raw.avatarUrl" :size="24"/>
                            <span class="px-5">{{ item.title }}</span>
                        </template>
                        <template #item="{item, props}">
                            <v-list-item  v-bind="props">
                                <template #prepend>
                                    <UtilImage :src="item.raw.avatarUrl" :size="24"/>
                                </template>
                                <template #title>
                                    {{ item.raw.title }}
                                </template>
                            </v-list-item>
                        </template>
                    </v-select>
                </LogicMaterialCategory>
<!--                <UtilMaterialStockCategory-->
<!--                    :is-grid="true"-->
<!--                    #default="{dialog}"-->
<!--                    @selected:id="value => {-->
<!--                        submit.categoryId = value-->
<!--                    }"-->
<!--                    @selected:model="updateMaterialDetail"-->
<!--                >-->
<!--                    <v-text-field-->
<!--                        variant="outlined"-->
<!--                        :active="!!submit.categoryId"-->
<!--                        :label="$t('category')"-->
<!--                    >-->
<!--                        <template #append>-->
<!--                            <v-btn @click="dialog" variant="tonal" append-icon="mdi-chili-medium">{{ $t('pick') }}-->
<!--                            </v-btn>-->
<!--                        </template>-->
<!--                        <template #default>-->
<!--                            <div v-if="submit.categoryId" class="text-indigo font-weight-bold">{{ materialTitle }}</div>-->
<!--                        </template>-->
<!--                    </v-text-field>-->
<!--                </UtilMaterialStockCategory>-->
            </div>
            <div class="pb-1" v-if="!isRemaining">
                <MaterialSelectToUse
                    @selected:id="value => {
                        submit.materialId = value;
                    }"
                    @selected:model="updatedMaterialStockUsage"
                    #default="{active}"
                >
                    <v-text-field
                        variant="outlined"
                        :active="!!submit.materialId"
                        :label="$t('selectMaterialToUse')"
                        append-icon="mdi-database-arrow-left-outline"
                        @click:append="active"
                        @click:control="active"
                    >
                        <template #default>
                            <div v-if="submit.materialId">
                                {{ selectedMaterialStock.title }}
                                (
                                <UtilMaterialView
                                    size="small"
                                    :code="selectedMaterialStock.materialCode"
                                    :level="selectedMaterialStock.netLevel"
                                />
                                )
                            </div>
                        </template>
                        <template #append-inner>
                            {{ selectedMaterialStock.currentQuantity }}
                        </template>
                    </v-text-field>
                </MaterialSelectToUse>
            </div>
            <div class="py-1 d-flex flex-row align-center ga-2" v-if="isRemaining">
                <v-sheet
                    width="200"
                >
                    <v-select
                        variant="outlined"
                        :label="$t('material')"
                        :items="materials"
                        item-value="code"
                        v-model="submit.materialCode"
                        @click:clear="()=> {
                            submit.netLevel = 0
                        }"
                    ></v-select>
                </v-sheet>
                <v-text-field
                    variant="outlined"
                    :label="$t('netLevel')"
                    type="number"
                    hide-spin-buttons
                    :rules="[
                        (v) => v > 0 || `${$t('needBiggerThan')} ០`,
                        (v) => v <= 100 || $t('cannotBiggerThan') + '100',
                    ]"
                    :readonly="!submit.materialCode"
                    v-model="submit.netLevel"
                >
                    <template #append-inner>
                        <span>%</span>
                    </template>
                </v-text-field>
            </div>
            <div class="pb-3">
                <v-text-field
                    :label="$t('weight')"
                    :disabled="validateWeight"
                    class="font-weight-bold"
                    variant="outlined"
                    type="number"
                    hide-details
                    hide-spin-buttons
                    v-model="submit.weight"
                    @focusin="$event.target.select()"
                ></v-text-field>
            </div>
            <v-sheet height="40" class="d-flex flex-row ga-2 text-error">
                <v-icon v-if="warnText">mdi-alert-box</v-icon>
                {{ warnText }}
            </v-sheet>
            <v-textarea
                :label="$t('remark')"
                variant="outlined"
                rows="2"
                v-model="submit.note"
            ></v-textarea>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                variant="text"
                color="error"
                @click="emit('close')"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="flat"
                color="indigo"
                :text="$t('submit')"
                :loading="loading"
                :disabled="validateForm"
                @click="onSubmit"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>