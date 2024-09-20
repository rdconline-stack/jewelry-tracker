<script setup>
const props = defineProps(['status']);
const colorStatus = computed(() => {
	switch (props.status) {
		case 'deleted':
			return 'error'
		case 'wax':
			return 'warning'
		default:
			return 'indigo'
	}
});
</script >

<template >
	<slot :color="colorStatus"/>
</template >
<style scoped>

</style >