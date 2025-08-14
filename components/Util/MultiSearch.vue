<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	width?: number;
	autoFocus?: boolean;
}>(), {
	autoFocus: false,
	width: 200
})
const type = defineModel<'order' | 'jewelry'>('type', {
	default: 'jewelry'
});
const modelValue = defineModel('value', {
	default: null,
});
const emit = defineEmits<{
	(e: 'keydown:enter'): void,
}>()
</script>

<template>
	<v-text-field
		:width
		hide-details
		:autofocus="autoFocus"
		placeholder="Search"
		v-model="modelValue"
		@keydown.enter="emit('keydown:enter')"
	>
		<template #prepend-inner>
			<v-btn
				v-tooltip="'ចុចដើម្បីរកតាមលេខបញ្ជី'"
				v-if="type === 'jewelry'"
				variant="text"
				icon="mdi-music-accidental-sharp"
				@click="type = 'order'"
			></v-btn>
			<v-btn
				v-tooltip="'ចុចដើម្បីរកតាមលេខគ្រឿង'"
				v-if="type === 'order'"
				variant="text"
				icon="mdi-clipboard-list-outline"
				@click="type = 'jewelry'"
			></v-btn>
			:
		</template>
	
	</v-text-field>
</template>

<style scoped>

</style>