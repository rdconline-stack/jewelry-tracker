<script setup lang="ts">
definePageMeta({
    middleware: "protected"
})
const query = useRoute().query;
const loading = ref(false);
const onSubmit = () => {
    loading.value = true;
    setInterval(() => {
        loading.value = false;
    }, 700);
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
                text="បិតបញ្ជី"
                color="indigo"
                :loading="loading"
                @click="onSubmit"
            ></v-btn>
        </v-toolbar>
        <v-divider></v-divider>
        <v-card-text class="pa-0 d-flex flex-row">
            <v-sheet width="900" border>
                <EntryCloseDetail
                    :height="$vuetify.display.height-157"
                    :id="query.id"
                />
            </v-sheet>
            <div class="d-flex flex-column">
                <div class="d-flex flex-row">
                    <v-sheet border height="600">
                        <EntryCloseMaterial
                            :id="query.id"
                        />
                    </v-sheet>
                    <v-sheet border height="600"  width="400">
                        <EntryCloseStone
                            :id="query.id"
                        />
                    </v-sheet>
                </div>
            </div>
            <!--                        <v-col>-->
            <!--                        </v-col>-->
            <!--                        <v-col>-->
            <!--                            <v-sheet border height="600">-->
            <!--                                <EntryCloseSpare-->
            <!--                                    :id="query.id"-->
            <!--                                />-->
            <!--                            </v-sheet>-->
            <!--                        </v-col>-->
            <!--                    </v-row>-->
            <!--                    -->
            <!--                    <v-sheet class="mt-2" :height="$vuetify.display.height - 673" border>-->
            <!--                        <EntryCloseSummary-->
            <!--                        />-->
            <!--                    </v-sheet>-->
        </v-card-text>
    </v-card>
</template>

<style scoped>

</style>