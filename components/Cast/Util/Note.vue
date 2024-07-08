<script setup lang="ts">

const prop = defineProps<{
	notes: string[]
}>();
const emit = defineEmits<{
	(e: 'change', note: string): void;
}>()
const note = ref<string>('');
const inputNote = ref('');
const allNotes = computed<string[]>(()=>{
	const notes = prop.notes;
	notes.push('ផ្សេងៗ');
	return notes;
});
const lastIndex = allNotes.value[prop.notes.length - 1];

watchEffect(()=>{
	if (note.value === lastIndex){
		emit('change', inputNote.value)
	}
	else if(note.value!== lastIndex){
		emit('change', note.value)
	}
})
</script>

<template>
	<v-select
		:label="$t('note')"
		:items="allNotes"
		variant="outlined"
		v-model="note"
	></v-select>
	<v-textarea
		:disabled="note!== lastIndex"
		:label="$t('remark')"
		rows="2"
		variant="outlined"
		v-model="inputNote"
	/>
</template>

<style scoped>

</style>