<script
	setup
	lang="ts"
>


const {back} = useRouter();
onMounted(() => {
	useInvoiceCheck().statues()
})
</script>

<template>
	<!--<editor-fold desc="Header   ">-->
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				color="indigo"
				prepend-icon="mdi-arrow-left-circle"
				variant="tonal"
				rounded
				:text="$t('back')"
				@click="back"
			/>
			<div class="pl-2">{{ $t('invoiceManagement') }}</div>
		</template>
		<template #append>
		
		
		</template>
	</v-toolbar>
	<!--</editor-fold>-->
	<NuxtPage/>

</template>

<style scoped>

</style>