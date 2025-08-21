<script
	setup
	lang="ts"
>
interface Props {
	note: string;
	textColor?: string;
	height?: number | string;
	width?: number | string;
}

const prop = withDefaults(defineProps<Props>(), {
	note: '',
	width: 120,
	height: 50
});
const viewNote = computed(() => {
	return prop.note?.split(';')
})
</script>

<template>
	<v-card
		:width="width"
		:height
		border
		class="overflow-y-auto"
		:class="`text-${textColor}`"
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