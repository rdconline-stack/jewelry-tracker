<script setup lang="ts">


definePageMeta({
    middleware: "protected"
});
const tableRef = ref<any>(null);
const dialog = ref(false);
const openDialog = () => {
    dialog.value = true;
}
const closeDialog = (event: any) => {
    if (event) {
        tableRef.value.fetchData();
    }
    dialog.value = false
}
</script>

<template>
    <div>
        <div class="d-flex flex-row align-center justify-space-between pa-3">
            <JewelryFilterFixType/>
            <v-btn
                variant="elevated"
                elevation="5"
                color="success"
                :text="$t('addJewelryFixType')"
                @click="openDialog"
            ></v-btn>
        
        </div>
        <v-divider></v-divider>
        <JewelryTableFixType ref="tableRef"/>
        <v-dialog
            v-model="dialog"
            persistent
            width="auto"
            no-click-animation
        >
            <JewelryFormAdd
                v-if="dialog"
                @close="closeDialog"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>