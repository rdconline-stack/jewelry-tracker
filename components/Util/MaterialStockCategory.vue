<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	title?: string,
	icon?: string,
	isGrid?: boolean;
}>(), {
	title: $t('pick') + $t('type'),
	icon: 'palette-swatch',
	isGrid: false
})
const emit = defineEmits<{
	(e: 'selected', item?: any): void
}>()
const materialList = useState<any[]>('materialCategory');
const dialog = ref<boolean>(false);
const selectedItem = ref([])
const activeDialog = () => dialog.value = true;
const select = () => {
	dialog.value = false;
	emit('selected', selectedItem.value[0]);
}
</script>

<template>
	<slot
		:dialog="activeDialog"
	/>
	<div>
		<v-dialog
			width="auto"
			v-model="dialog"
			persistent
			no-click-animation
		>
			<UtilDialogCard
				width="400"
				:title
				:icon
				@close="dialog=false"
			>
				<v-list
					v-if="!isGrid"
					height="550"
					class="pa-0 overflow-y-auto"
					color="success"
					return-object
					mandatory
					v-model:selected="selectedItem"
				>
					<v-list-item
						class="border-b text-body-2"
						active-class="font-weight-bold"
						v-for="item in materialList"
						:key="item.id"
						:value="item"
					>
						<template #title>
							<div>{{ item.title }}
								<v-chip
									v-if="item.isAudit"
									size="small"
									:text="$t('debris')"
									append-icon="mdi-recycle-variant"
								></v-chip>
							</div>
						</template>
						<template #subtitle>
							<div>{{ item.description }}</div>
						</template>
						<template #append>
							<UtilImage
								:dialog="false"
								:width="120"
								:height="70"
								:border="false"
								:src="item.avatarUrl"
							/>
						</template>
					</v-list-item>
				</v-list>
				<template #submit>
					<v-btn
						:disabled="!selectedItem || selectedItem.length == 0"
						variant="flat"
						:text="$t('select')"
						@click="select"
					></v-btn>
				</template>
			</UtilDialogCard>
		</v-dialog>
	</div>
</template>

<style scoped>

</style>