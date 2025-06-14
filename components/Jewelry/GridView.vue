<script
	setup
	lang="ts"
>

const emit = defineEmits<{
	(e: 'selected:code', item: any): void
}>()

const itemsPerPage = defineModel('itemsPerPage', {
	default: 15
})

const items = defineModel<any[]>('items', {
	required: true,
	default: []
})


const loading = defineModel<boolean>('loading', {
	default: false
})

const height = ref(180);
const col = ref(2)

</script>

<template>
	<v-data-iterator
		:items-per-page="itemsPerPage"
		:items
	>
		<template #no-data>
			<v-sheet
				:height="$vuetify.display.height - height"
			>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</v-sheet>
		</template>
		<template #loader>
			<v-sheet
				:height="$vuetify.display.height - height"
			>
				<UtilLoading/>
			</v-sheet>
		</template>
		<template #default="{items}">
			<v-sheet
				:height="$vuetify.display.height - height"
				class="overflow-y-auto"
			>
				<v-row
					dense
					class="pa-1 ma-0"
				>
					<v-col
						class="pa-1"
						v-for="item in items"
						:cols="col"
					>
						<v-hover>
							<template #default="{isHovering , props}">
								<v-card
									class="cursor-pointer"
									v-bind="props"
									:elevation="isHovering ? 3 : 0"
									min-height="150"
									:border="!isHovering"
								>
									<UtilImgView
										:item="item.raw"
										:src="item.raw.avatarUrl"
										#default="{dialog}"
									>
										<v-img
											:class="item.raw.avatarUrl ? '' : 'opacity-20'"
											@click="dialog"
											sizes="20"
											min-height="200"
											:src="useImageUrl(item.raw.avatarUrl, 250,0) || '/no-jewelry.webp'"
										>
											<template v-slot:placeholder>
												<div class="d-flex align-center justify-center fill-height">
													<v-progress-circular
														color="grey-lighten-4"
														indeterminate
													></v-progress-circular>
												</div>
											</template>
										</v-img>
									</UtilImgView>
									
									<v-card-actions>
										<div class="d-flex flex-column align-start">
											<LogicJewelryCategory
												:id="item.raw.categoryId"
												#default="{description}"
											>
												<pre class="text-caption text-primary">{{ description }}</pre>
											</LogicJewelryCategory>
											<div
												class="text-body-2"
												:class="{'text-primary font-weight-bold':isHovering}"
												@click="emit('selected:code', item.raw)"
											>
												{{ item.raw.code }}
											</div>
										</div>
										<v-spacer></v-spacer>
										<div class="d-flex flex-column  align-end">
											<UtilMaterialView
												size="small"
												variant="tonal"
												:code="item.raw.materialCode"
												:level="item.raw.netLevel"
											/>
											<div class="text-caption font-weight-bold d-flex flex-row">
												<div>{{ $t('weight') }}:</div>
												<v-sheet
													width="40"
													class="text-end"
												>
													{{
														formatNum(item.raw.updatedWeight)
													}}
												</v-sheet>
											</div>
											<v-btn
												v-if="item.raw.gems"
												text="gem"
											></v-btn>
										</div>
									</v-card-actions>
								</v-card>
							</template>
						</v-hover>
					</v-col>
				</v-row>
			</v-sheet>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>