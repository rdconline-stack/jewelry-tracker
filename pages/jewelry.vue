<script setup lang="ts">

definePageMeta({
    middleware: "protected"
});
const tableRef = ref<any>(null);

</script>

<template>
    <div>
        <div class="d-flex flex-row align-center justify-space-between pa-3">
            <JewelryFilterFixType/>
            <v-dialog
                persistent
                width="auto"
            >
                <template #activator="{props}">
                    <v-btn
                        variant="elevated"
                        text="បន្ថែមគ្រឿងជួសជុល"
                        v-bind="props"
                    ></v-btn>
                </template>
                <template #default="{isActive}">
                    <JewelryFormAdd
                        @close="args => {
                            if(args) {
                                tableRef.fetchData();
                                isActive.value = false
                            }
                                isActive.value = false
                        }"
                    />
                </template>
            </v-dialog>
        </div>
        <v-divider></v-divider>
        <JewelryTableFixType ref="tableRef"/>
    </div>
</template>

<style scoped>

</style>