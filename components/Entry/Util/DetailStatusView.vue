<script
	setup
	lang="ts"
>
defineProps<{
	status: string;
}>();
const statusMap = useState<any>('detailStatusMap')
</script>

<template>
	<div class="d-flex flex-column align-center ga-2 text-caption">
		<v-icon :icon="statusMap[status].icon"/>
		<div>{{ statusMap[status].title }}</div>
	</div>
</template>

<style scoped>

</style>