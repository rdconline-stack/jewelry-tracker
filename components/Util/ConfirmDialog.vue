<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'cancel'): void;
	(e: 'confirm'): void;
}>();
const loading = defineModel('loading', {
	default: false,
})

</script>

<template>
	<v-card
		min-width="300"
	>
		<div>
			<slot></slot>
		</div>
		<v-divider/>
		<v-card-actions>
			<v-btn
				text="cancel"
				@click="emit('cancel')"
			></v-btn>
			<v-spacer/>
			<v-btn
				:disabled="loading"
				:loading
				variant="flat"
				append-icon="mdi-check-circle"
				@click="emit('confirm')"
			>OK
			</v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>