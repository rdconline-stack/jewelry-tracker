<script
	setup
	lang="ts"
>
defineProps<{
	status: string
}>();
const statusMap = useState<any>('entryStatusMap');

</script>

<template>
	<div
		:class="`bg-${statusMap[status]?.color}`"
		class="px-2 d-flex flex-column align-center fill-height justify-center ga-2 font-weight-thin text-body-2"
	>
		<v-icon>{{ statusMap[status]?.icon }}</v-icon>
		<span>{{ statusMap[status]?.title }}</span>
	</div>
</template>

<style scoped>

</style>