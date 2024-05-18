<script setup lang="ts">
defineProps<{
	items: any;
}>()
const print = () => {
	printElement('paper')
}
</script>

<template>
	<div>
		<slot
			:print="print"
		/>
	</div>
	<div class="d-none">
		<div id="paper">
			entry paper
		</div>
	</div>
</template>

<style scoped>

</style>