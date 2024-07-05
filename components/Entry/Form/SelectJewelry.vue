<script setup lang="ts">
defineProps<{
    items: any[]
}>();
const model = defineModel();
</script>

<template>
    <v-select

        class="font-weight-bold"
        item-color="red"
        append-inner-icon="mdi-ring"
        variant="outlined"
        :placeholder="$t('pick')+$t('jewelry')"
        :items
        item-value="jewelryId"
        item-title="jewelryCode"
        v-model="model"
        hide-details
    >
        <template #selection="{item}">
            <UtilImage :size="64" :src="item.raw.avatarUrl" />
            <span>&nbsp;{{ item.title }}</span>
        </template>
        <template #item="{item, props}">
            <v-list-item v-bind="props">
                <template #prepend>
                    <UtilImage :size="64" :src="item.raw.avatarUrl" />
                </template>
                <template #title>
                    &nbsp;{{ item.title }}
                </template>
            </v-list-item>
        </template>
    </v-select>
</template>

<style scoped>

</style>