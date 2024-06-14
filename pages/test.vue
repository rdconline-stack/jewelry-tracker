<script setup lang="ts">
import {useGoTo} from "vuetify";
import TestLoading from '~/components/Test/Loading.vue'
import {useDateFormat} from "@vueuse/core";

const goTo = useGoTo();
const loading = ref(false);
const TestParent = defineAsyncComponent({
    loader: () => import('~/components/Test/Parent.vue'),
    loadingComponent: TestLoading,
    delay: 2000,
    timeout: 2000,
})
const realTime = computed(() => new Date.now())
const vFocus = {
    $mount: (el) => el.focus()
}
</script>

<template>
    <v-container fluid class="h-auto bg-orange-lighten-5 ga-2 d-flex flex-row">
        <v-sheet
            width="300"
            height="300"
            class="position-sticky"
        >
            <v-list class="pa-0">
                <v-list-item
                    @click="goTo('#section1', {
					duration: 300,
					offset: -50
				})">
                    section 1

                </v-list-item>
                <v-divider></v-divider>
                <v-list-item
                    @click="goTo('#section2', {
					duration: 300,
					offset: -50
					
				})">
                    section 2
                </v-list-item>
                <v-divider></v-divider>
            </v-list>
        </v-sheet>
        <div class="flex-fill d-flex flex-column">
            <v-sheet class="pa-3" height="1000" id="section1">
                <h3>section 1</h3>
                <TestParent/>
                <v-text-field v-focus label="focus"/>
                {{ useDateFormat(new Date(), 'hh:mm:ss A').value }}
            </v-sheet>
            <v-sheet height="1000" id="section2">
                section 2
            </v-sheet>
        </div>
    </v-container>
</template>