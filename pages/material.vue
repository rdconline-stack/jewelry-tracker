<script setup lang="ts">

definePageMeta({
    middleware: "protected"
});

interface AccountMaterialStock {
    id: number;
    name: string;
    avatarUrl: string;
    currentStock: number;
}

const accounts = ref<AccountMaterialStock[]>([
    {
        id: 1,
        name: 'Lita',
        avatarUrl: 'https://i.pinimg.com/564x/be/aa/5b/beaa5b7753d236242280a1b2a11a6f16.jpg',
        currentStock: 540,
    },
    {
        id: 2,
        name: 'Lim Chhunly',
        avatarUrl: 'https://i.pinimg.com/564x/b8/5e/9d/b85e9df9e9b75bcce3a767eb894ef153.jpg',
        currentStock: 1241,
    },
    {
        id: 3,
        name: 'A Mary',
        avatarUrl: 'https://i.pinimg.com/564x/0a/92/ae/0a92ae05ebd34341abac4966f05cccbf.jpg',
        currentStock: 200,
    },
    {
        id: 4,
        name: 'ស័ង',
        avatarUrl: 'https://i.pinimg.com/564x/e1/f6/65/e1f665a8ac29dc8e724209db767533c9.jpg',
        currentStock: 2540,
    },
]);
const dialog = ref(false);
const selectedAccount = ref<any>(null);
const onDetail = (account: AccountMaterialStock) => {
    dialog.value = true
    selectedAccount.value = account;
}
const users = await useUser().list();
</script>

<template>
    <div>
        <MaterialFilter/>
        <v-sheet
            class="bg-indigo-lighten-5 d-flex flex-wrap ga-2 pa-2"
            :height="$vuetify.display.height - 120"
        >
            <template v-for="account in accounts">
                <v-card elevation="4" width="220" height="130" @click="onDetail(account)">
                    <v-card-title class="text-body-2 font-weight-bold d-flex flex-row">
                        <div>
                            {{account.name}}
                        </div>
                        <v-spacer></v-spacer>
                        <div>
                            <v-avatar size="60">
                                <v-img
                                    :src="account.avatarUrl"
                                ></v-img>
                            </v-avatar>
                        </div>
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-actions class="text-body-2">
                        <div>
                            ស្តុកបច្ចុប្បន្ន៖
                        </div>
                        <v-spacer></v-spacer>
                        <div class="font-weight-bold">{{ account.currentStock }}</div>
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