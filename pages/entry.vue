<script setup lang="ts">
definePageMeta({
    middleware: "protected"
})
const dialog = ref(false);


const categories = await useEntryCategory().list();
const selectedTypeValue = ref<string>();
const onDialog = (type: string) => {
    selectedTypeValue.value = type;
    dialog.value = true;
}
const refFilter = ref<any>(null);
</script>

<template>
    <div class="d-flex flex-row justify-space-between align-center pr-2">
        <EntryFilter ref="refFilter"/>
        <div>
            <v-menu>
                <template v-slot:activator="{props}">
                    <v-btn v-bind="props" append-icon="mdi-arrow-down">
                        {{ $t('addEntry') }}
                    </v-btn>
                </template>
                <template #default>
                    <v-list density="comfortable" class="pa-0">
                        <template v-for="type in categories">
                            <v-list-item
                                    class="text-body-2 "
                                    @click="onDialog(type.id)"
                            >
                                <template #prepend>
                                    {{ type.title }}
                                </template>
                                <template #append>
                                    <v-icon
                                        :color="type.color"
                                    >{{ type.icon }}</v-icon>
                                </template>
                            </v-list-item>
                            <v-divider></v-divider>
                        </template>
                    </v-list>
                </template>
            </v-menu>
        </div>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            fullscreen
            :scrim="false"
            transition="dialog-bottom-transition"
            persistent
        >
            <EntryAdd
                :type="selectedTypeValue"
                @close="args => {
            if(args) {
              refFilter.onSearch();
            }
            dialog = false;
          }"
            />
        </v-dialog>
    </div>
    <v-divider></v-divider>
    <EntryTable/>
</template>

<style scoped>
</style>