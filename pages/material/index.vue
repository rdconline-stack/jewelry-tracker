<script setup lang="ts">

definePageMeta({
    middleware: "protected"
});
const accounts = ref<any[] | null>();
const dialog = ref(false);
const loading = ref(false);
const selectedAccount = ref<any>(null);

const getHolder = async () => {
    loading.value = true;
    const data: any = await useMaterial().listHolder();
    accounts.value = data.value
    loading.value = false;
}
const onDetail = (account: any) => {
    dialog.value = true
    // selectedAccount.value = account;
    useRouter().navigate(`/material/${account.id}`)
}
const filter = useState('materialFilter')
if (filter){
    getHolder()
}
onMounted(() => {
    getHolder();
})
</script>

<template>
    <div>
        <MaterialFilter />
        <v-sheet
            class="bg-indigo-lighten-5 d-flex flex-wrap ga-2 pa-2"
            :height="$vuetify.display.height - 120"
        >
            <v-overlay
                :model-value="loading"
                class="align-center justify-center"
                contained
            >
                <v-progress-circular
                    color="primary"
                    size="64"
                    indeterminate
                ></v-progress-circular>
            </v-overlay>
            <template v-if="accounts && accounts.length === 0 && !loading">
                <div class="w-100 d-flex  flex-row justify-center py-2 font-weight-light  text-error">
                    <v-chip
                        label
                        variant="tonal"
                        color="error"
                        append-icon="mdi-account-off"
                        text="គ្មានទិន្នន័យ"
                        size="large"
                        class="text-body-2"
                    ></v-chip>
                </div>
            </template>
            <template v-if="accounts && accounts.length > 0" v-for="item in accounts">
                <v-card
                        elevation="4"
                        width="220" height="130"
                        :to="`/material/${item.id}`"
                >
                    <v-card-title class="text-body-2 font-weight-bold d-flex flex-row">
                        <div>
                            {{ item.firstname }} {{ item.lastname }}
                        </div>
                        <v-spacer></v-spacer>
                        <div>
                            <v-avatar size="60">
                                <UtilImage
                                    :src="item.coverbackground"
                                    />
                            </v-avatar>
                        </div>
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-actions class="text-body-2">
                        <div>
                            ស្តុកបច្ចុប្បន្ន៖
                        </div>
                        <v-spacer></v-spacer>
                        <div class="font-weight-bold">{{ item.currentStock || 0}}</div>
                    </v-card-actions>
                </v-card>
            </template>
        </v-sheet>
        <div>
            <v-dialog
                fullscreen
                v-model="dialog"
                persistent
                no-click-animation
            >
                <MaterialDetail
                    :account="selectedAccount"
                    @close="args => {
                        dialog = false;
                    }"
                />
            </v-dialog>
        </div>
    
    </div>
</template>

<style scoped>

</style>