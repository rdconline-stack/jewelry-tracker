<template>
    <suspense>
        <v-card v-if="categoryMap[prop.categoryId]">

            <div class="d-flex flex-row">
                <div class="flex-fill px-1">
                    <EntryFormPickJewelry />
                </div>
                <v-sheet width="800" border class="ma-2" elevation="5">
                    <JewelryTablePicked
                            @edit="onPick(submit.details[$event], $event)"
                    >
                        <template #bottom>
                            <v-divider></v-divider>
                            <div class="d-flex flex-row align-center pa-3">
                                <v-sheet width="300">
                                    <UtilPickStaff
                                            variant="multi"
                                            :label="$t('jewellerPicked')"
                                            @selected="arg=> {
                                            submit.jewellerIds = arg;
                                        }"
                                            @clear="submit.jewellerIds = null"
                                    >
                                        <template #info="{item}">
                                            <div v-if="mapCountEntry[item.id]>0">
                                                <v-icon>mdi-note-alert</v-icon>
                                                <span class="font-weight-bold"> x {{ mapCountEntry[item.id] }}</span>
                                            </div>

                                        </template>
                                    </UtilPickStaff>
                                </v-sheet>
                                <v-divider vertical class="mx-5"></v-divider>
                                <v-sheet>
                                    <UtilUploadMulti
                                            @selected="args => {
                                            submit.photos = args;
                                        }"
                                    />
                                </v-sheet>
                                <v-divider vertical class="mx-5"></v-divider>
                                <v-sheet class="flex-fill">
                                    <v-btn
                                            block
                                            color="indigo"
                                            :disabled="validateSubmit"
                                            :loading="loading"
                                            @click="onSubmit"
                                    >{{ $t('submit') }}
                                    </v-btn>
                                </v-sheet>
                            </div>
                        </template>
                    </JewelryTablePicked>
                </v-sheet>
            </div>
        </v-card>
        <template #fallback>
            Loading...
        </template>
    </suspense>
</template>

<script setup>
definePageMeta({
    layout: false,
    validate: async (route) => {
        return typeof route.params.id === 'string' && /^\d+$/.test(route.params.id)
    }
});
</script>

<style scoped>

</style>