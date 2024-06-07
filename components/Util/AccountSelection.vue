<script setup lang="ts">
withDefaults(defineProps<{
    isGrid: boolean;
    icon: string;
    title: string;
}>(), {
    isGrid: false,
    icon: '',
})
const emits = defineEmits(['selected:id', 'selected:holder'])
const dialog = ref(false);
const holders = useState<any[]>('holders');
const selectedHolder = ref<any>()
const active = () => {
    dialog.value = true;
}
const updateSelect = () => {
    emits('selected:id', selectedHolder.value.id);
    emits('selected:holder', selectedHolder.value)
    dialog.value = false
}
</script>

<template>
    <slot
        :active="active"
    ></slot>
    <v-dialog
        v-model="dialog"
        width="450"
    >
        <v-card>
            <v-card-title class="text-body-2 d-flex ga-2 align-center font-weight-bold">
                <v-icon :icon="icon"/>
                <span>{{ title }}</span>
            </v-card-title>
            <v-divider></v-divider>
            <v-list
                class="pa-0"
                height="500"
                color="indigo"
                @update:selected="value => {
                    selectedHolder = value[0]
                }"
            >
                <v-list-item
                    v-for="item in holders"
                    :key="item.id"
                    :value="item"
                    class="border-b font-weight-bold"
                >
                    <template #prepend>
                        {{ item.firstname }} {{ item.lastname }}
                    </template>
                    <template #append>
                        <v-avatar size="70">
                            <UtilImage
                                :dialog="false"
                                :aspect-ratio="1"
                                :src="item.coverbackground"
                            />
                        </v-avatar>
                    </template>
                </v-list-item>
            </v-list>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    :text="$t('close')"
                    @click="dialog=false"
                />
                <v-spacer></v-spacer>
                <v-btn
                    :disabled="!selectedHolder"
                    variant="flat"
                    :text="$t('transferTo')"
                    :append-icon="icon"
                    @click="updateSelect"
                />
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>

</style>