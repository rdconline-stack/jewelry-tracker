<script setup lang="ts">
import {useToNumber} from "@vueuse/core";
import type {Invoice} from "~/types/pos";

const id = computed(() => useToNumber(<string>useRoute().params.id).value);
const {back} = useRouter()
const detail = ref<Invoice | null>();
const submitData = ref<any>({
	haveToPay: 0,
	paid: 0
})
const loading = ref(false);
const paid = ref(0);
const haveToPay = ref(4567);
const fetchItem = async () => {
	loading.value = true
	const data = await usePOS().invoiceById({
		id: id.value
	});
	loading.value = false
	if (data) {
		detail.value = data
		submitData.value = {...detail.value};
	}
	
}
watchEffect(() => {
	if (id.value) {
		fetchItem();
	}
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				prepend-icon="mdi-arrow-left-circle"
				rounded
				color="indigo"
				variant="tonal"
				class="font-weight-bold"
				:text="$t('return')"
				@click="back"
			/>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row pa-2 ga-2" v-if="detail">
		<v-sheet width="350" class="pa-2">
			<v-text-field
				readonly
				class="font-weight-bold"
				:label="$t('invoiceNumber')"
				v-model="submitData.number"
				variant="outlined"
			></v-text-field>
			<LogicCustomer :id="submitData.customerId" #default="{customerName, group}">
				<v-text-field
					readonly
					class="font-weight-bold"
					:label="$t('customer')"
					:model-value="`${group} - ${customerName}`"
					variant="outlined"
				></v-text-field>
			</LogicCustomer>
			<v-row dense no-gutters>
				<v-col>
					<v-text-field
						readonly
						:label="$t('discount')"
						v-model="submitData.discount"
						variant="outlined"
						prefix="$"
					></v-text-field>
				</v-col>
				<v-sheet width="10"></v-sheet>
				<v-col>
					<v-text-field
						readonly
						:label="$t('prePaid')"
						v-model="submitData.prePaid"
						variant="outlined"
						prefix="$"
					></v-text-field>
				</v-col>
			</v-row>
			<v-text-field
				class="font-weight-bold text-indigo"
				readonly
				:label="$t('total')"
				:model-value="submitData.total"
				variant="outlined"
				prefix="$"
			></v-text-field>
			<v-row dense no-gutters>
				<v-col>
					<v-text-field
						:class="paid < submitData.total ? 'text-error' : ''"
						active
						readonly
						:label="$t('paid')"
						:model-value="paid"
						variant="outlined"
						prefix="$"
					></v-text-field>
				</v-col>
				<v-sheet width="10"></v-sheet>
				<v-col>
					<v-text-field
						:class="haveToPay > 0 ? 'text-error': ''"
						active
						readonly
						:label="$t('haveToPay')"
						:model-value="haveToPay"
						variant="outlined"
						prefix="$"
					></v-text-field>
				</v-col>
			</v-row>
			<v-btn
				color="primary"
				block
				append-icon="mdi-calendar-clock"
			>{{ $t('setSchedulePayment') }}</v-btn>
			<v-sheet height="15"/>
			<v-btn color="success" block append-icon="mdi-download-box-outline">{{$t('payment')}}</v-btn>
			<v-sheet height="15"/>
			<v-btn
				color="error"
				block
				append-icon="mdi-close-circle"
			>{{$t('rejected')}}</v-btn>
			<v-sheet height="15"/>
			<v-btn
				color="warning"
				block
				append-icon="mdi-undo-variant"
			>{{$t('returned')}}</v-btn>
		</v-sheet>
		<v-sheet class=" flex-fill">
			<InvoiceDetailInfo  :invoice="detail" #action="{print}">
				<v-spacer></v-spacer>
				<v-btn
					variant="elevated"
					append-icon="mdi-printer"
					:text="$t('print')"
					@click="print"
				/>
			</InvoiceDetailInfo>
		</v-sheet>
		<v-sheet
			width="700"
			:height="$vuetify.display.height - 112"
			border
			rounded
			class="border-dashed overflow-y-auto"
		>
			<InvoiceDetailTimeline :id/>
		</v-sheet>
	
	</div>
	<div v-if="!detail" class="d-flex flex-row justify-center align-center">
		<v-sheet width="200">fetch error!</v-sheet>
	</div>
	<v-overlay
		:model-value="loading"
		class="align-center justify-center"
		contained
	>
		<v-progress-circular
			color="primary"
			size="64"
			indeterminate
		></v-progress-circular>
	</v-overlay>
</template>

<style scoped>

</style>