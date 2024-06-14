<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
    label?: string;
    showWeight: false;
    materialCode?: string;
    netLevel?: number;
    weight?: number;
}

const props = defineProps<Props>();
const emits = defineEmits(['update:materialCode', 'update:netLevel', 'update:weight'])
const dialog = ref(false);
const form = ref<boolean>(false);
const percents = netLevels;
const materialList = useState('materials');
const show = computed(() => {
    if(!props.materialCode && !props.netLevel && !props.weight) {
        return null;
    }
    return `${props.materialCode ? `${props.materialCode} -` : ''} ${props.netLevel ? `${props.netLevel}%` : ''}${props.weight ? `(${props.weight}l)` : ''}`
});
const confirm = () => {
    dialog.value = false;
}
const clear = () => {
    emits('update:weight', null);
    emits('update:materialCode', null);
    emits('update:netLevel', null);
    dialog.value = false;
}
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
                :model-value="show"
                readonly
                hide-details
            >
                <template v-slot:append-inner>
                    <v-btn
                            icon="mdi-arrow-up-box"
                            color="primary"
                            variant="text"
                            v-bind="props"
                            v-if="!show"
                    ></v-btn>
                    <v-btn
                        variant="text"
                        v-else
                        icon="$close"
                        @click="clear"
                    >
                    </v-btn>
                </template>
            </v-text-field>
        </template>
        <template #default>
            <v-form
                v-model="form"
                @submit.prevent="confirm()"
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
                                    :items="<any[]>materialList"
                                    clearable
                                    :model-value="materialCode"
                                    @update:modelValue="emits('update:materialCode', $event)"
                                >
                                </v-select>
                            </v-sheet>
                            <v-select
                                class="flex-fill"
                                variant="outlined"
                                :label="$t('percent')"
                                :items="<any[]>percents"
                                :model-value="netLevel"
                                @update:modelValue="emits('update:netLevel', $event)"
                                clearable
                                type="number"
                                hide-spin-buttons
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
                            :model-value="weight"
                            @update:modelValue="emits('update:weight', $event)"
                        >
                            <template v-slot:append-inner>
                                l
                            </template>
                        </v-text-field>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                        <v-btn
                                variant="tonal"
                                color="accent"
                                size="large"
                                :text="$t('cancel')"
                                @click="clear"
                        >
                        </v-btn>
                        <v-spacer></v-spacer>
                        <v-btn
                            variant="tonal"
                            color="primary"
                            size="large"
                            :text="$t('filter')"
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