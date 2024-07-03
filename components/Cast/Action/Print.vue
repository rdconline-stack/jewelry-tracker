<script setup lang="ts">
const emit = defineEmits<{
	(e: 'close', item: any | null): void;
}>()
</script>

<template>
	<v-card>
		hello
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>