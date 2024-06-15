<script setup lang="ts">
import JewelryGridView from "~/components/Jewelry/GridView.vue";
import JewelryTableFixType from "~/components/Jewelry/Table/FixType.vue";

const filter = ref<any>({
    isManufacturing: null,
    materialCode: null,
    netLevel: null,
    customerGroup: null,
    customerId: null,
    categoryId: null,
    search: null,
});
provide('filter', filter);
const dialog = ref(false);
const viewState = ref<'Grid' | 'Table'>('Grid');
const componentState = shallowRef<any>();
const childRef = ref();
const selectedItem = ref();
const onFilter = () => {
    childRef.value.fetchData();
}
const updateView = (event: 'Grid' | 'Table') => {
    if (event === 'Grid') {
        componentState.value = JewelryGridView
    }
    if (event === 'Table') {
        componentState.value = JewelryTableFixType;
    }
}
onMounted(() => {
    componentState.value = JewelryGridView;
    useMaterial().list();
    useJewelry().categories();
})
const closeDialog = (event: any) => {
    if (event) {
        filter.value.search = event.code;
        childRef.value.fetchData();
    }
    selectedItem.value = null;
    dialog.value = false
}

</script>

<template>
    <div>
        <div class="d-flex flex-row justify-space-between align-center ga-2 pa-3">
            <v-btn-toggle
                v-model="viewState"
                mandatory
                divided
                border
                @update:model-value="updateView"
                selected-class="font-weight-bold bg-indigo"
            >
                <v-btn
                    append-icon="mdi-grid-large"
                    :text="$t('grid')"
                    value="Grid"
                />
                <v-btn
                    append-icon="mdi-format-list-numbered"
                    :text="$t('table')"
                    value="Table"
                />
            </v-btn-toggle>
            <JewelryFilterFixType @filter="onFilter"/>
            <div class="flex-fill text-right">
                <v-btn
                    variant="elevated"
                    elevation="5"
                    color="success"
                    :text="$t('addJewelryFixType')"
                    @click="dialog=true"
                ></v-btn>
            </div>
        </div>
        <component
            :is="componentState"
            @edit="(arg: any) => {
                selectedItem = arg;
                dialog = true;
            }"
            ref="childRef"
        ></component>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            persistent
            width="auto"
            no-click-animation
        >
            <JewelryFormAdd
                :edit="selectedItem"
                @close="closeDialog"

            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>