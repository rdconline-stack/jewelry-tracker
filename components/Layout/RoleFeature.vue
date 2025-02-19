<script
	setup
	lang="ts"
>
const roles = useState<any[]>('userProfileFeatures', () => {
	return []
})
const onFetchRole = async () => {
	const {data} = await $fetch(`/api/user_profile_features`)
	if (data) {
		roles.value = data.map((item: any) => item.parentKey)
	}
}

onMounted(async () => {
	await onFetchRole()
})
</script>

<template>
	<slot :keys="roles"></slot>
</template>

<style scoped>

</style>