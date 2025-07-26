<script
	setup
	lang="ts"
>
defineProps<{
	items: any[]
}>()
</script>

<template>
	<UtilDialogCard
		title="តារាងគ្រឿងរចនា"
		icon="list-status"
	>
		<v-sheet
			width="1430"
			min-height="700"
			max-height="700"
			class="overflow-auto d-flex flex-row flex-wrap align-content-start ga-1 pa-1"
		>
			<template v-for="(item, index) in items">
				<v-hover #default="{isHovering, props}">
					<v-card
						v-bind="props"
						class="text-body-2 cursor-pointer"
						border
						:elevation="isHovering ? 6 : 0"
						width="344"
					>
						
						<v-img
							height="200px"
							cover
							:src="useImageUrl(item.avatarUrl, 250, 250)"
							:lazy-src="useImageUrl(item.avatarUrl, 20, 20)"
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
						<div class="px-2 d-flex flex-column ga-1">
							<div class=" pt-1 pb-0 d-flex flex-row align-center text-subtitle-2">
								<div>{{ item.jewelryCode }}</div>
								<v-spacer/>
								<div>{{ item.stageStatus }}</div>
							</div>
							<div class=" text-caption font-weight-bold text-primary">
								<LogicJewelryCategory
									:id="item.categoryId"
									#default="{
								description
							}"
								>{{ description }}
								</LogicJewelryCategory>
							</div>
							<div class=" pb-2">
								<LogicCustomer
									:id="item.customerId"
									#default="{
									group, customerName
								}"
								>
									<b>{{ group }}</b>
									<span v-if="customerName">-{{ customerName }}</span>
								</LogicCustomer>
							</div>
						</div>
						<v-card-actions class="pa-2 text-center">
							<div>{{ item.deadline }}</div>
							<v-spacer/>
							<StateStaff
								v-if="item.modelingStaff"
								:code="item.modelingStaff"
								#="{staff}"
							>
								<v-card
									min-width="180"
									class="d-flex flex-row align-center justify-space-between text-caption"
								>
									<v-avatar
										size="40"
										:image="useImageUrl(staff?.avatarUrl, 100, 100)"
									/>
									<div class="d-flex flex-column align-end flex-fill">
										<div class="text-body-2">{{ staff?.name }}</div>
										<div class="text-caption font-weight-bold text-end">{{
												item.modelingStaff
											}}
										</div>
									</div>
								</v-card>
							</StateStaff>
						</v-card-actions>
					</v-card>
				</v-hover>
			</template>
		</v-sheet>
	</UtilDialogCard>
</template>

<style scoped>

</style>