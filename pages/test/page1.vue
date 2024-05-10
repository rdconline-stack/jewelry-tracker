<script setup lang="ts">
const route = useRoute();
</script>

<template>
	<div>
		Page 1: {{ route.query}}
	</div>
</template>

<style scoped>

</style>