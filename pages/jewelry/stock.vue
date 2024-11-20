<script
	setup
	lang="ts"
>
const routeValue = ref(null);
const subRoute = (event: string) => {
	
	if (event === 'transaction') {
		navigateTo({
			name: 'jewelry-stock-transaction'
		})
	} else if (event === 'pending') {
		navigateTo({
			name: 'jewelry-stock-pending'
		})
	} else {
		
		navigateTo({
			name: 'jewelry-stock-currently'
		})
	}
}
onMounted(async () => {
	const holders = await useInventory().jewelryHolder();
	console.log(holders);
	
});
</script>

<template>
	<v-toolbar
		density="compact"
		flat
	>
		<template #prepend>
			<div class="d-flex flex-row ga-2 align-center">
				<v-icon icon="mdi-sack"/>
				<span class="text-body-1 font-weight-bold">{{ $t('stock') + $t('jw') }}</span>
			</div>
		</template>
		<template #append>
			<v-btn-toggle
				border
				divided
				density="compact"
				class="text-white"
				v-model="routeValue"
				@update:model-value="subRoute"
			>
				<v-btn
					color="indigo"
					value="pending"
					:text="$t('pending')"
					append-icon="mdi-send-clock-outline"
				></v-btn>
				<v-btn
					value="transaction"
					:text="$t('transaction')"
					append-icon="mdi-swap-horizontal"
				></v-btn>
			</v-btn-toggle>
		</template>
	</v-toolbar>
	<NuxtPage/>
</template>

<style scoped>

</style>