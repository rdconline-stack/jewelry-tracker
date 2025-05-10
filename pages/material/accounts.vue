<script
	setup
	lang="ts"
>

const {
	data: accounts,
	status,
	refresh
} = await useLazyAsyncData('holders-stock-inventory', () => useMaterial().listHolder(true));
const selectUser = async (event: any) => {
	await onCreateHolder(event)
}
const loading = ref(false)
const onCreateHolder = async (userId: number) => {
	loading.value = true
	await useMaterial().upsertHolder({
		userId: userId, isActive: true
	});
	await refresh();
	loading.value = false
}
const routeAccount = (item: any) => {
	navigateTo({
		name: 'material-holder-holder',
		params: {
			holder: item.userId
		}
	})
}
const excludeIds = computed(() => {
	if (status.value == 'success' && accounts.value && accounts.value.length > 0) {
		return accounts.value.map((item: any) => item.id)
	}
	return []
});
onMounted(() => {
	useMaterial().listCategory()
})

</script>

<template>
	<v-sheet
		v-if="status === 'pending'"
		class="d-flex flex-column text-center align-center"
		:height="$vuetify.display.height - 110"
	>
		<UtilLoading/>
	</v-sheet>
	<v-sheet
		v-if="status === 'success'"
		class="d-flex flex-wrap align-content-start align-baseline  ga-2 pa-2 overflow-y-auto"
		:height="$vuetify.display.height - 110"
	>
		<template
			v-for="account in accounts"
		>
			<v-hover #default="{isHovering, props}">
				<v-card
					v-bind="props"
					width="250"
					:border="!isHovering"
					:elevation="isHovering? 2:0"
					:class="{'cursor-grabbing bg-blue-lighten-5':isHovering}"
					class="d-flex flex-row justify-space-between align-center pa-2"
					@click="routeAccount(account)"
				>
					<div
						:class="{'font-weight-bold':isHovering}"
						class=" text-body-2"
					>
						{{ account.fullName || 'undefined' }}
					</div>
					<v-spacer/>
					<div>
						<v-avatar
							v-if="account.avatarUrl"
							size="40"
							:image="useImageUrl(account.avatarUrl, 100, 100)"
						/>
						<v-avatar
							size="40"
							v-else
							color="orange-darken-1"
							variant="text"
							class="border-dashed border-sm"
							icon="mdi-account-circle-outline"
						/>
					</div>
				</v-card>
			</v-hover>
		</template>
		<UtilPickUser
			v-model:loading="loading"
			variant="single"
			:exclude-ids="excludeIds"
			:label="$t('add') + ' ' + $t('stockHolder')"
			@selected="selectUser"
		>
			<template #default="{active}">
				<v-card
					border
					elevation="0"
					width="250"
					class="d-flex flex-row justify-space-between align-center pa-2 bg-red-lighten-5"
					@click="active"
				>
					<span class="text-body-2 font-weight-bold">{{ $t('add') + ' ' + $t('stockHolder') }}</span>
					<v-spacer/>
					<div>
						<v-avatar
							icon="mdi-account-plus-outline"
							size="40"
						>
						</v-avatar>
					</div>
				</v-card>
			</template>
		</UtilPickUser>
	
	</v-sheet>

</template>

<style scoped>

</style>