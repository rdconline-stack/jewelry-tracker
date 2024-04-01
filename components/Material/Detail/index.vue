<script setup lang="ts">

interface Props {
    account: any;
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
provide('itemAccount', props.account);
const items = ref<any[]>([]);
const loading = ref(false)
const dialog = ref(false);
const dialogAddStock = ref(false);
const dialogTransferOut = ref(false);
const dialogTransferAccept = ref(false);
const selectedData = ref<any>();
const toggleButton = ref(0)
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
]);
const categoryMap = await useMaterial().categoryCategoryMap();
const getMaterialInventory = async () => {
    loading.value = true
    const data = await useMaterial().listInventoryMaterial(true, {userId: props.account.userId});
    if (data) {
        items.value = data.value;
    }
}
const onSelectItem = (item: any) => {
    selectedData.value = item;
};
onMounted(() => {
    getMaterialInventory();
})
watchEffect(() => {
    console.log('Category Map', categoryMap)
})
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
                    {{ `${account.firstname} ${account.lastname}` }}
                </template>
                <v-avatar end>
                    <UtilImage size="30" :src="account.coverbackground"/>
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
                    @close="args => {
                        dialog= false
                        getMaterialInventory()
                    }"
                />
            </v-dialog>
        </v-toolbar>
        <v-card-text class="d-flex flex-row pa-0">
            <div class="bg-indigo-lighten-5 flex-fill">
                <v-data-iterator
                    :items-per-page="items.length"
                    :items="items"
                    :loading="loading"
                >
                    <template #no-data>
                        <div class="pa-5  text-center">
                            {{ $t('noData') }}
                            <v-icon>mdi-cancel</v-icon>
                        </div>
                    </template>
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
                                        <v-chip label size="small"
                                                class="font-weight-bold"
                                                variant="elevated"
                                                v-if="item.raw.categoryId"
                                                color="indigo-lighten-5"
                                                elevation="1"
                                        >{{ categoryMap[item.raw.categoryId].title }}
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
                                        <div>ស្តុក៖ <b>{{ item.raw.quantity }}</b></div>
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