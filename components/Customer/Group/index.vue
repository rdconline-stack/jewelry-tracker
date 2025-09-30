<script
	setup
	lang="ts"
>
import {CustomerGroupForm} from "#components";

const title = $t('group') + $t('sale');
const icon = 'account-group-outline';

const emit = defineEmits<{
	(e: 'close', item?: any): void
}>()

const loading = ref(false);

const headers = ref<readonly any[]>([
	{
		title: $t('index'),
		key: 'index',
		sortable: false,
		width: '30'
	},
	{
		title: $t('status'),
		key: 'isActive',
		sortable: false,
		align: 'center',
		width: '120',
	},
	{
		title: $t('code'),
		key: 'code',
		sortable: false,
		width: '200',
	},
	{
		title: $t('quantity') + $t('customer'),
		key: 'customerCount',
		width: '120',
		align: 'end',
		sortable: false,
	},
	{
		title: $t('payment'),
		key: 'paymentMethods',
		width: '220',
		align: 'center',
		sortable: false,
	},
	{
		title: $t('createdAt'),
		key: 'createdAt',
		sortable: false,
		align: 'center',
		width: '250'
	},
	{
		title: $t('updatedAt'),
		key: 'updatedAt',
		sortable: false,
		align: 'center',
		width: '250'
	},

]);

const items = ref<any[]>([]);
const fetchData = async () => {
	loading.value = true;
	try {
		const data = await useCustomer().groupList(true);
		if (data) items.value = data;
		items.value = Array.from(items.value).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}

const dialog = ref(false);
const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const create = () => {
	component.value = CustomerGroupForm
	bind.value = {
		prop: {},
		event: {close}
	}
	dialog.value = true;
};

const selected = (a, b) => {
	component.value = CustomerGroupForm;
	bind.value = {
		prop: {
			item: b.item
		},
		event: {close}
	}
	if (b.item) dialog.value = true;

}

const close = (e: any) => {
	if (e) fetchData()
	dialog.value = false;

}
onMounted(() => {
	fetchData();
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		color="primary"
		class="pa-0"
		@close="emit('close')"
	>
		<template #header>
			<v-btn
				v-if="useMenu().checkKey('customer:create_group')"
				:text="$t('createGroup')"
				append-icon="mdi-plus"
				@click="create"
			/>
		</template>
		<v-data-table-virtual
			fixed-header
			hover
			height="600"
			:headers
			:loading
			:items
			@click:row="selected"
		>
			<template #loading>
				<UtilLoading/>
			</template>
			<template #no-data>
				<UtilEmpty/>
			</template>
			<template #item.index="{index}">
				<b>{{ index + 1 }}.</b>
			</template>
			<template #header.code="{column}">
				<b>{{ column.title }}</b>
			</template>
			<template #item.code="{value, item}">
				<b :class="`text-${item.color}`">{{ value }}</b>
			</template>
			<template #item.isActive="{value}">
				<v-chip
					v-if="!value"
					size="small"
					class="ma-2"
					color="pink"
					label
				>
					<v-icon
						icon="mdi-shield-alert"
						start
					></v-icon>
					{{ $t('deactivate') }}
				</v-chip>
			</template>
			<template #item.customerCount="{value}">
				x<b>{{ value }}</b>
			</template>
			<template #item.paymentMethods="{value}">
				<v-chip-group
					column
					v-if="value"
				>
					<v-chip
						base-color="success"
						variant="flat"
						label
						v-for="p in Array.from(value).map(payment=> payment.walletName)"
					>{{ p }}
					</v-chip>
				</v-chip-group>
			</template>
			<template #item.createdAt="{item}">
				<UtilUserCreatedByProfile
					:item="item.createdByProfile"
					:date="item.createdAt"
					show-time-ago
				/>
			</template>
			<template #item.updatedAt="{item}">
				<UtilUserCreatedByProfile
					:item="item.updatedByProfile"
					:date="item.updatedAt"
					show-time-ago
				/>
			</template>
		</v-data-table-virtual>
	</UtilDialogCard>
	<v-dialog
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>