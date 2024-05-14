<script setup lang="ts">
const categories = ref<any>([]);
onMounted(async () => {
    categories.value = (await useEntryCategory().list()).value;
})
</script>

<template>
    <div class="d-flex flex-row justify-space-between align-center pr-2">
        <EntryFilter/>
        <div>
            <v-menu>
                <template v-slot:activator="{props}">
                    <v-btn v-bind="props" append-icon="mdi-arrow-down">
                        {{ $t('addEntry') }}
                    </v-btn>
                </template>
                <template #default>
                    <v-list density="comfortable" class="pa-0">
                        <v-list-item
                                v-for="type in categories"
                                class="text-body-2 "
                                :to="`/entry/add?categoryId=${type.id}`"
                        >
                            <template #prepend>
                                {{ type.title }}
                            </template>
                            <template #append>
                                <v-icon
                                        :color="type.color"
                                >{{ type.icon }}
                                </v-icon>
                            </template>
                        </v-list-item>
                    </v-list>
                </template>
            </v-menu>
        </div>
    </div>
    <v-divider></v-divider>
    <EntryTable/>
</template>

<style scoped>
</style>