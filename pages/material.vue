<script
	setup
	lang="ts"
>

import {MaterialAsk} from "#components";

const param = useRoute()
const holders = useState<any[]>('holders', () => {
	return []
});
const holderId = computed(() => param.params.holder)
const selectedAccount = computed(() => holders.value.find(item => item.userId == holderId.value));
const items = computed(() => {
	if (param.params.holder) {
		return [
			{
				isSelected: false,
				title: $t('accounts'),
				route: 'material-accounts',
			},
			{
				isSelected: true,
				title: `${selectedAccount.value?.fullName ? selectedAccount.value?.fullName : ''}`,
				avatarUrl: selectedAccount.value?.avatarUrl ? selectedAccount.value?.avatarUrl : '',
				route: `holder-${param.params.holder}`,
			},
		]
	} else {
		return [
			{
				isSelected: false,
				title: $t('accounts'),
				route: 'material-accounts',
			},
		]
	}
})
const route = (name: string) => {
	navigateTo({
		name: name,
	})
}

const dialog = ref();
const component = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
});

const deactivate = () => {
	component.value = MaterialAsk;
	if (selectedAccount.value) {
		eventAndProp.value = {
			prop: {
				account: selectedAccount.value,
			},
			event: {
				close: (event: any) => {
					if (event) {
						navigateTo({
							name: 'material-accounts'
						})
					}
					dialog.value = false
				}
			}
		}
		dialog.value = true;
	}
}
</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center pr-2">
		<v-breadcrumbs
			density="compact"
			:items="items"
		>
			<template
				#item="{ item }"
			>
				<v-chip
					:variant="item.isSelected ? 'tonal' : 'text'"
					@click="route(item.route)"
				>
					<template #prepend>
						<div :class="item.isSelected ? 'font-weight-bold text-indigo': ''">{{ item.title }}</div>
					</template>
					<template #append>
						<v-avatar
							v-if="item.avatarUrl"
							:image="useImageUrl(item.avatarUrl, 200,200)"
							class="ml-2"
						/>
					</template>
				</v-chip>
			</template>
		</v-breadcrumbs>
		<v-spacer/>
		<template v-if="selectedAccount">
			<v-btn
				v-if="selectedAccount.isActive"
				variant="tonal"
				color="error"
				class="font-weight-bold"
				:text="$t('removeHolder')"
				append-icon="mdi-close-octagon"
				@click="deactivate"
			/>
			<v-btn
				v-else
				variant="tonal"
				color="success"
				class="font-weight-bold"
				:text="$t('activeHolder')"
				append-icon="mdi-close-octagon"
				@click="deactivate"
			/>
		</template>
	</div>
	<v-divider></v-divider>
	<NuxtPage/>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>