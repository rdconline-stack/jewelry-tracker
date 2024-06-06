<script setup lang="ts">

const profile = useState<any>('authProfile');
const fullNameProfile = ref<string>('')
const manu = ref(false);

const logout = async () => {
    await $fetch('/api/logout', {method: 'POST'});
    navigateTo('/login/options');
}
onMounted(async () => {
    const {data} = await $fetch('/api/userProfile');
    if(data) {
        const p = data.profile;
        const config = data.roleConfig || {};
        const views = [...(config.features || []).map((f: any) => f.id), ...(config.views || []).map((v: any) => v.id)];
        const openAuth = data.isGlobal;
        const authorized = true;
        profile.value = {id: data.id, profile: p, config, views, openAuth, authorized};
    }
    if (profile.value) {
        fullNameProfile.value = profile?.value.profile?.firstname + profile?.value.profile?.lastname;
    }
})
</script>

<template>
    <v-menu
        v-model="manu"
        :close-on-content-click="false"
        location="bottom"
    >
        <template #activator="{ props }">
            <v-btn
                variant="tonal"
                v-bind="props"
            >
                <template #prepend>
                    <v-avatar size="35">
                        <UtilImage
                            size="64"
                            :src="profile?.profile?.coverbackground"/>
                    </v-avatar>
                </template>
                <template #append>
                    {{ fullNameProfile }}
                </template>
            </v-btn>
        </template>
        <v-card min-width="200">
            <v-list>
                <v-list-item>
                    <template #prepend>
                        <v-avatar size="50">
                            <UtilImage
                                :src="profile?.profile?.coverbackground"
                                :size="64"
                            />
                        </v-avatar>
                    </template>
                    <template #append>
                        {{ fullNameProfile }}
                    </template>
                </v-list-item>
            </v-list>
        </v-card>
    </v-menu>
</template>

<style scoped>

</style>