<script setup lang="ts">
import FormAddMaterialNote from "~/components/Entry/Accessory/FormAddMaterialNote.vue";

const dialog = ref(false);
const dialogDeleted = ref(false);
const isRemainingSelected = ref(false);
const color = inject('colors');
const item = inject<any>('item');
const items = ref<any[]>([]);
const loading = ref(false);
const onGetMaterialList = async () => {
    loading.value = true;
    const fetchItem = await useEntry().materialNotes({entryId: item.id});
    if (fetchItem) {
        items.value = fetchItem
    }
    loading.value = false;
}
onMounted(() => {
    onGetMaterialList();
})
const onDialog = (isRemaining: boolean) => {
    dialog.value = true;
    isRemainingSelected.value = isRemaining;
};
const onCloseDialog = (event: any) => {
    if (event) {
        onGetMaterialList();
    }
    dialog.value = false
};
const onCancel = async (item: any) => {
    await useEntry().upsertMaterial({
        id: item.id, isDeleted: true
    })
    dialogDeleted.value = false;
    await onGetMaterialList();
}

</script>

<template>
    <v-divider></v-divider>
    <v-list-item class="pa-0">
        <v-row dense class="pa-2">
            <v-col>
                <v-btn
                    block
                    text="បញ្ជូលលើកញ្ចប់"
                    variant="elevated"
                    append-icon="mdi-plus-box"
                    size="large"
                    :color="color?.addMaterial"
                    @click="onDialog(false)"
                ></v-btn>
            </v-col>
            <v-col>
                <v-btn
                    block
                    size="large"
                    variant="elevated"
                    append-icon="mdi-arrow-down-box"
                    text="ទទួលត្រលប់"
                    :color="color?.remainMaterial"
                    @click="onDialog(true)"
                ></v-btn>
            </v-col>
        </v-row>
    </v-list-item>
    <v-divider></v-divider>
    <v-list class="pa-0 overflow-y-auto" height="450">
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
            <div class="d-flex align-center flex-row justify-center py-5 font-weight-light text-body-2 text-error">
                គ្មានទិន្នន័យ
                <v-icon>mdi-pin-off-outline</v-icon>
            </div>
        </template>
        <!--      បញ្ជីរាយគ្រឿងលោហះ-->
        <template
            v-if="items && items.length > 0"
            v-for="(item, i) in items"
        >
            <v-list-item>
                <template #default>
                    <v-row dense align="center">
                        <v-col cols="5">
                            <div class="d-flex flex-row justify-space-around align-center">
                                <div>{{ i + 1 }}-</div>
                                <div>
                                    <v-chip
                                        size="small"
                                        class="font-weight-bold"
                                        variant="elevated"
                                        :text="item.isRemaining ? 'ទទួល'  : 'បញ្ជូល'"
                                        :prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
                                        :color="item.isRemaining ? color?.remainMaterial:color?.addMaterial"
                                    ></v-chip>
                                </div>
                                <UtilDateView
                                    class="text-caption"
                                    :date="item.updatedAt"
                                    format="DD/MM/YYYY hh:mm a"
                                />
                            </div>
                        
                        </v-col>
                        <v-col>
                            <UtilMaterialView
                                :code="item.materialCode"
                                :level="item.netLevel"
                            />
                        </v-col>
                        <v-col>
                            <UtilImage
                                :width="80"
                                :height="60"
                                :src="item.photoUrls"
                                :dialog="true"
                            />
                        </v-col>
                        <v-col align="center">
                            <div class="text-subtitle-1 font-weight-bold"><span
                                v-if="item.weight > 0">+</span>{{ item.weight }}
                            </div>
                        </v-col>
                        <v-col>
                            <UtilNoteView
                                :width="120"
                                :note="item.note"
                            />
                        </v-col>
                        <v-col align="end">
                            <v-menu
                                location="left"
                            >
                                <template v-slot:activator="{props}">
                                    <v-btn
                                        variant="text"
                                        icon="mdi-dots-vertical-circle-outline"
                                        v-bind="props"
                                    ></v-btn>
                                </template>
                                <template #default>
                                    <v-list class="pa-0" variant="text" density="compact">
                                        <v-dialog width="auto" v-model="dialogDeleted" persistent>
                                            <template v-slot:activator="{props}">
                                                <v-list-item
                                                    class="text-body-2"
                                                    base-color="error"
                                                    v-bind="props"
                                                >
                                                    <template #append>
                                                        លុបចេញ
                                                    </template>
                                                    <template #prepend>
                                                        <v-icon>mdi-delete</v-icon>
                                                    </template>
                                                </v-list-item>
                                            </template>
                                            <template v-slot:default>
                                                <UtilAskToDelete
                                                    :text="'ពិតជាចង់លុប?'"
                                                    @disprove="dialogDeleted = false"
                                                    @confirm="onCancel(item)"
                                                />
                                            </template>
                                        </v-dialog>
                                        <v-divider></v-divider>
                                    </v-list>
                                </template>
                            </v-menu>
                        </v-col>
                    </v-row>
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
            <FormAddMaterialNote
                :is-remaining="isRemainingSelected"
                @close="onCloseDialog"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>