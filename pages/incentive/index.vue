<script
	setup
	lang="ts"
>
import {IncentiveFormCreate} from "#components";

const headers: readonly any[] = [
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: 20
	}
];
const filter = ref({
	search: null
})
const items = ref<any[]>([])

const loading = ref(false);
const itemsPerPage = ref(15);
const currentPage = ref(1);
const paginationServer = ref<any>();

const dialog = ref(false);
const isFullScreen = ref(false);
const component = shallowRef();
const bindDataEvent = shallowRef({
	prop: {},
	event: {}
});
const onFormCreate = () => {
	component.value = IncentiveFormCreate;
	isFullScreen.value = true;
	bindDataEvent.value= {
		prop:{},
		event: {
			close: ()=>{
				dialog.value = false;
			}
		}
	}
	dialog.value= true
}


</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-icon
				icon="mdi-percent-circle-outline"
				class="ml-2"
			/>
			<div class="pl-2 text-body-2">{{ $t('table') + $t('incentive') }}</div>
		</template>
		<template #append>
			<v-btn
				variant="flat"
				append-icon="mdi-loupe"
				:text="$t('create')"
				@click="onFormCreate"
			/>
		</template>
	</v-toolbar>
	<v-data-table-virtual
		fixed-footer
		density="compact"
		v-model:headers="headers"
		v-model:items="items"
		:height="$vuetify.display.height - 202"
	>
		<template #top>
			<div class="pa-1">
				<div>
					<v-text-field
						:label="$t('search')"
						hide-details
						width="220"
						append-inner-icon="$search"
						v-model="filter.search"
					/>
				</div>
			</div>
			<v-divider/>
		</template>
		<template #no-data>
			<UtilEmpty
				:height="$vuetify.display.height - 243"
				:text="$t('noData')"
			/>
		</template>
		<template #bottom>
			<v-divider/>
			<div class="pb-1 d-flex flex-row align-center">
				<div>{{ filter }}</div>
				<v-spacer/>
				<UtilTablePagination
					deep
					v-model:loading="loading"
					:pagination="paginationServer"
					v-model:current-page="currentPage"
					v-model:items-per-page="itemsPerPage"
				/>
			</div>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
		v-model:fullscreen="isFullScreen"
		transition="false"
	>
		<component
			:is="component"
			v-bind="bindDataEvent.prop"
			v-on="bindDataEvent.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>