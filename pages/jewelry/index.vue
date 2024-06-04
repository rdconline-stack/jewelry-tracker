<script setup lang="ts">
import JewelryGridView from "~/components/Jewelry/GridView.vue";
import JewelryTableFixType from "~/components/Jewelry/Table/FixType.vue";

const dialog = ref(false);
const closeDialog = (event: any) => {
    if (event) {
        childRef.value.fetchData();
    }
    dialog.value = false
}
const viewState = ref<'Grid' | 'Table'>('Grid');
const componentState = shallowRef<any>();
const childRef = ref();
const filterData = ref<any>();
const onFilter = (event: any) => {
    filterData.value = event;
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
onMounted(()=> {
    componentState.value = JewelryGridView
})

</script>

<template>
    <div>
        <div class="d-flex flex-row justify-space-between align-center pa-3">
            <v-btn-toggle
                v-model="viewState"
                mandatory
                @update:model-value="updateView"
            >
                <v-btn
                    :text="$t('grid')"
                    value="Grid"
                />
                <v-btn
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
            v-model="filterData"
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
                @close="closeDialog"

            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>