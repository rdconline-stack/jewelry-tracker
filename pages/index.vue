<script
	setup
	lang="ts"
>
definePageMeta({
	layout: false
})
await callOnce(async () => {
	
	await useCustomer().list();
	await useEntryCategory().list(true);
	await useNotify().list();
	await useJewelry().categories();
})

</script>
<template>
	<LayoutRouterMenu position="menu"/>
	<div class="position-fixed bottom-0 mb-2 ml-2 rounded">
		<LayoutMyProfile :card="true"/>
	</div>
</template>


<style scoped></style>