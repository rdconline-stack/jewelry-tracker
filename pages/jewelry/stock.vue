<script
	setup
	lang="ts"
>
const roleState = computed(() => useAuthCheck('global_inventory'));

const routeValue = ref<string>('jewelry-stock-currently');

const menus = ref<any[]>([
	{
		title: $t('current') + $t('stock'),
		icon: 'mdi-store-check',
		value: 'jewelry-stock-currently',
		color: 'indigo',
	},
	{
		title: $t('import'),
		icon: 'mdi-application-export',
		value: 'jewelry-stock-pending',
		color: '',
	},

])


const updateSubRoute = (event: string) => {
	navigateTo({
		name: event
	})
	
}
onMounted(async () => {
	await useInventory().jewelryHolder();
	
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
				@update:model-value="updateSubRoute"
			>
				<template v-for="route in menus">
					<v-btn
						class="text-caption"
						color="red"
						:value="route.value"
						:text="route.title"
						:append-icon="route.icon"
					></v-btn>
				</template>
				<v-btn
					v-if="roleState"
					class="text-caption"
					color="red"
					value="jewelry-stock-transaction"
					append-icon="mdi-file-arrow-up-down"
					:text="$t('transaction') + $t('stock')"
				></v-btn>
			</v-btn-toggle>
		</template>
	</v-toolbar>
	<NuxtPage/>
</template>

<style scoped>

</style>