<script setup lang="ts">
const items = ref<any[]>([])
</script>

<template>
	<div class="d-flex flex-row">
		<div class="flex-fill">
			<POSTableObtainable />
		</div>
		<v-sheet border width="800">
			<POSTableCarted
				:items
			/>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>