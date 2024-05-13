<script setup lang="ts">
interface Props {
    item: any;
}
const props = defineProps<Props>()
</script>

<template>
    <div v-if="!item.isFrozen">
        <v-chip
            v-if="!item.isFinished"
            append-icon="mdi-account-clock-outline"
            color="warning"
            :text="$t('progress')"
        ></v-chip>
        <v-chip
            v-if="item.isFinished"
            append-icon="mdi-check-circle-outline"
            color="success"
            :text="$t('finished')"
        ></v-chip>
    </div>
    <v-chip
        v-if="item.isFrozen"
        append-icon="mdi-snowflake"
        :text="$t('freeze')"
        variant="flat"
        color="indigo-lighten-4"
    >
    </v-chip>
</template>

<style scoped>

</style>