<script setup lang="ts">
import type {IntRange} from "~/types/util";

interface Props {
    account: any;
}

type ItemData = {
    title: string;
    current: number;
    materialCode: 'K' | 'S' | 'KW' | never;
    netLevel: IntRange<0, 101>;
    tag: string;
}
type ActionButton = {
    title: string;
    icon?: string;
    color?: 'indigo' | 'error' | 'success'
    showBadge?: boolean;
    onClick(): void;
}
const props = defineProps<Props>();
const emits = defineEmits(['close']);

const items = ref<ItemData[]>([
    {
        netLevel: 99,
        title: 'ស្តុក',
        materialCode: 'K',
        current: 235,
        tag: 'លួស',
    },
    {
        title: 'ស្តុកលស់ 70%',
        materialCode: 'KW',
        netLevel: 100,
        current: 53,
        tag: 'លួស'
    },
    {
        title: 'ក្រវិលទង',
        materialCode: 'KW',
        netLevel: 70,
        current: 234,
        tag: 'ទង'
    },

]);

const dialog = ref(false);
const dialogAddStock = ref(false);
const dialogTransferOut = ref(false);
const dialogTransferAccept = ref(false);
const selectedData = ref<ItemData>();
const toggleButton = ref(0)
const onSelectItem = (item: any) => {
    selectedData.value = item;
    console.log(selectedData);
};
const selectedTypeForm = ref<String>('');
const actions = ref<ActionButton[]>([
    {
        title: 'បន្ថែមស្តុក',
        icon: 'mdi-import',
        showBadge: false,
        onClick() {
            dialogAddStock.value = true;
        }
    },
    {
        title: 'ផ្ទេរចេញ',
        icon: 'mdi-transfer-up',
        showBadge: false,
        onClick() {
            dialogTransferOut.value = true;
        }
    },
    
    {
        title: 'កែប្រែ',
        showBadge: false,
        icon: 'mdi-note-edit-outline',
        onClick() {
            dialog.value = true;
            selectedTypeForm.value = 'EDIT';
        }
    }
]);
const actionAddButton = ref<ActionButton[]>([
    {
        title: 'ទទួលត្រលប់',
        icon: 'mdi-transfer-down',
        showBadge: true,
        onClick() {
            dialogTransferAccept.value = true;
        }
    },
    {
        title: 'បង្កើតស្តុកថ្មី',
        icon: 'mdi-plus',
        color: 'success',
        showBadge: false,
        onClick() {
            selectedTypeForm.value = 'ADD';
            dialog.value = true;
        }
    },
])

</script>

<template>
    <v-card>
        <v-toolbar elevation="2" class="text-body-1 font-weight-bold">
            <v-btn
                icon="mdi-close"
                @click="emits('close')"
            ></v-btn>
            <v-chip
                size="large"
                label
                class="font-weight-bold"
            >
                <template #prepend>
                    {{ account.name }}
                </template>
                <v-avatar end>
                    <v-img :src="account.avatarUrl"></v-img>
                </v-avatar>
            </v-chip>
            <v-spacer></v-spacer>
            
            <v-btn-group
                variant="elevated"
                density="comfortable"
                class="font-weight-bold mr-2"
                divided
                mandatory
                v-model="toggleButton"
            >
                <v-btn
                    class="font-weight-bold"
                    v-for="action in actionAddButton"
                    :color="action.color"
                    :text="action.title"
                    @click="action.onClick()"
                >
                    <template #append>
                        <v-badge v-if="action.showBadge" dot color="error" floating>
                            <v-icon>{{ action.icon }}</v-icon>
                        </v-badge>
                        <v-icon v-else> {{ action.icon }}</v-icon>
                    </template>
                </v-btn>
            </v-btn-group>
            <v-dialog
                width="320"
                persistent
                v-model="dialog"
                no-click-animation
            >
                <MaterialFormStockItem
                    :type="selectedTypeForm"
                    :item="selectedData"
                    @close="dialog = false"
                />
            </v-dialog>
        </v-toolbar>
        <v-card-text class="d-flex flex-row pa-0">
            <div class="bg-indigo-lighten-5 flex-fill">
                <v-data-iterator
                    :items="items"
                >
                    <template v-slot:default="{ items }">
                        <div class="d-flex flex-wrap pa-2 ga-2">
                            <template v-for="item in items">
                                <v-card
                                    :class="item.raw.title === selectedData?.title ? 'bg-lime-lighten-5' : ''"
                                    :elevation="item.raw.title === selectedData?.title ? 5 : 1"
                                    width="210"
                                    elevation="2"
                                    @click="onSelectItem(item.raw)"
                                >
                                    <v-card-title class="text-body-1">
                                        <v-chip label size="small" class="font-weight-bold" variant="elevated"
                                                color="indigo-lighten-5">{{ item.raw.tag }}
                                        </v-chip>
                                        {{ item.raw.title }}
                                    </v-card-title>
                                    <v-divider></v-divider>
                                    <v-card-actions>
                                        <UtilMaterialView
                                            :level="item.raw.netLevel"
                                            :code="item.raw.materialCode"
                                        />
                                        <v-spacer></v-spacer>
                                        <div>ស្តុក៖ <b>{{ item.raw.current }}</b></div>
                                    </v-card-actions>
                                </v-card>
                            </template>
                        </div>
                    </template>
                </v-data-iterator>
            </div>
            <v-sheet width="800" class="pa-0" border>
                <div v-if="!selectedData" class="pa-5 font-weight-light text-indigo text-center">
                    ជ្រើសរើសស្តុកដើម្បីមើលពត៏មាន
                </div>
                <MaterialDetailTransaction
                    v-if="selectedData"
                    :height="128"
                    :selected="selectedData"
                >
                    <template #head>
                        <div class="d-flex align-center">
                            <div class="pa-5">
                                <span>តារាងប្រតិបត្តិការណ៍</span>
                                <strong v-if="selectedData">({{ selectedData?.title }})</strong>
                            </div>
                            <div class="flex-fill text-end pt-1 pr-2">
                                <v-btn-group
                                    v-if="selectedData"
                                    variant="outlined"
                                    density="comfortable"
                                    class="font-weight-bold"
                                    divided
                                    mandatory
                                    v-model="toggleButton"
                                >
                                    <v-btn
                                        class="font-weight-bold"
                                        v-for="action in actions"
                                        :text="action.title"
                                        @click="action.onClick()"
                                    >
                                        <template #append>
                                            <v-badge v-if="action.showBadge" dot color="error" floating>
                                                <v-icon>{{ action.icon }}</v-icon>
                                            </v-badge>
                                            <v-icon v-else> {{ action.icon }}</v-icon>
                                        </template>
                                    </v-btn>
                                </v-btn-group>
                            </div>
                        </div>
                    </template>
                </MaterialDetailTransaction>
            </v-sheet>
        </v-card-text>
    </v-card>
    <div>
        <v-dialog
            v-model="dialogAddStock"
            persistent
            width="320"
        >
            <MaterialDetailAddMoreStock
                :item="selectedData"
                @close="args => {
                    dialogAddStock = false;
                }"
            />
        </v-dialog>
        <v-dialog
            v-model="dialogTransferOut"
            persistent
            width="320"
        >
            <MaterialDetailTransferOut
                :item="selectedData"
                @close="args => {
                    dialogTransferOut = false
                }"
            />
        </v-dialog>
        <v-dialog
            v-model="dialogTransferAccept"
            persistent
            width="auto"
        >
            <MaterialDetailTransferAccept
                :item="selectedData"
                @close="args => {
                    dialogTransferAccept = false
                }"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>