<script
	setup
	lang="ts"
>
import {PrintOrder} from "#components";

const props = defineProps<{
	items: any[]
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>()

const filter = ref({
	status: null
})

const itemsComputed = computed(() => {
	let arrayItems = props.items;
	if (filter.value.status) {
		arrayItems = arrayItems.filter((item) => item.stageStatus === filter.value.status);
	}
	return arrayItems;
})
const component = shallowRef();
const eventAndProp = shallowRef({
	props: {},
	event: {}
});

const dialog = ref(false)

const statues = ref([
	{
		title: 'រង់ចាំ',
		value: 'PENDING',
		icon: 'mdi-information',
		color: 'accent',
	},
	{
		title: 'កំពុងធ្វើ',
		value: 'IN_PROGRESS',
		icon: 'mdi-cached',
		color: 'primary',
	},
	{
		title: 'រួចរាល់',
		value: 'COMPLETED',
		icon: 'mdi-check-circle',
		color: 'success'
	}
]);
const statusMap = (status: string) => statues.value.find(item => item.value === status);
const countByStatus = (status: string) => props.items.filter(item => item.stageStatus === status).length;
const warningDeadline = (date: string) => {
	const countDay = ref(countsBetweenTwoDate(new Date(date), new Date()))
	let text: string = '';
	let color: string = '';
	if (countDay.value > 0) {
		text = 'ហួស';
		color = 'error'
	} else if (countDay.value < 0) {
		text = 'ស្ថិតក្នុង';
		color = 'brown-lighten-1'
	} else {
		text = '';
		color = '';
	}
	return {value: Math.abs(countDay.value), text: text, color: color};
};

const detail = (selectedItem: any) => {
	component.value = PrintOrder
	eventAndProp.value = {
		props: {item: selectedItem},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}
</script>

<template>
	<UtilDialogCard
		title="តារាងគ្រឿងរចនា"
		icon="pencil-circle"
		@close="emit('close')"
	>
		<template #header>
			<div class="d-flex flex-row align-center">
				<v-icon
					class="mr-2"
					size="small"
					icon="mdi-calendar-end"
				/>
				<span>ថ្ងៃកម្ម៉ង់</span>
				:
				<div class="font-weight-bold text-primary mx-1">{{
						useDateFormat(items[0].createdAt, 'DD/MM/YYYY')
					}}
				</div>
				<div class="text-medium-emphasis text-capitalize">{{ useTimeAgo(items[0].createdAt).value }}</div>
			</div>
			<v-spacer/>
		</template>
		<div class="pa-2">
			<v-btn-toggle
				border
				divided
				v-model="filter.status"
			>
				<v-btn
					v-for="status in statues"
					:value="status.value"
				>
					<div>
						{{ status.title }} <span class="text-lowercase text-accent">x{{
							countByStatus(status.value)
						}}</span>
					</div>
				</v-btn>
			</v-btn-toggle>
		</div>
		<v-divider class="mb-1"/>
		<v-sheet
			width="1411"
			height="710"
			class="overflow-auto d-flex flex-row flex-wrap align-content-start ga-1 pa-1"
		>
			<template v-if="itemsComputed.length>0">
				<div v-for="item in itemsComputed">
					<v-hover #default="{isHovering, props}">
						<v-card
							@click="detail(item)"
							v-bind="props"
							class="text-body-2 cursor-pointer"
							:border="!isHovering"
							:elevation="isHovering ? 12 : 0"
							width="344"
						>
							
							<v-img
								height="200px"
								cover
								:src="useImageUrl(item.avatarUrl, 400, 400)"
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
								<div class="pt-1 pb-0 d-flex flex-row align-start text-subtitle-2">
									<div>{{ item.jewelryCode }}</div>
									<v-spacer/>
									<v-chip
										size="small"
										:text="statusMap(item.stageStatus)?.title"
										:append-icon="statusMap(item.stageStatus)?.icon"
										:color="statusMap(item.stageStatus)?.color"
									/>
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
											group,
											customerName
										}"
									>
										<b>{{ group }}</b>
										<span v-if="customerName">-{{ customerName }}</span>
									</LogicCustomer>
								</div>
							</div>
							<v-card-actions class="pa-2 pt-0 text-center">
								<div class="d-flex flex-column align-start">
									<div>{{ useDateFormat(item.deadline, 'DD/MM/YYYY').value }}</div>
									<span
										class="text-caption "
										:class="`text-${warningDeadline(item.deadline).color}`"
									>{{ warningDeadline(item.deadline).text }} {{
											warningDeadline(item.deadline).value
										}} ថ្ងៃ</span>
								</div>
								
								<v-spacer/>
								<StateStaff
									v-if="item.modelingStaff"
									:code="item.modelingStaff"
									#="{staff}"
								>
									<v-card
										min-width="180"
										class="d-flex flex-row align-center justify-space-between text-caption pa-1 "
										variant="tonal"
										color="primary"
									>
										<v-avatar
											v-if="staff?.avatarUrl"
											size="40"
											:image="useImageUrl(staff?.avatarUrl, 100, 100)"
										/>
										<v-avatar
											variant="tonal"
											v-else
											size="40"
											icon="mdi-account-convert"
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
								<div
									class="text-accent"
									v-else
								>
									មិនទាន់កំណត់
								</div>
							</v-card-actions>
						</v-card>
					</v-hover>
				</div>
			</template>
			<template v-else>
				<div class="ma-auto">
					<UtilEmpty :text="$t('noData')"/>
				</div>
			</template>
		</v-sheet>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		width="auto"
		persistent
	>
		<component
			:is="component"
			v-bind="eventAndProp.props"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>