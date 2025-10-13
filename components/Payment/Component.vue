<script
	setup
	lang="ts"
>
import {CustomerDialog, InvoiceSaleDetail, PaymentFormDynamicLaborCost, PaymentPOSCreate} from "#components";

const payload = ref<any>({
	branchId: null,
	customerId: null,
	referenceOrderNumber: null,
	details: [],
})

const component = shallowRef();
const bind = shallowRef({
	prop: {},
	event: {}
});
const dialog = ref(false)

const carts = ref<any[]>([]);
const summary = computed(() => {
	const weight = sumKeys(carts.value, ['weight'])
	const weightNet = sumKeys(carts.value, ['weightNet'])
	const weightPrice = sumKeys(carts.value, ['weightPrice'])
	const laborCost = sumKeys(carts.value, ['laborCost', 'chromeCost', 'settingCost']);
	let stone = 0;
	carts.value.forEach(item => {
		const total = sumKeys(item.stones, ['total']);
		stone += total;
	});
	const total = weightPrice + laborCost + stone;
	return {weight, weightNet, weightPrice, laborCost, stone, total}
});

const exchanges = ref<any[]>([]);
const branches = ref<any[]>([]);

const types = ref([
	{
		icon: 'mdi-storefront-check-outline',
		value: 'stock',
	},
	{
		icon: 'mdi-tune-vertical-variant',
		value: 'custom'
	}
])

const customerTrigger = ref<number | null>(null)

const refreshData = ref(null);

const add = (item: any) => {
	if (!item) return;
	if (item.triggerIndex == null) {
		carts.value.push({...item});
	} else {
		carts.value[item.triggerIndex] = item;
	}
}
const remove = (index: number) => {
	carts.value.splice(index, 1);
}

const activeCustomer = () => {
	component.value = CustomerDialog;
	bind.value = {
		prop: {
			id: payload.value.customerId,
		},
		event: {
			close: (e: number) => {
				if (e) {
					customerTrigger.value = e;
					payload.value.customerId = e;
				}
				closeDialog()
			}
		}
	}
	dialog.value = true
}
const activeSubmit = () => {
	payload.value.details = carts.value
	component.value = PaymentPOSCreate;
	bind.value = {
		prop: {
			submitData: payload.value,
			summary: summary.value,
		},
		event: {
			close: (e: any) => {
				if (e) {
					refreshData.value = e
					showInvoice(e)
					reset()
				}
				closeDialog()
			}
		}
	}
	dialog.value = true;
};


const setDynamicLaborCost = () => {
	component.value = PaymentFormDynamicLaborCost;
	bind.value = {
		prop: {
			carts: carts.value
		},
		event: {
			close: closeDialog,
			update: (arrNewLaborCostById: any[]) => {
				if (arrNewLaborCostById.length > 0) {
					const costMap = new Map(arrNewLaborCostById.map(obj => [obj.id, obj.newLaborCost]));

					carts.value.forEach((item: any) => {
						const newCost = costMap.get(item.jwObj.id);
						if (newCost !== undefined && newCost > 0) {
							item.laborCost = newCost;
						}
					});
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true;
}
const showInvoice = (e) => {
	setTimeout(() => {
		component.value = InvoiceSaleDetail;
		console.log(e)
		bind.value = {
			prop: {
				invoice: e,
				variant: 'print'
			},
			event: {
				close: () => {
					dialog.value = false;
				}
			}
		}
		dialog.value = true;
	}, 500)

}

const closeDialog = () => {
	component.value = null;
	dialog.value = false;
}
const loading = ref(false);
const initFetch = async () => {
	loading.value = true;
	try {
		const [exchange] = await usePOS().init();
		if (exchange) exchanges.value = exchange;
		exchanges.value = Array.from(exchanges.value).filter((e) => !e.parentId && e.isActive);
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
}

const invalid = computed(() => {
	const lengthDetail = carts.value.length
	return (
		!payload.value.customerId
		|| lengthDetail == 0
	)
})
const reset = () => {
	initFetch();
	carts.value = [];
	const d = {
		branchId: null,
		customerId: null,
		referenceOrderNumber: null,
		details: [],
		bookingAmount: null,
	}
	Object.keys(d).forEach((key) => {
		payload.value[key] = d[key]
	})
}

watch(() => carts.value.length, (newLength) => {
	if (!customerTrigger.value) {
		if (newLength > 0) {
			payload.value.customerId = carts.value[0].jwObj.customerId;
		} else {
			payload.value.customerId = null;
		}
	}
}, {
	deep: true,
});

onMounted(() => {
	initFetch();
	useStone().list(true)
	useStone().listShape(true)
	useJewelry().categories(true);
})

</script>

<template>
	<slot
		:types="types"
		:carts="carts"
		:add="add"
		:remove="remove"
		:summary="summary"
		:exchanges="exchanges"
		:branches="branches"
		:refreshInit="initFetch"
		:payload="payload"
		:invalid="invalid"
		:setLabor="setDynamicLaborCost"
		:submit="activeSubmit"
		:customer="activeCustomer"
		:reset="refreshData"
	/>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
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