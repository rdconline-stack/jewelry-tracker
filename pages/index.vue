<template>
    <v-sheet max-width="1200" style="margin: 0 auto" class="d-flex flex-wrap ga-5 pa-5">
        <v-card
            width="300"
            height="200"
            color="blue-darken-3"
            class="d-flex align-center justify-center"
            :href="useRuntimeConfig().public.mainAppLink"
        >
            <v-card-text class="py-0">
                <v-row align="center" >
                    <v-col
                        class="text-h6"
                    >
                        {{$t('backToMainSystem')}}
                    </v-col>

                    <v-col class="text-right">
                        <v-icon
                            icon="mdi-home"
                            size="88"
                        ></v-icon>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
        <v-card
            width="300"
            height="200"
            color="primary"
            class="d-flex align-center justify-center"
            v-for="link in menues"
            :to="link.link"
        >
            <v-card-text class="py-0">
                <v-row align="center">
                    <v-col
                            class="text-h6"
                    >
                        {{link.title}}
                    </v-col>

                    <v-col class="text-right">
                        <v-badge
                            color="error"
                            :content="notify ? notify[link.notify] : 0"
                            :model-value="!!(notify && notify[link.notify])"
                            floating
                            offset-x="15"
                            bordered
                        >
                            <v-icon
                                :icon="link.icon"
                                size="88"
                            ></v-icon>
                        </v-badge>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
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

<style scoped>

</style>