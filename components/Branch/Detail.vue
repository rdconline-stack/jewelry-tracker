<script
	setup
	lang="ts"
>

const props = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close'): void
}>()

</script>

<template>
	<v-card>
		<v-toolbar density="compact">
			<template #prepend>
				<v-btn
					variant="tonal"
					rounded
					text="close"
					prepend-icon="mdi-close-circle"
					@click="emit('close')"
				/>
				<h4 class="ml-3 text-uppercase">{{ item.title }}</h4>
			</template>
		</v-toolbar>
		<div>
			{{ item }}
		</div>
	</v-card>
</template>

<style scoped>

</style>