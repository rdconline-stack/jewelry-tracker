<script setup lang="ts">
interface Props {
    title: string;
}

const props = defineProps<Props>();
const emits = defineEmits(['confirm', 'disprove']);
</script>

<template>
    <v-card>
        <v-card-title
            class="text-body-2 font-weight-bold"
        >
            <v-icon>mdi-snowflake</v-icon>
            &nbsp;
            {{ title }}
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-1">
            <slot
                name="body"
            >
            </slot>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                :text="$t('cancel')"
                variant="tonal"
                @click="emits('disprove')"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                :text="$t('submit')"
                variant="elevated"
                color="success"
                @click="emits('confirm')"
            ></v-btn>
        </v-card-actions>
    </v-card
    >
</template>

<style scoped>

</style>