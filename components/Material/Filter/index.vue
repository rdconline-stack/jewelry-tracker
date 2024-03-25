<script setup lang="ts">
const dialog = ref(false);
const filter = ref<any>({});
const pickUserRef = ref(null);

</script>

<template>
    <div class="d-flex flex-row align-center pa-3 ga-2">
        <v-sheet width="200">
            <v-select
                variant="outlined"
                density="comfortable"
                label="អ្នកកាន់ស្តុក"
                prepend-inner-icon="mdi-account-star"
                hide-details
            >
            </v-select>
        </v-sheet>
        <v-sheet width="200">
            <v-text-field
                variant="outlined"
                density="comfortable"
                label="ស្វែងរក"
                hide-details
            >
            </v-text-field>
        </v-sheet>
        <v-btn
            variant="elevated"
            icon="mdi-magnify"
        ></v-btn>
        <v-spacer></v-spacer>
        <v-btn
            text="បង្កើតអ្នកកាន់ស្តុក"
            prepend-icon="mdi-account-plus-outline"
            variant="tonal"
            color="indigo"
            class="font-weight-bold"
            elevation="5"
            @click="()=> {
                pickUserRef.activateDialog();
            }"
        ></v-btn>
        <v-sheet class="d-none">
            <UtilPickUser ref="pickUserRef" variant="single"/>
        </v-sheet>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            persistent
            width="600"
            no-click-animation
        >
            <MaterialFormAddAccountStock
                @close="args => {
                    if(args) {
                        dialog = false;
                        console.log(args)
                    }
                    else {
                        dialog = false
                    }
                }"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>