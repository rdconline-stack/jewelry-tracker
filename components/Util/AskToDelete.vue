<script setup lang="ts">
interface Props {
    text: string;
    type?: "error" | "success" | "warning" | "info" | undefined;
    icon?: string;
    textColor?: string;
}

withDefaults(defineProps<Props>(), {
    type: 'error',
    icon: 'mdi-delete',
    textColor: 'primary',
});
const emit = defineEmits(['confirm', 'disprove'])
const loading = ref(false);
const onConfirm = () => {
    loading.value = true
    emit('confirm');
    loading.value = false;
}
</script>

<template>
    <v-card max-width="500" min-width="300">
        <v-alert
            variant="text"
            density="comfortable"
            :type="type"
            :class="`text-${textColor}`"
            :text="text"
            :icon="icon || 'mdi-trash-can'"
        ></v-alert>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                :text="$t('cancel')"
                variant="text"
                @click="emit('disprove')"
            >
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                :text="$t('submit')"
                variant="flat"
                :color="type"
                :class="`bg-${textColor}`"
                :append-icon="icon"
                :loading="loading"
                @click="onConfirm"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>