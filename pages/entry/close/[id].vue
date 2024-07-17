<script setup lang="ts">
import type {LocationQuery} from "vue-router";

definePageMeta({
    validate: async (route) => {
        return typeof route.params.id === 'string' && /^\d+$/.test(route.params.id)
    }
})
const params: LocationQuery = useRoute().params;
const height = ref<number>(380)
const loading = ref(false);
const tab = ref(2);
const detail = ref<any>()
const notes = ref<any[]>([]);
const entryFindById = async () => {
    const data = await useEntry().findById({
        entryId: parseInt(<string>params.id)
    });
    if (data) {
        detail.value = data;
    }
};
onMounted(async () => {
    await entryFindById();
    notes.value = await useEntry().entryNotes({entryId: parseInt(<string>params.id)})
})
const submitData = ref<any>({
    entryId: null,
    photoUrl: null,
    note: {
        description: null,
    },
    isClosed: true
})
provide('submitData', submitData);
const onSubmit = async () => {
    submitData.value.entryId = parseInt(<string>params.id);
    submitData.value.isClosed = true;
    loading.value = true;
    const res = await useEntry().toggleCloseProgress(submitData.value)
    if (res) {
        navigateTo('/entry');
    }
    loading.value = false;
}
</script>

<template>
    <v-card>
        <v-toolbar
            density="compact"
        >
            <v-btn
                icon="mdi-arrow-left"
                to="/entry"
            >
            </v-btn>
            <v-toolbar-title class="text-body-2 font-weight-bold">
            </v-toolbar-title>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                append-icon="mdi-arrow-up-box"
                :text="$t('closeEntry')"
                color="indigo"
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-toolbar>
        <v-divider></v-divider>
        <v-card-text class="pa-0 d-flex flex-row">
            <v-sheet width="900" border>
                <EntryCloseDetail
                    :height="$vuetify.display.height-330"
                    :id="params.id"
                />
            </v-sheet>
            <div class="d-flex flex-fill flex-column">
                <v-tabs
                    v-model="tab"
                    align-tabs="end"
                >
                    <v-tab :value="1">{{ $t('stoneAndMaterial') }}</v-tab>
                    <v-tab :value="2">{{ $t('transaction') }}</v-tab>
                </v-tabs>
                <v-window v-model="tab">
                    <v-window-item :value="1">
                        <div class="d-flex flex-row flex-wrap">
                            <v-sheet class="flex-1-0" border>
                                <EntryCloseMaterial
                                    :height="height"
                                    :id="params.id"
                                />
                            </v-sheet>
                            <v-sheet class="flex-1-0" border>
                                <EntryCloseStone
                                    :height="height"
                                    :id="params.id"
                                />
                            </v-sheet>
                        </div>
                    </v-window-item>
                    <v-window-item
                        :value="2"
                    >
                        <v-sheet border>
                            <EntryNote
                                :item="detail"
                                :notes="notes"
                            />
                        </v-sheet>
                    </v-window-item>
                </v-window>
            </div>
        </v-card-text>
        <EntryCloseSummary
            :detail="detail"
        />
    </v-card>
</template>

<style scoped>

</style>