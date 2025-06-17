<script
	setup
	lang="ts"
>
const prop = defineProps<{
	id?: number
}>()

useAsyncData('fetch-stone', () => useStone().list(), {
	immediate: false
})

const {data: stones} = useNuxtData('fetch-stone');
const stoneById = computed(() => {
	console.log('stone', stones.value)
	if (prop.id) {
		return 'id'
		// const found = stones.value.find((item: any) => item.id == prop.id)
	} else {
		return 'use prop id!'
	}
})
onUpdated(() => {
	if (!stones.value) {
		refreshNuxtData('fetch-stone');
	}
})
</script>

<template>
	<slot
		:stones="stones"
		:stone="stoneById"
	/>
</template>

<style scoped>

</style>