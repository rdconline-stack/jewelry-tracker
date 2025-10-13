<script
	setup
	lang="ts"
>

const stones = defineModel('stones', {
	default: []
})

const add = (item: any) => {
	stones.value.push({...item});
	console.log('added', item)
}
const remove = (index: number) => {
	stones.value.splice(index, 1);
}
const reset = () => {
	stones.value = [];
}
</script>

<template>
	<slot
		:stones="stones"
		:add="add"
		:remove="remove"
		:reset="reset"
	/>
</template>

<style scoped>

</style>