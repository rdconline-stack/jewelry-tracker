<script setup lang="ts">

import type {Action} from "~/types/action";
import type {Pagination} from "~/types/pagination";

await useStaff().list();
const filter = useState('entryFilter');
const loading = useState('entryLoading', () => false);

const headers = ref(
    [
        {title: 'Nº', align: 'start', sortable: false, key: 'index'},
        {title: 'លេខសំគាល់', key: 'id', align: 'start'},
        {title: 'អ្នកបង្កើត', key: 'createdBy', align: 'center'},
        {title: 'កាលបរិច្ឆេទ', key: 'createdAt', align: 'center'},
        {title: 'ផ្តល់ទៅអោយ', key: 'jewellerIds', align: 'center'},
        {title: 'រូបភាព', key: 'photoUrls', align: 'center', sortable: false},
        {title: 'វត្ថុធាតុដើម', key: 'materialCode', align: 'center', sortable: false},
        {title: 'ទម្ងន់កញ្ចប់', key: 'weightInit', align: 'start', sortable: false},
        {title: 'ស្ថានភាព', key: 'totalProgress', align: 'center', sortable: false},
        {title: '', key: 'action', align: 'end', sortable: false},
    ]
);
const itemsPerPage = ref(25);
const serverPagination = ref<Pagination | any>({});
const serverItems = ref<any[]>([]);
const serverSummary = ref<any>({});
const loadItems = async () => {
    loading.value = true;
    const {records, pagination, summary} = await useEntry().list(filter.value || {})
    if (records) {
        serverItems.value = records || [];
    }
    if (serverPagination) {
        serverPagination.value = pagination;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false;
}
const entryCategoryMap = await useEntryCategory().map();
const selectedItem = ref(null);
const dialogGraph = ref(false);
const dialogAccessory = ref(false);
const dialogReturn = ref(false);
const dialogSwipe = ref(false);
const dialogRemove = ref(false);
const dialogClose = ref(false);
const dialogSpare = ref(false);
const dialogAddWeightItem = ref(false);
const dialogNote = ref(false);
const dialogJewelry = ref(false);
const dialogJeweller = ref(false);
watchEffect(() => {
    if (filter.value) {
        loadItems();
    }
});
const getTotalProgress = (finished: number, total: number) => {
    return (finished / total) * 100;
}
const progressColor = (percent: number) => {
    if (percent < 40) {
        return 'error';
    }
    if (percent < 55) {
        return 'warning'
    }
    if (percent < 80) {
        return 'orange-lighten-2';
    }
    return 'green'
};
const actions: Action[] = [
    {
        title: 'ក្រាបដំណើរការ',
        icon: 'mdi-fence',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogGraph.value = true;
        }
    },
    {
        title: 'តារាងចំណាំ',
        icon: 'mdi-swap-vertical-variant',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogNote.value = true;
        }
    },
    {
        title: 'បន្ថែម/ទទួល គ្រឿងលើកញ្ចប់',
        icon: 'mdi-swap-vertical-circle',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogAccessory.value = true;
        }
    },
    {
        title: 'ដាក់ឈ្មោះជាង',
        icon: 'mdi-account-multiple',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogJeweller.value = true;
        }
    },
    {
        title: 'ដកគ្រឿងចេញ',
        icon: 'mdi-transfer',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogRemove.value = true;
        }
    },
    {
        title: $t('jewelryUpsert'),
        icon: 'mdi-transit-connection-horizontal',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogJewelry.value = true;
        }
    },
    {
        title: 'បន្ថែមទម្ងន់គ្រឿងលើកញ្ចប់',
        icon: 'mdi-tooltip-check-outline',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogAddWeightItem.value = true;
        }
    },
    {
        title: 'គ្រឿងផ្នែកសល់',
        icon: 'mdi-text-box-minus-outline',
        disableState: 'isClosable',
        enableState: '',
        onChange(item: any) {
            selectedItem.value = item;
            dialogSpare.value = true;
        }
    },
    {
        title: 'បញ្ចប់បញ្ជី',
        icon: 'mdi-tooltip-check-outline',
        disableState: '',
        enableState: 'isClosable',
        onChange(item: any) {
            navigateTo(`/entry/close?id=${item.id}`)
            selectedItem.value = item;
        }
    }
]
</script>

<template>
    <div>
        <v-data-table-server
            hover
            fixed-header
            fixed-footer
            :headers="headers"
            :items="serverItems"
            :loading="loading"
            :height="$vuetify.display.height-190"
            :itemsPerPage="itemsPerPage"
            :itemsLength="serverPagination.totalRecord || 0"
        >
            <template #loading>
                <v-skeleton-loader type="table-row@2"></v-skeleton-loader>
            </template>
            <!--      @update:options="loadItems"-->
            <template v-slot:item.index="{index}">
                {{ index + 1 }}.
            </template>
            <template v-slot:item.id="{item}">
                <span>{{ item.entryNumber }}</span><br>
                <LabelCategory
                    :id="item.categoryId"
                    size="small"
                />
            </template>
            <template v-slot:item.createdAt="{value}">
                <UtilDateView
                    :date="value"
                    format="DD/MM/YYYY hh:mm a"
                />
            </template>
            <template v-slot:item.createdBy="{item}">
                <div class="d-flex align-center justify-center">
                    <UtilUser
                        :first-name="item.createdByProfile?.firstname || ''"
                        :last-name="item.createdByProfile?.lastname || ''"
                        :avatar-url="item.createdByProfile?.coverbackground || ''"
                    />
                </div>
            </template>
            <template v-slot:item.photoUrls="{item}">
                <div class="d-flex justify-center pa-1">
                    <UtilPhotos
                        :src="item.photoUrls.split(';')"
                    />
                </div>
            
            </template>
            <template v-slot:item.jewellerIds="{item}">
                <div class="d-flex justify-end" v-if="item.jewellerIds && item.jewellerIds.length">
                    <LabelStaff
                        :staffs="item.jewellerIds"
                    />
                </div>
            </template>
            <template v-slot:item.detail="{item}">
                <v-dialog width="auto">
                    <template v-slot:activator="{props}">
                        <v-btn
                            variant="text"
                            append-icon="mdi-information-variant"
                            v-bind="props"
                        >
                            Detail
                        </v-btn>
                    </template>
                    <template v-slot:default="{isActive}">
                        <v-card width="1000">
                            <v-card-title class="text-body-2">{{ item.entryNumber }}</v-card-title>
                            <v-divider></v-divider>
                            <v-card-text class="pa-1">
                                <JewelryTableDetailByEntry
                                    :items="item"
                                    :height="550"
                                />
                            </v-card-text>
                            <v-divider></v-divider>
                            <v-card-actions>
                                <v-btn
                                    @click="()=>{
                              isActive.value = false
                            }"
                                    variant="text"
                                    color="warning"
                                    text="close"
                                ></v-btn>
                            </v-card-actions>
                        </v-card>
                    </template>
                </v-dialog>
            </template>
            <template v-slot:item.materialCode="{item}">
                <UtilMaterialView
                    v-if="entryCategoryMap[item.categoryId]?.isMaterialStrict"
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
                <span v-else>N/A</span>
            </template>
            <template v-slot:item.weightInit="{item}">
                <EntryWeight
                    :init="item.weightInit"
                    :spare="item.weightSpare"
                    :added="item.weightAdded"
                    :jeweller="item.weightJeweller"
                    :remaining="item.weightRemaining"
                    :update="item.weightUpdate"
                    :is-balance="false"
                />
            </template>
            <template v-slot:item.totalProgress="{item}">
                <div>
                    <v-progress-linear
                        :color="progressColor(getTotalProgress(item.totalProgress, item.totalCount))"
                        :model-value="getTotalProgress(item.totalProgress, item.totalCount)"
                    ></v-progress-linear>
                    ({{ item.totalProgress }}/{{ item.totalCount }})
                </div>
            </template>
            <template v-slot:item.action="{item}">
                <UtilActions
                    :item="item"
                    :lists="actions"
                />
            </template>
            
            <template v-slot:no-data>
                <div class="text-capitalize text-error font-weight-light">ទិន្នន័យរកមិនឃើញ!</div>
            </template>
            <template v-slot:footer.prepend>
                <v-divider class="mb-2"></v-divider>
            </template>
        </v-data-table-server>
        <div>
            <v-dialog
                v-model="dialogGraph"
                width="auto"
                persistent
                no-click-animation
            >
                <EntryGraph
                    :entry="selectedItem"
                    @close="dialogGraph=false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogAccessory"
                width="auto"
                persistent
                no-click-animation
            >
                <EntryAccessory
                    :item="selectedItem"
                    @close="dialogAccessory=false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogReturn"
                width="auto"
                persistent
                no-click-animation
            >
                <EntryReturnMaterial
                    :item="selectedItem"
                    @close="dialogReturn=false"
                />
            </v-dialog>
            <v-dialog
                width="auto"
                v-model="dialogSwipe"
                persistent
            >
                <EntrySwipe/>
            </v-dialog>
            <v-dialog
                width="auto"
                v-model="dialogJeweller"
                persistent
            >
                <EntryFormUpsertJeweller
                    :entry="selectedItem"
                    @close="dialogJeweller=false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogRemove"
                width="auto"
                persistent
            >
                <EntryDetailList
                    :item="selectedItem"
                    @close="dialogRemove=false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogSpare"
                width="auto"
                persistent
            >
                <EntrySpare
                    :item="selectedItem"
                    @close="()=> {
                        dialogSpare = false
                        loadItems()
                    }"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogClose"
                fullscreen
                persistent
                scrim="false"
            >
                <EntryClose
                    :item="selectedItem"
                    @close="dialogClose=false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogAddWeightItem"
                width="auto"
                persistent
            >
                <EntryAddWeightByItem
                    :item="selectedItem"
                    @close="args => {
              dialogAddWeightItem = false;
            }"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogNote"
                width="auto"
                persistent
            >
                <EntryNote
                    :item="selectedItem"
                    @close="dialogNote = false"
                />
            </v-dialog>
            <v-dialog
                v-model="dialogJewelry"
                width="auto"
                persistent
            >
                <EntryFormUpsertJewelry
                    :item="selectedItem"
                    @close="dialogJewelry=false"
                />
            </v-dialog>
        </div>
    </div>
</template>

<style scoped>

</style>