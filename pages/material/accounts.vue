<script setup lang="ts">

const accounts = ref<any[] | null>();
const loading = ref(false);
const excludeIds = ref<any[]>();
const getHolder = async () => {
    loading.value = true;
    const data: any = await useMaterial().listHolder();
    accounts.value = data.value
    if (accounts.value && accounts.value.length > 0) {
        excludeIds.value = accounts?.value.map(item => item.userId)
    }
    loading.value = false;
}
const selectUser = async (event: any) => {
    await onCreateHolder(event)
}
const onCreateHolder = async (userId: number) => {
    const res = await useMaterial().upsertHolder({
        userId: userId, isActive: true
    });
    if (res) {
        await getHolder()
    }
}
const routeAccount = (item: any) => {
    navigateTo({
        name: 'material-holder-holder',
        params: {
            holder: item.userId
        }
    })
}
onMounted(() => {
    getHolder();
    useMaterial().listCategory()
    useMaterial().listHolder();
})
</script>

<template>
    <v-sheet
        border
        class="d-flex flex-wrap align-content-start align-baseline align-start ga-2 pa-2"
        :height="$vuetify.display.height - 110"
    >
        <v-card
            v-for="item in accounts"
            :key="item.id"
            border
            elevation="0"
            width="250"
            max-height="80"
            @click="routeAccount(item)"
        >
            <template #prepend>
                <div class="font-weight-bold text-body-2">
                    {{ item.firstname }} {{ item.lastname }}
                </div>
            </template>
            <template #append>
                <v-avatar
                    rounded="0"
                    size="40"
                >
                    <v-img :src="item.coverbackground"></v-img>
                </v-avatar>
            </template>
        </v-card>
        <UtilPickUser
            variant="single"
            :exclude-ids="excludeIds"
            :label="$t('add') + ' ' + $t('stockHolder')"
            @selected="selectUser"
        >
            <template #default="{active}">
                <v-card
                    elevation="0"
                    class="border-dashed bg-light-blue-lighten-5 border-success border-md cursor-grabbing"
                    width="250"
                    max-height="80"
                    @click="active"
                >
                    <template #prepend>
                        <span class="text-body-2">{{ $t('add') + ' ' + $t('stockHolder') }}</span>
                    </template>
                    <template #append>
                        <v-avatar size="40">
                            <v-icon>mdi-account-plus-outline</v-icon>
                        </v-avatar>
                    </template>
                </v-card>
            </template>
        </UtilPickUser>

    </v-sheet>

</template>

<style scoped>

</style>