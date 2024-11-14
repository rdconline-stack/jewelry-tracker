<script
	setup
	lang="ts"
>
interface Props {
	note: string | null;
	height?: number;
	width?: number;
}

const prop = defineProps<Props>();
const viewNote = computed(() => {
	return prop.note?.split(';')
})
</script>

<template>
	<v-card
		:width="width || 100"
		:height="height || 50"
		border
		class="overflow-y-auto"
		variant="text"
	>
		<v-card-text
			class="pa-1 text-caption text-left font-weight-light"
			v-if="viewNote"
		>
			<div v-for="note in viewNote"><span
				v-if=" viewNote?.length > 1"
				class="font-weight-bold"
			>* </span>{{ note }}
			</div>
		</v-card-text>
	</v-card>
</template>

<style scoped>

</style>