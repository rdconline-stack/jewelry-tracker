<script setup lang="ts">
interface Props {
    id?: number;
    type?: string;
    code?: string;
    photoUrl?: string;
    size?: string;
    grade?: string;
    weight?: number;
    materialCode?: string;
    netLevel?: number;
}

const props = defineProps<Props>()
const dialog = ref(false);
const onDetail = () => {
    dialog.value = true
}
</script>

<template>
    <v-card @click="onDetail" elevation="2" class="d-flex flex-row align-center pa-1" max-width="300">
        <UtilImage
            :height="70"
            :width="100"
            :src="photoUrl"
            :dialog="false"
            :cover="true"
        />
        <div class="flex-fill d-flex flex-column  px-2">
            <div class="font-weight-bold text-uppercase">{{ code }}</div>
            <div>ទំហំ៖{{ grade + '-' + size }} <UtilMaterialView size="small" :code="materialCode" :level="netLevel" /></div>
            <div>ទម្ងន់៖ <b>{{ weight }}</b></div>
        </div>
    </v-card>
    <div>
        <v-dialog
            v-if="id"
            persistent
            v-model="dialog"
            width="350"
        >
            <v-card>
                <v-card-title class="text-body-2">
                    <span>Info <b>{{code}}</b></span>
                </v-card-title>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        text="close"
                        @clicc="arg => {
                            dialog = false
                        }"
                    ></v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>