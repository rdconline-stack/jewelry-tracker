<script
	setup
	lang="ts"
>
const routeValue = ref('list')

const subRoute = (name: string) => {
	navigateTo({name: `invoice-${name}`})
}

const {back} = useRouter();
await navigateTo('/invoice/list')
onMounted(() => {
	useInvoiceCheck().statues();
	useInvoiceCheck().paymentStatues();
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
			<div class="pl-2 text-body-1 font-weight-bold">{{ $t('invoiceManagement') }}</div>
		</template>
		<template #append>
			<v-btn-toggle
				v-model="routeValue"
				@update:model-value="subRoute"
				density="comfortable"
				divided
				border
				selected-class="font-weight-bold text-indigo"
			>
				<v-btn value="list">{{ $t('invoice') }}</v-btn>
				<v-btn value="payment">{{ $t('payment') }}</v-btn>
			</v-btn-toggle>
		
		</template>
	</v-toolbar>
	<!--</editor-fold>-->
	<NuxtPage/>

</template>

<style scoped>

</style>