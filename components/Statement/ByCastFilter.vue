<script
	setup
	lang="ts"
>
import {StatementByHandlerFilter} from "#components";

const prop = defineProps<{
	summary
}>()
const filter = defineModel('filter', {
	default: {
		onlyMe: true,
		remark: null,
		search: null,
		isClosed: false,
		handleBy: null,
	}
});
const loading = defineModel<boolean>('loading', {
	default: false,
});
const emit = defineEmits<{
	(e: 'search'): void
}>();

const dialog = ref(false);
const component = shallowRef()
const eventAndProp = shallowRef({
	event: {},
	prop: {}
})

const userHandler = ref()
const selectHandBy = () => {
	component.value = StatementByHandlerFilter
	eventAndProp.value = {
		event: {
			close: (event: any) => {
				if (event) {
					filter.value.handleBy = event.id;
					userHandler.value = event;
					filter.value.onlyMe = false;
					emit('search');
				}
				dialog.value = false
			}
		},
		prop: {}
	}
	dialog.value = true;
};
const reset = () => {
	filter.value.onlyMe = true;
	filter.value.remark = null;
	filter.value.search = null;
	filter.value.isClosed = false;
	filter.value.handleBy = null;
	emit('search');
}
</script>

<template>
	<div class="d-flex flex-row align-center ga-2 pa-2">
		<div>
			<v-checkbox
				hide-details
				density="comfortable"
				:label="$t('myEntry')"
				v-model="filter.onlyMe"
				@update:model-value="emit('search')"
			/>
		</div>
		<div>
			<v-checkbox
				hide-details
				density="comfortable"
				:label="$t('castClosed')"
				v-model="filter.isClosed"
				@update:model-value="emit('search')"
			/>
		</div>
		<div v-if="useMenu().checkKey('cast:show-filter-handle-by')">
			<v-btn
				v-if="!filter.handleBy"
				class="border border-dashed"
				variant="text"
				block
				:text="$t('selectCastHandleBy')"
				append-icon="mdi-account-tag-outline"
				height="45"
				@click="selectHandBy"
			></v-btn>
			<v-btn
				v-if="filter.handleBy"
				variant="tonal"
				color="orange-darken-1"
				block
				:text="$t('selectCastHandleBy')"
				height="45"
				@click="selectHandBy"
			>
				<v-avatar size="35">
					<UtilImage
						:cover="false"
						:src="userHandler.avatarUrl"
					></UtilImage>
				</v-avatar>
				<b class="ml-2">{{ userHandler.fullName || '' }}</b>
			</v-btn>
		</div>
		<div>
			<v-text-field
				width="150"
				hide-details
				append-inner-icon="mdi-counter"
				type="number"
				hide-spin-buttons
				:label="$t('castRemark')"
				v-model="filter.remark"
				@keydown.enter="emit('search')"
			/>
		</div>
		<div>
			<v-text-field
				width="220"
				hide-details
				append-inner-icon="$search"
				:label="$t('search')"
				v-model="filter.search"
				@keydown.enter="emit('search')"
			/>
		</div>
		<div>
			<v-btn
				icon="$search"
				:loading
				:disabled="loading"
				@click="emit('search')"
			/>
		</div>
		<div>
			<v-btn
				rounded
				text="clear"
				variant="text"
				@click="reset"
			/>
		</div>
	</div>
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