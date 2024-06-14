<script lang="ts" setup>

const menu: Ref<any[]> = ref(useMenu().list())
const notify = useState('notify');
onMounted(() => {
    useNotify().list();
})

</script>


<template>
    <v-layout>
        <v-app-bar
                color="primary"
                density="compact"
                elevation="1"
        >
            <template v-slot:prepend>
                <v-btn variant="tonal" icon="mdi-home" :href="useRuntimeConfig().public.mainAppLink"></v-btn>
            </template>
            <template v-slot:append>
                <template v-for="m in menu">
                    <v-btn
                            variant="text"
                            :prepend-icon="m.icon"
                            :to="m.link"
                    >
                        <v-badge
                                color="error"
                                :content="notify ? notify[m.notify] : 0"
                                :model-value="!!(notify && notify[m.notify])"
                                floating
                                bordered
                        >
                            {{ m.title }}
                        </v-badge>

                    </v-btn>&nbsp;
                </template>
                <v-divider vertical class="mx-3"></v-divider>
                <LayoutMyProfile/>
                <v-divider vertical class="mx-3"></v-divider>
                <div>
                    <UtilLanguage/>
                </div>
            </template>

        </v-app-bar>
        <v-main>
            <slot></slot>
        </v-main>

    </v-layout>
</template>

<style scoped></style>
