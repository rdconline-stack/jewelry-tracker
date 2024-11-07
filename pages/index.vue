<template>
    <v-sheet max-width="1200" style="margin: 0 auto" class="d-flex flex-wrap ga-5 pa-5">
        <v-card width="300" height="200" color="blue-darken-3" class="d-flex align-center justify-center"
            :href="useRuntimeConfig().public.mainAppLink">
            <v-card-text class="py-0">
                <v-row align="center">
                    <v-col class="text-h6">
                        {{ $t('backToMainSystem') }}
                    </v-col>

                    <v-col class="text-right">
                        <v-icon icon="mdi-home" size="88"></v-icon>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
        <template v-for="link in menues">
            
            <v-card v-if="(link.children || []).length == 0" width="300" height="200" color="primary"
                class="d-flex align-center justify-center" :to="link.link">
                <v-card-text class="py-0">
                    <v-row align="center">
                        <v-col class="text-h6">
                            {{ link.title }} {{ link.children?.length }}
                        </v-col>

                        <v-col class="text-right">
                            <v-badge color="error" :content="notify ? notify[link.notify] : 0"
                                :model-value="!!(notify && notify[link.notify])" floating offset-x="15" bordered>
                                <v-icon :icon="link.icon" size="88"></v-icon>
                            </v-badge>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
            <v-menu open-on-click v-else>
                <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" width="300" height="200" color="primary"
                        class="d-flex align-center justify-center">
                        <v-card-text class="py-0">
                            <v-row align="center">
                                <v-col class="text-h6">
                                    {{ link.title }}
                                </v-col>

                                <v-col class="text-right">
                                    <v-badge color="error" :content="notify ? notify[link.notify] : 0"
                                        :model-value="!!(notify && notify[link.notify])" floating offset-x="15"
                                        bordered>
                                        <v-icon :icon="link.icon" size="88"></v-icon>
                                    </v-badge>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-btn>
                    <!-- <v-btn variant="text" v-bind="props" :prepend-icon="icon" append-icon="mdi-menu-down">
                        <v-badge color="error" :content="totalNotify" :model-value="(totalNotify > 0)" floating
                            bordered>
                            <span>{{ title }}</span> {{ devOnly ? '(dev)' : '' }}
                        </v-badge>
                    </v-btn> -->
                </template>

                <v-list>
                    <v-list-item v-for="(item, index) in link.children" :value="item.link" :key="index" :to="item.link"
                        class="text-primary">
                        <template #prepend>
                            <v-icon :icon="item.icon" />
                        </template>
                        <v-list-item-title>{{ item.title }}</v-list-item-title>
                        <template #append>
                            <v-chip v-if="!!(notify && notify[item.notify])" density="comfortable"
                                color="red">
                                {{ notify ? notify[item.notify] : 0 }}
                            </v-chip>
                        </template>
                    </v-list-item>
                </v-list>
            </v-menu>
        </template>
    </v-sheet>
    <div class="position-fixed bottom-0 mb-2 ml-2 rounded bg-primary">
        <LayoutMyProfile />
    </div>
</template>

<script setup>
definePageMeta({
    layout: false
})
const notify = useState('notify');
const menues = useMenu().list;
onMounted(() => {
    useNotify().list();
})
</script>

<style scoped></style>