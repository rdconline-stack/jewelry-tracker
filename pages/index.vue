<template>
    <v-sheet max-width="1200" style="margin: 0 auto" class="d-flex flex-wrap ga-5 pa-5">
        <v-card
            width="300"
            height="200"
            color="primary"
            class="d-flex align-center justify-center"
            v-for="link in useMenu().list()"
            :to="link.link"
        >
            <v-card-text class="py-0">
                <v-row align="center" no-gutters>
                    <v-col
                            class="text-h6"
                    >
                        {{link.title}}
                    </v-col>

                    <v-col class="text-right" cols="6">
                        <v-icon
                            :icon="link.icon"
                            size="88"
                        ></v-icon>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-sheet>
</template>

<script setup>
</script>

<style scoped>

</style>