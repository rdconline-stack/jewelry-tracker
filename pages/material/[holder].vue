<script setup lang="ts">
definePageMeta({
    middleware: "protected"
});
const route = useRoute();
// const
type ActionButton = {
    title: string;
    icon?: string;
    color?: 'indigo' | 'error' | 'success'
    showBadge?: boolean;
    onClick(): void;
}
// provide('itemAccount', props.account);
const account: any = ref(null);
const items = ref<any[]>([]);
const loading = ref(false)
const dialog = ref(false);
const dialogAddStock = ref(false);
const dialogTransferOut = ref(false);
const dialogTransferOutDetail = ref(false);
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
        title: 'តារាងផ្ទេរចេញ',
        icon: 'mdi-transfer-up',
        showBadge: true,
        onClick() {
            dialogTransferOutDetail.value = true;
        }
    },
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
    const data = await useMaterial().listInventoryMaterial(true, {userId: account.id});
    if (data) {
        items.value = data.value;
    }
}
const onSelectItem = (item: any) => {
    selectedData.value = item;
};
const closeTransferAccept = async () => {
    dialogTransferAccept.value = false;
    await getMaterialInventory();
}
onMounted(async () => {
    const accountId = route.params.holder;
    await useMaterial().listHolder();
    if(accountId === 'me') {
        account.value = useState('holderMap').value[useState('authProfile').value.id];
    }else{
        account.value = useState('holderMap').value[route.params.holder];
    }
    if(account.value) {
        await getMaterialInventory();
    }
})

</script>

<template>
    <v-card elevation="0">
        <v-toolbar elevation="2" class="text-body-1 font-weight-bold" v-if="account">
            <v-btn
                    icon="mdi-account-group"
                    to="/material"
                    variant="elevated"
                    color="primary"
                    class="mx-5"
                    :title="$t('material')"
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
            <div class="flex-fill">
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
                                        variant="tonal"
                                        color="primary"
                                        :class="item.raw.id === selectedData?.id ? 'bg-lime-lighten-5' : ''"
                                        :elevation="item.raw.id === selectedData?.id ? 5 : 1"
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
                                        <div class="d-flex flex-column align-start justify-center align-content-center">
                                            <UtilMaterialView
                                                    :level="item.raw.netLevel"
                                                    :code="item.raw.materialCode"
                                            />
                                            <v-spacer></v-spacer>
                                            <div class="d-flex flex-row px-2 align-center justify-space-between">
                                                <div>ស្តុក៖ <b>{{ item.raw.quantity }}</b></div>
                                                <div class="text-error text-end" v-if="item.raw.frozenQuantity > 0">
                                                    <v-icon>mdi-snowflake</v-icon>
                                                    ({{ item.raw.frozenQuantity }})
                                                </div>
                                            </div>
                                        </div>
                                    </v-card-actions>
                                </v-card>
                            </template>
                        </div>
                    </template>
                </v-data-iterator>
            </div>
            <v-sheet width="950" class="pa-0" border>
                <div v-if="!selectedData" class="pa-5 font-weight-light text-indigo text-center">
                    ជ្រើសរើសស្តុកដើម្បីមើលពត៏មាន
                </div>
                <MaterialDetailTransaction
                        v-if="selectedData"
                        :height="250"
                        :selected="selectedData"
                >
                    <template #head>
                        <div class="d-flex align-center">
                            <div class="pa-5 d-flex ga-2 align-center">
                                <span>តារាងប្រតិបត្តិការណ៍</span>
                                <v-chip
                                        v-if="selectedData.categoryId"
                                        label size="small"
                                        class="font-weight-bold"
                                        variant="elevated"
                                        color="indigo-lighten-5"
                                        elevation="1"
                                >{{ categoryMap[selectedData?.categoryId].title }}
                                </v-chip>
                                <strong v-if="selectedData.title">{{ selectedData?.title }}</strong>
                                <UtilMaterialView
                                        :level="selectedData.netLevel"
                                        :code="selectedData.materialCode"
                                />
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
                                            :title="action.title"
                                            @click="action.onClick()"
                                    >
                                        <template #default>
                                            <v-badge
                                                    :model-value="!!action.showBadge"
                                                    dot color="error" floating
                                            >
                                                <v-icon>{{ action.icon }}</v-icon>
                                            </v-badge>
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
                    @close="
                arg => {
                  getMaterialInventory();
                  dialogAddStock = false
                }"
            />
        </v-dialog>
        <v-dialog
                v-model="dialogTransferOut"
                persistent
                max-width="400"
        >
            <MaterialDetailTransferOut
                    :item="selectedData"
                    @close="arg => {
                    getMaterialInventory();
                    dialogTransferOut = false;
                }"
            />
        </v-dialog>
        <v-dialog
                v-model="dialogTransferOutDetail"
                persistent
                width="auto"
        >
            <MaterialDetailTransferOutDetail
                    :item="account"
                    @close="dialogTransferOutDetail = false"
            />
        </v-dialog>
        <v-dialog
                v-model="dialogTransferAccept"
                persistent
                width="auto"
        >
            <MaterialDetailTransferAccept
                    :item="account"
                    @close="closeTransferAccept"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>