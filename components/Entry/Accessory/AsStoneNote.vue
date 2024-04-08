<script setup lang="ts">

const item = inject<any>('item')
const color = inject<any>('colors');
const dialog = ref(false);
const isRemainingSelected = ref(false);
const stoneMap = await useStone().map();
const items = ref<any[]>([]);
const loading = ref(false);
const dialogDelete = ref(false);
const getStoneEntry = async () => {
    loading.value = true;
    const fetchItem = await useEntry().stoneNotes({entryId: item.id});
    if (fetchItem) {
        items.value = fetchItem
    }
    loading.value = false;
};
const selectedItem = ref<any>(null);

const onDialog = (isRemaining: boolean) => {
    dialog.value = true;
    isRemainingSelected.value = isRemaining;
}
const onSelectedStoneItem = (item: any) => {
    dialogDelete.value = true;
    if (item) {
        selectedItem.value = item
    }
}
const onDelete = async () => {
    if (selectedItem.value) {
        const res = await useEntry().upsertStone({id: selectedItem.value.id, isDeleted: true});
        if (res) {
            await getStoneEntry();
        } else {
        
        }
    }
}
onMounted(() => {
    getStoneEntry();
})
</script>

<template>
    <v-divider></v-divider>
    <v-list-item class="pa-0">
        <v-row dense class="pa-2">
            <v-col>
                <v-btn
                    block
                    text="បន្ថែមត្បូង"
                    size="large"
                    variant="elevated"
                    append-icon="mdi-arrow-up-box"
                    :color="color.addStone"
                    @click="onDialog(false)"
                ></v-btn>
            </v-col>
            <v-col>
                <v-btn
                    block
                    size="large"
                    text="ទទួលត្បូងត្រលប់"
                    variant="elevated"
                    append-icon="mdi-arrow-down-box"
                    :color="color.remainStone"
                    @click="onDialog(true)"
                ></v-btn>
            </v-col>
        </v-row>
    </v-list-item>
    <v-list height="450" class="pa-0 overflow-y-auto">
        <v-overlay
            :model-value="loading"
            contained
        >
            <v-skeleton-loader
                width="850"
                height="68"
                type="list-item-two-line@2"
            >
            </v-skeleton-loader>
        </v-overlay>
        <v-divider></v-divider>
        <template v-if="items.length === 0 && !loading">
            <div
                class="d-flex align-center font-weight-bold justify-center py-5 font-weight-light text-body-2 text-error"
            >
                គ្មានទិន្នន័យ
                <v-icon>mdi-pin-off-outline</v-icon>
            </div>
        </template>
        <v-divider></v-divider>
        <template v-if="items && items.length > 0" v-for="(item, i) in items">
            <v-list-item class="text-body-2">
                <template #default>
                    <div class="d-flex text-body-2 flex-row align-center justify-space-around">
                        <v-sheet width="20">{{ i + 1 }}-</v-sheet>
                        <v-sheet width="100" class="text-start">
                            <v-chip
                                class="font-weight-bold"
                                variant="elevated"
                                elevation="5"
                                :text="item.isRemaining ? 'ទទួល'  : 'បញ្ជូល'"
                                :prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
                                :color="item.isRemaining ? color.remainStone:color.addStone"
                            ></v-chip>
                        </v-sheet>
                        <v-sheet width="135">
                            {{ stoneMap[item?.stoneTypeId].name }}
                        </v-sheet>
                        <UtilDateView
                            class="text-caption"
                            :date="item.updatedAt"
                            format="DD/MM/YYYY hh:mm a"
                        />
                        <UtilImage
                            :height="60"
                            :width="80"
                            :src="item.photoUrl"
                            :dialog="true"
                            :cover="true"
                        />
                        <v-sheet width="70">{{ item.length }}mm</v-sheet>
                        <v-sheet width="70" class="text-end">
                            <strong
                                class="text-indigo"
                                :class="!   item.isRemaining ? 'text-error': ''"
                            >
                                <span v-if="item.isRemaining">+</span>
                                <span v-if="!item.isRemaining">-</span>
                                {{ item.weight }}L
                            </strong>
                        </v-sheet>
                        <UtilNoteView
                            :width="120"
                            :note="item.note"
                        />
                        <v-menu location="left">
                            <template v-slot:activator="{props}">
                                <v-btn
                                    icon="mdi-dots-vertical-circle-outline"
                                    variant="text"
                                    v-bind="props"
                                ></v-btn>
                            </template>
                            <template #default>
                                <v-list density="compact" class="pa-0" variant="text">
                                    <v-list-item
                                        base-color="red-darken-4"
                                        @click="onSelectedStoneItem(item)"
                                    >
                                        <template v-slot:prepend>
                                            លុប
                                        </template>
                                        <template v-slot:append>
                                            <v-icon>mdi-delete</v-icon>
                                        </template>
                                    </v-list-item>
                                </v-list>
                            </template>
                        </v-menu>
                    </div>
                </template>
            </v-list-item>
            <v-divider></v-divider>
        </template>
    </v-list>
    <div>
        <v-dialog
            width="auto"
            persistent
            v-model="dialog"
        >
            <EntryAccessoryFormAddStoneNote
                :is-remaining="isRemainingSelected"
                @close="args => {
                     dialog=false;
                     getStoneEntry();
                }"
            />
        </v-dialog>
        <v-dialog
            width="auto"
            persistent
            v-model="dialogDelete"
        >
            <UtilAskToDelete
                text="តើអ្នកពិតជាងចង់លុប?"
                type="error"
                icon="mdi-cancel"
                @confirm="arg=> {
                    onDelete();
                    dialogDelete = false;
                }"
                @disprove="dialogDelete= false"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>