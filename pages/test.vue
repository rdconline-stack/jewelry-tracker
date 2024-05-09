<script setup lang="ts">
definePageMeta({
	middleware: "protected"
});



const id = ref<number>(10);
const news = ref<string>("this is abc new!")
</script>

<template>
	<div class="pa-2">
		<TestChart />
		<TestParent :id :news>
			<TestChild></TestChild>
		</TestParent>
	</div>
</template>