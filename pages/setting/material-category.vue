<script
	setup
	lang="ts"
>
const categories = await useMaterial().listCategory();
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
		useMaterial().listCategory(true);
		editDialog.value = false;
	}
}
</script >
<template >
	<v-data-iterator
		:items="categories"
		item-value="id"
		:items-per-page="categories.length"
	>
		<template v-slot:default="{ items, isExpanded, toggleExpand }">
			<v-row dense>
				<v-col
					v-for="item in items"
					:key="item.raw.id"
					cols="6"
					md="2"
					lg="2"
					xl="1"
					sm="3"
				>
					<v-card
						:class="`bg-${item.raw.color}-lighten-5`"
						elevation="5"
					>
						<v-card-title
							class="text-primary text-subtitle-2"
							:title="item.raw.title"
						>
							{{ item.raw.title }}
						</v-card-title >
						<div class="d-flex flex-column align-center">
							<UtilImage
								:src="item.raw.avatarUrl"
								:size="120"
								:dialog="true"
							/>
						</div >
						<v-card-actions >
							<v-sheet
								class="text-caption pr-2 text-no-wrap overflow-hidden"
							>
								<v-icon :color="item.raw.isAudit ? 'success' : 'error'">
									{{ item.raw.isAudit ? '$success' : '$error' }}
								</v-icon >
								{{ $t('isAudit') }}
							</v-sheet >
							<v-spacer ></v-spacer >
							<v-btn
								icon="$edit"
								size="small"
								variant="tonal"
								density="comfortable"
								@click="() => onUpsert(item.raw)"
							></v-btn >
						</v-card-actions >
					</v-card >
				</v-col >
			</v-row >
		</template >
	</v-data-iterator >
	<v-fab
		class="me-4"
		icon="mdi-plus"
		location="top end"
		absolute
		offset
		@click="() => onUpsert({})"
	></v-fab >
	<v-dialog
		v-model="editDialog"
		width="400"
	>
		<v-card >
			<v-card-title >{{ $t('materialCategory') }}</v-card-title >
			<v-form class="px-5 align-center">
				<v-text-field
					:label="$t('title')"
					v-model="editingData.title"
				></v-text-field >
				<v-sheet class="d-flex justify-center">
					<UtilViewUpload
						:init-view="useImageUrl(editingData.avatarUrl, 150, 150)"
						:width="150"
						:height="150"
						@uploaded="editingData.avatarUrl = $event"
					/>
				</v-sheet >
				<v-checkbox
					:label="$t('isAudit')"
					v-model="editingData.isAudit"
				></v-checkbox >
			</v-form >
			<v-card-actions >
				<v-btn
					color="secondary"
					@click="editDialog = false"
				>{{ $t('cancel') }}
				</v-btn >
				<v-spacer ></v-spacer >
				<v-btn
					color="warning"
					variant="tonal"
					prepend-icon="mdi-delete"
					class="text-caption"
					:loading="loading"
					v-if="editingData.id"
				>
					{{ $t('delete') }}
					<v-menu activator="parent">
						<v-list >
							<v-list-item
								@click="onSave({isDeleted: true})"
							>
								<v-list-item-title >{{ $t('confirm') }}?</v-list-item-title >
							</v-list-item >
						</v-list >
					</v-menu >
				</v-btn >
				<v-btn
					variant="flat"
					prepend-icon="mdi-floppy"
					@click="onSave"
					:loading="loading"
				>{{ $t('save') }}
				</v-btn >
			</v-card-actions >
		</v-card >
	</v-dialog >
</template >
