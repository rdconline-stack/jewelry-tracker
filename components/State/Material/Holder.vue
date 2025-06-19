<script
	setup
	lang="ts"
>

useAsyncData('fetch-holder', () => useMaterial().listHolder(true), {
	immediate: false,
})

const userId = defineModel('id', {
	default: false
})
const {data: holders} = useNuxtData('fetch-holder')
const byId = computed(() => {
	if (userId.value || holders.value && typeof holders.value !== 'undefined') {
		return holders.value.find((item: any) => item.id == userId.value) || 'not found!'
	}
})
onMounted(() => {
	if (!holders.value) {
		refreshNuxtData('fetch-holder')
	}
})
</script>

<template>
	<slot
		:holders="holders"
		:holder="byId"
	></slot>
</template>

<style scoped>

</style>