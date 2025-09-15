<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	notes: string[],
	title?: string;
	showRq?: boolean;
	disabled?: boolean;
}>(), {
	title: $t('note'),
	showRq: false,
	disabled: false,
});
const emit = defineEmits<{
	(e: 'change', note: string): void;
}>()
const note = ref<string>('');
const inputNote = ref('');
const allNotes = computed<string[]>(() => prop.notes.concat('ផ្សេងៗ'))
const lastIndex = allNotes.value[prop.notes.length];

watchEffect(() => {
	if (note.value === lastIndex) {
		emit('change', inputNote.value)
	} else if (note.value !== lastIndex) {
		emit('change', note.value)
	}
})
</script>

<template>
	<v-select
		:disabled
		:label="title"
		:items="allNotes"
		v-model="note"
		hide-details
	></v-select>
	<v-alert

		density="compact"
		variant="tonal"
		color="warning"
		v-if="!note && prop.showRq"
		icon="mdi-alert-rhombus-outline"
	><span class="text-caption">ទាមទារដាក់ហេតុផល!</span>
	</v-alert>
	<v-textarea
		:disabled="note!== lastIndex"
		:label="$t('remark')"
		rows="2"
		variant="outlined"
		v-model="inputNote"
		hide-details
	/>

</template>

<style scoped>

</style>