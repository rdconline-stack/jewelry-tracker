<script
	setup
	lang="ts"
>
const {data, status, refresh} = await useAsyncData('material-debris', async () => await useMaterial().listCategory())
const categories = computed(() => {
	let lists: any[] = [];
	if (status.value === 'success') {
		lists = data.value?.value
	}
	return lists;
});
const form = ref()

const editDialog = ref(false);
const editingData = ref();
const onUpsert = (item: any) => {
	editingData.value = {...item};
	editDialog.value = true;
}
const loading = ref(false);
const onSave = async (body: any = {}) => {
	loading.value = true;
	const res = await useMaterial().upsertMaterialCategory({
		id: editingData.value.id,
		title: editingData.value.title,
		description: editingData.value.description,
		avatarUrl: editingData.value.avatarUrl,
		icon: editingData.value.icon,
		isAudit: editingData.value.isAudit,
		...body
	});
	loading.value = false;
	if (res) {
		refresh();
		useMaterial().listCategory(true);
		editDialog.value = false;
	}
}
</script>
<template>
	<v-data-iterator
		item-value="id"
		:items="categories"
		:items-per-page="categories.length"
		:loading="status== 'pending'"
	>
		<template #loader>
			<v-sheet
				:height="$vuetify.display.height - 120"
				class="pa-2 d-flex flex-row flex-wrap align-start justify-start align-baseline ga-2"
			>
				<UtilLoading/>
			</v-sheet>
		</template>
		<template v-slot:default="{ items}">
			<v-sheet
				:height="$vuetify.display.height - 120"
				class="pa-2 d-flex flex-row flex-wrap align-start ga-2"
			>
				<v-card
					@click="() => onUpsert({})"
					border
					height="212"
					min-width="250"
					max-width="250"
					variant="tonal"
					color="primary"
					class="d-flex flex-column align-center justify-center ga-3"
				>
					<v-icon
						size="40"
						icon="mdi-shape-square-plus"
					/>
					<h4>{{ $t('add') }}</h4>
				</v-card>
				<v-card
					border
					v-for="item in items"
					:key="item.raw.id"
					:class="`bg-${item.raw.color}-lighten-5`"
					min-width="250"
					max-width="250"
				>
					<v-card-title
						class="text-primary text-subtitle-2"
						:title="item.raw.title"
					>
						{{ item.raw.title }}
					</v-card-title>
					<div class="d-flex flex-column align-center">
						<UtilImage
							:src="item.raw.avatarUrl"
							:width="180"
							:height="120"
							:dialog="true"
						/>
					</div>
					<v-card-actions>
						<v-sheet
							class="text-caption pr-2 text-no-wrap overflow-hidden"
						>
							<v-icon :color="item.raw.isAudit ? 'success' : 'error'">
								{{ item.raw.isAudit ? '$success' : '$error' }}
							</v-icon>
							{{ $t('isAudit') }}
						</v-sheet>
						<v-spacer></v-spacer>
						<v-btn
							icon="$edit"
							size="small"
							variant="tonal"
							density="comfortable"
							@click="() => onUpsert(item.raw)"
						></v-btn>
					</v-card-actions>
				</v-card>
			</v-sheet>
		</template>
	</v-data-iterator>
	
	<v-dialog
		v-model="editDialog"
		width="auto"
		persistent
	>
		<UtilDialogCard
			:title="$t('materialCategory')"
			@close="editDialog =false"
		>
			<template #default>
				<v-form v-model="form">
					<v-sheet class="d-flex justify-center mb-5">
						<UtilViewUpload
							:init-view="useImageUrl(editingData.avatarUrl, 150, 150)"
							:width="200"
							:height="150"
							@uploaded="editingData.avatarUrl = $event"
						/>
					</v-sheet>
					<v-text-field
						width="350"
						:label="$t('title')"
						v-model="editingData.title"
						:rules="[
							(v:any) => !!v || 'Title is required',
						]"
					></v-text-field>
					<v-checkbox
						hide-details
						color="primary"
						:label="$t('isAudit')"
						v-model="editingData.isAudit"
					></v-checkbox>
				</v-form>
			</template>
			<template #submit>
				<v-btn
					:disabled="!form"
					color="warning"
					variant="tonal"
					prepend-icon="mdi-delete"
					class="text-caption"
					:loading="loading"
					v-if="editingData.id"
				>
					{{ $t('delete') }}
					<v-menu activator="parent">
						<v-list>
							<v-list-item
								@click="onSave({isDeleted: true})"
							>
								<v-list-item-title>{{ $t('confirm') }}?</v-list-item-title>
							</v-list-item>
						</v-list>
					</v-menu>
				</v-btn>
				<v-btn
					:disabled="!form"
					variant="flat"
					prepend-icon="mdi-floppy"
					@click="onSave"
					:loading="loading"
				>{{ $t('save') }}
				</v-btn>
			</template>
		</UtilDialogCard>
	</v-dialog>
</template>
