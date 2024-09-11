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
	<div class="d-flex flex-column align-center justify-center ga-2 font-weight-thin text-body-2">
		<v-icon>{{ statusMap[status].icon }}</v-icon>
		<span>{{ statusMap[status].title }}</span>
	</div>
</template>

<style scoped>

</style>