<script setup lang="ts">

withDefaults(defineProps<{
	icon?: string;
	title?: string;
	note?: string;
	type?: 'warning' | 'error' | 'success'
}>(),{
})
const loading = ref(false)
const emit = defineEmits<{
	(e: 'cancel'): void;
	(e: 'confirm'): void;
}>()
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 d-flex flex-row align-center ga-2">
			<v-icon :icon />
			<b>{{title}}</b>
		</v-card-title>
		<v-card-text class="pa-2">
			<v-alert
				variant="tonal"
				:type="type"
			>{{note}}</v-alert>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				variant="tonal"
				:text="$t('cancel')"
				@click="emit('cancel')"
			/>
			<v-spacer />
			<v-btn
				:disabled="loading"
				:loading="loading"
				:text="$t('confirm')"
				variant="elevated"
				color="indigo"
				@click="emit('confirm')"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>