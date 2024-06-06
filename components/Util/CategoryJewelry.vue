<script setup lang="ts">
import {categoryIcon} from "~/types/util";
withDefaults(defineProps<{title?: string}>(),{
    title: $t('select') + ' ' + $t('type')
});
const emit = defineEmits(['close']);
const categories = ref<any[]>();
const selectCategory = ref(null);
const categoryIconMap = ref<any>({});
categoryIcon.forEach(item => {
    categoryIconMap.value[item.value] = item;
});
const updatedSelect = (event: any) => {
    selectCategory.value = event[0];
    console.log('Event', selectCategory.value)
}
onMounted(async ()=>{
    categories.value = (await useJewelry().categories()).value;
})
</script>

<template>
    <v-card
        width="400"
    >
        <v-card-title class="text-body-2 d-flex ga-3 align-center font-weight-bold">
            <v-icon>mdi-arrow-right-circle</v-icon>
            <span>{{title}}</span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-list
                class="pa-0"
                v-model="selectCategory"
                color="indigo"
                select-strategy="single-independent"
                @update:selected="updatedSelect"
            >
                <v-list-item
                    class="border-b"
                    v-for="item in categories"
                    :key="item.id"
                    :value="item"
                >
                    <template #prepend>
                        {{item.code}}-{{item.description}}
                    </template>
                    <template #append>
                        <v-icon>{{categoryIconMap[item.code].icon}}</v-icon>
                    </template>
                </v-list-item>
            </v-list>

        </v-card-text>
        <v-card-actions>
            <v-btn
                :text="$t('close')"
                @click="emit('close', null)"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="flat"
                :disabled="!selectCategory"
                :text="$t('select')"
                @click="emit('close', selectCategory)"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>