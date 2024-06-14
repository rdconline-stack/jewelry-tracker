<script lang="ts" setup>
import EntryFormAddMaterialNote from '~/components/Entry/Form/AddMaterialNote.vue'
import UtilAskToDelete from '~/components/Util/AskToDelete.vue'

const dialog = ref(false);
const color = inject<any>('colors');
const item = inject<any>('item');
const items = ref<any[]>([]);
const loading = ref(false);
const selectedItem = ref<any>();
const iconCancel = ref<string>('mdi-undo');
const componentType = shallowRef();
const eventAndProp = shallowRef({
    event: {},
    prop: {}
})
const onGetMaterialList = async () => {
    loading.value = true;
    const fetchItem = await useEntry().materialNotes({entryId: item.id});
    if (fetchItem) {
        items.value = fetchItem
    }
    loading.value = false;
}
const onDialog = (isRemaining: boolean) => {
    componentType.value = EntryFormAddMaterialNote;
    eventAndProp.value = {
        prop: {
            isRemaining: isRemaining
        },
        event: {
            close: onCloseDialog
        }
    }
    dialog.value = true;
};
const onCloseDialog = (event: any) => {
    if (event) {
        onGetMaterialList();
    }
    dialog.value = false
};
const selectToCancel = (item: any) => {
    selectedItem.value = item;
    eventAndProp.value = {
        prop: {
            text: $t('areYouSure') + ' ' + $t('delete') + '?',
            icon: iconCancel.value
        },
        event: {
            confirm: onCancel,
            disprove: onCloseDialog
        }
    }
    componentType.value = UtilAskToDelete;
    dialog.value = true
}
const onCancel = async () => {
    const response = await useEntry().upsertMaterial({
        id: selectedItem.value.id, isDeleted: true
    })
    if (response) {

        await onGetMaterialList();
    }
    dialog.value = false;
}

onMounted(async () => {
    await onGetMaterialList();
})
</script>

<template>
    <v-divider></v-divider>
    <!--	button-->
    <v-list-item class="pa-0">
        <v-row class="pa-2" dense>
            <v-col>
                <v-btn
                    :color="color?.addMaterial"
                    :text="$t('add')"
                    append-icon="mdi-arrow-up-box"
                    block
                    size="large"
                    variant="elevated"
                    @click="onDialog(false)"
                ></v-btn>
            </v-col>
            <v-col>
                <v-btn
                    :color="color?.remainMaterial"
                    :text="$t('return')"
                    append-icon="mdi-arrow-down-box"
                    block
                    size="large"
                    variant="elevated"
                    @click="onDialog(true)"
                ></v-btn>
            </v-col>
        </v-row>
    </v-list-item>
    <v-divider></v-divider>
    <!--	list-->
    <v-list
        class="pa-0 overflow-y-auto"
        height="500"
    >
        <v-overlay
            :model-value="loading"
            contained
        >
            <v-skeleton-loader
                height="68"
                type="list-item-two-line@2"
                width="850"
            >
            </v-skeleton-loader>
        </v-overlay>
        <v-divider></v-divider>
        <template v-if="items.length === 0 && !loading">
            <div>
                <UtilEmpty
                    :size="100"
                    :title="$t('noData')"
                />
            </div>
        </template>
        <template
            v-for="(item, i) in items"
            v-if="items && items.length > 0"
        >
            <v-list-item>
                <template #default>
                    <v-row align="center" justify="space-between" dense>
                        <v-col cols="5">
                            <div class="d-flex flex-row justify-space-around align-center text-capitalize">
                                <div>{{ i + 1 }}-</div>
                                <div>
                                    <v-chip
                                        :color="item.isRemaining ? color?.remainMaterial:color?.addMaterial"
                                        :prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
                                        :text="item.isRemaining ? $t('return')  : $t('give')"
                                        class="font-weight-bold"
                                        size="small"
                                        variant="elevated"
                                    ></v-chip>
                                </div>
                                <UtilDateView
                                    :date="item.updatedAt"
                                    class="text-caption"
                                    format="DD/MM/YYYY hh:mm A"
                                    :show-day="true"
                                />
                            </div>

                        </v-col>
                        <v-col cols="2">
                            <UtilMaterialView
                                :code="item.materialCode"
                                :level="item.netLevel"
                            />
                        </v-col>
                        <v-col>
                            <UtilImage
                                :cover="true"
                                :src="item.photoUrls"
                                :dialog="true"
                                :height="70"
                                :width="70"
                            />
                        </v-col>
                        <v-col>
                            <div class="text-subtitle-1 font-weight-bold"><span
                                v-if="item.weight > 0">+</span>{{ item.weight }}
                            </div>
                        </v-col>
                        <v-col>
                            <UtilNoteView
                                :note="item.note"
                                :width="120"
                            />
                        </v-col>
                        <v-col class="text-end">
                            <v-btn
                                :icon="iconCancel"
                                variant="text"
                                @click="selectToCancel(item)"
                            ></v-btn>
                        </v-col>
                    </v-row>
                </template>
            </v-list-item>
            <v-divider></v-divider>
        </template>
    </v-list>
    <v-dialog
        v-model="dialog"
        persistent
        width="auto"
    >
        <component
            :is="componentType"
            v-bind="eventAndProp.prop"
            v-on="eventAndProp.event"
        />

    </v-dialog>
</template>

<style scoped>

</style>