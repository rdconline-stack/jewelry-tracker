<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
    label?: string;
    showWeight: false;
}

defineProps<Props>();
const emits = defineEmits(['filter'])
const dialog = ref(false);
const form = ref<boolean>(false);
const net = ref(null);
const materialCode = ref(null);
const weight = ref(null);
const view = ref<string>();
const percents = netLevels;
const materialList = ref<any[]>([]);
const show = () => {
    view.value = `${materialCode.value ? `${materialCode.value}-` : ''} ${net.value ? `${net.value}%` : ''}${weight.value ? `(${weight.value}lbs)` : ''}`
};
const pickedDetail = () => {
    dialog.value = false;
    emits('filter', {
        materialCode,
        net,
        weight
    });
    show();
}
const clear = () => {
    view.value = '';
    materialCode.value = null;
    weight.value = null;
    net.value = null;
    emits('filter', {
        net,
        weight,
        materialCode,
    });
}
onMounted(async () => {
    materialList.value = (await useMaterial().list()).value;
})
</script>

<template>
    <v-dialog
        width="auto"
        v-model="dialog"
        persistent
    >
        <template #activator="{props}">
            <v-text-field
                variant="outlined"
                density="comfortable"
                :label="label || 'សមាសភាពគ្រឿង'"
                :model-value="view"
                readonly
                hide-details
                clearable
                @click:clear="clear"
            >
                <template v-slot:append-inner>
                    <v-btn icon="mdi-arrow-up-box" variant="text" v-bind="props"></v-btn>
                </template>
            </v-text-field>
        </template>
        <template #default>
            <v-form
                v-model="form"
                @submit.prevent="pickedDetail()"
            >
                <v-card
                    width="400"
                >
                    <v-card-title class="text-body-1">
                        {{ label || 'សមាសភាពគ្រឿង' }}
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-text class="pa-2">
                        <div class="d-flex flex-row ga-2">
                            
                            <v-sheet width="200">
                                <v-select
                                    
                                    :label="$t('material')"
                                    color="primary"
                                    variant="outlined"
                                    item-value="code"
                                    :items="materialList"
                                    clearable
                                    v-model="materialCode"
                                >
                                </v-select>
                            </v-sheet>
                            <v-select
                                class="flex-fill"
                                variant="outlined"
                                :label="$t('percent')"
                                :items="percents"
                                v-model="net"
                                clearable
                                type="number"
                            >
                                <template v-slot:append-inner>
                                    %
                                </template>
                            </v-select>
                        </div>
                        <v-text-field
                            v-if="showWeight"
                            :label="$t('weight')"
                            color="primary"
                            variant="outlined"
                            type="number"
                            hide-details
                            hide-spin-buttons
                            v-model="weight"
                        >
                            <template v-slot:append-inner>
                                lbs
                            </template>
                        </v-text-field>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                        <v-btn
                            variant="tonal"
                            color="success"
                            size="large"
                            :text="$t('filter')"
                            block
                            type="submit"
                        >
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-form>
        </template>
    </v-dialog>
</template>

<style scoped>

</style>