<script
	setup
	lang="ts"
>
const print = () => {
}
</script>

<template>
	
	<slot
		name="action"
		:print="print"
	/>
</template>

<style scoped>

</style>