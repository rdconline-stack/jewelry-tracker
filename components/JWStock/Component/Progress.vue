<script
	setup
	lang="ts"
>
defineProps<{
	filter: any
}>()
</script>

<template>
	<div class="d-flex flex-row">
		<v-sheet
			width="500"
			class="fill-height bg-indigo h-100 pa-2"
		></v-sheet>
		<div class="flex-fill bg-white">
			<pre>Progress</pre>
			<div>{{ filter }}</div>
		</div>
	</div>
</template>

<style scoped>

</style>