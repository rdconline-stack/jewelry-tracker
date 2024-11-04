<script
	setup
	lang="ts"
>
const {currentRoute} = useRouter()
</script>

<template>
	<div>{{ currentRoute.name }}</div>
</template>

<style scoped>

</style>