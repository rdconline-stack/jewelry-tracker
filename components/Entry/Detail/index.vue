<script
	setup
	lang="ts"
>
const entryCategoryId = defineModel('ec-id', {
	default: null
})
</script>

<template>
	<div>Detail</div>
	<div>{{ entryCategoryId }}</div>
</template>

<style scoped>

</style>