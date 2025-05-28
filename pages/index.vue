<script
	setup
	lang="ts"
>
definePageMeta({
	layout: false
})
onMounted(() => {
	useMaterial().listCategory();
	useCustomer().list();
	useEntryCategory().list
})

</script>
<template>
	<LayoutRouterMenu position="menu"/>
	<div class="position-fixed bottom-0 mb-2 ml-2 rounded">
		<LayoutMyProfile :card="true"/>
	</div>
</template>


<style scoped></style>