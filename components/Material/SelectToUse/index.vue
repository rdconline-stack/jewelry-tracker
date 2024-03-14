<script setup lang="ts">
import type {IntRange} from "~/types/util";
import type {Header} from "~/types/type";

interface Props {
    label?: string
    density?: 'compact' | 'comfortable' | 'default';
    hideDetail?: true;
}

type DataItem = {
    tag: 'លួស' | 'កន្ទុយក្រវិល';
    title: string;
    materialCode: 'K' | 'S' | 'KW';
    netLevel: IntRange<0, 101>;
    current: number;
}
const props = defineProps<Props>();
const emits = defineEmits(['selected']);
const dialog = ref(false);
const selectItem = ref<DataItem | null>();
const headers = ref<Header[]>([
    {
        title: 'ពត៏មានគ្រឿង',
        key: 'info',
        sortable: false,
        width: 300
    },
    {
        title: 'ស្តុកបច្ចុប្បន្ន',
        key: 'current',
        sortable: false,
        align: 'end'
    }
]);
const items = ref<DataItem[]>([
    {
        tag: 'លួស',
        title: 'ទឹក 70%',
        materialCode: 'K',
        netLevel: 100,
        current: 435
    },
    {
        tag: 'កន្ទុយក្រវិល',
        title: 'ទឹក 70',
        materialCode: 'KW',
        netLevel: 60,
        current: 780
    }
]);
const onPick = () => {
    if (selectItem.value) {
        dialog.value = false
        emits('selected', selectItem)
    }
}
const onClear = () => {
    selectItem.value = null
}
</script>

<template>
    <v-text-field
        :density="density"
        :hide-details="hideDetail"
        variant="outlined"
        readonly
    >
        <template #append-inner>
            <div class="font-weight-bold" v-if="selectItem">
                {{selectItem.current}}
            </div>
        </template>
        <template #default>
            <div class="d-flex flex-row align-center">
                <div v-if="!selectItem">
                    {{ label || 'ជ្រើសរើសស្តុកកាត់' }}
                </div>
                <div v-if="selectItem">
                    <b>
                        {{ selectItem.tag }}
                    </b>
                    <span>-{{ selectItem.title }}</span>
                    <UtilMaterialView
                        :code="selectItem.materialCode"
                        :level="selectItem.netLevel"
                    />
                </div>
            </div>
        </template>
        
        <template #append>
            <v-btn
                v-if="!selectItem"
                variant="elevated"
                icon="mdi-selection-drag"
                color="success"
                @click="dialog = true"
            ></v-btn>
            <v-btn
                v-else-if="selectItem"
                variant="elevated"
                icon="mdi-select-remove"
                color="error"
                @click="onClear"
            ></v-btn>
            <v-dialog
                v-model="dialog"
                persistent
                width="auto"
            >
                <v-card>
                    <v-card-title
                        class="text-body-2 font-weight-bold"
                    >
                        <v-icon>mdi-selection-drag</v-icon>
                        ជ្រើសរើសស្តុកសម្រាប់កាត់
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-text class="pa-0">
                        <v-data-table-virtual
                            height="500"
                            :headers="headers"
                            :items="items"
                            return-object
                            hover
                            select-strategy="single"
                            show-select
                            @update:model-value="arg => {
                                selectItem = arg[0]
                            }"
                        >
                            <template #item.info="{item}">
                                <v-card height="70" elevation="5" class="my-1 pl-2 d-flex flex-column justify-center">
                                    <div class="pl-2">
                                        <strong>{{ item.tag }}</strong>-
                                        <span>{{ item.title }}</span>
                                    </div>
                                    <div>
                                        <UtilMaterialView
                                            :level="item.netLevel"
                                            :code="item.materialCode"
                                        ></UtilMaterialView>
                                    </div>
                                </v-card>
                            </template>
                            <template #item.current="{value}">
                                <strong>{{ value }}</strong>
                            </template>
                        </v-data-table-virtual>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                        <v-btn
                            variant="text"
                            text="close"
                            @click="()=> {
                                dialog = false
                                selectItem = null
                            }"
                        ></v-btn>
                        <v-spacer></v-spacer>
                        <v-btn
                            variant="elevated"
                            elevation="5"
                            text="ជ្រើសយក"
                            color="success"
                            append-icon="mdi-select-drag"
                            :disabled="!selectItem"
                            @click="onPick"
                        ></v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
        </template>
    </v-text-field>
</template>

<style scoped>

</style>