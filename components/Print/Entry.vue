<script setup lang="ts">

import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	item: any;
}>();
const emit = defineEmits(['close']);
const entryCategoryMap = ref<any>({});
const loading = ref(false);
const details = ref<any>();
const fetchEntry = async () => {
	loading.value = true;
	details.value = await useEntry().detail({
		entryId: prop.item.id
	});
	loading.value = false;
}
const print = () => {
	printElement('paper')
}
onMounted(async () => {
	entryCategoryMap.value = (await useEntryCategory().map()).value;
	await fetchEntry();
})
</script>

<template>
	<v-card width="850">
		<v-sheet class="pa-2 ma-2 border-dashed" rounded border>
			<div id="paper">
				<div class="text-body-2">
					<div class="d-flex flex-row align-center justify-space-between">
						<div class="d-flex flex-column ga-1">
							<div><span>Nº៖</span> <b>{{ item.entryNumber }}</b></div>
							<div>{{ useDateFormat(item.createdAt, 'DD/MM/YYYY hh:mm a').value }}</div>
							<div><span>បង្កើតដោយ៖</span> <b>{{ item.createdByProfile.firstname }}
								{{ item.createdByProfile.lastname }}</b></div>
						</div>
						<v-sheet width="130" class="d-flex flex-column justify-start align-end">
							<div class="flex-row w-100 d-flex justify-space-between">
								<div>កញ្ចប់៖</div>
								<div class="font-weight-bold">{{ item.weightInit }}</div>
							</div>
							<div class="flex-row w-100 d-flex justify-space-between">
								<div>នៅជាង៖</div>
								<div class="font-weight-bold">{{ item.weightJeweller }}</div>
							</div>
							<div class="flex-row w-100 d-flex justify-space-between">
								<div>នៅសល់៖</div>
								<div class="font-weight-bold">{{ item.weightSpare }}</div>
							</div>
						</v-sheet>
					</div>
					<h3 class="text-capitalize text-center">{{ entryCategoryMap[item?.categoryId]?.title }}</h3>
					<div class="mt-4">
						<table class="w-100">
							<tr>
								<th>ពត៏មានគ្រឿង</th>
								<th>ទម្ងន់យកទៅ</th>
								<th>Country</th>
							</tr>
							<tr
								v-for="(item, index) in details"
								:key="index"
							>
								<td width="350">
									<div class="d-flex flex-row align-center justify-center">
										
										<v-sheet class="pr-2">
											<UtilImage
												v-if="item.photoUrls"
												:width="80"
												:height="80"
												:src="item.photoUrls"
											/>
										</v-sheet>
										
										<div class="flex-fill d-flex flex-column ga-1 align-start justify-start">
											<div><span>កូដគ្រឿង៖</span> <b>{{item.jewelryCode}}</b></div>
											<div><span>ទឹក៖</span> <b>{{item.materialCode}}-{{item.netLevel}}% </b> <span>,ទម្ងន់៖ </span><b>{{item.weightInit}}</b></div>
										</div>
									</div>
									
								</td>
								<td></td>
								<td>Germany</td>
							</tr>
						</table>
					</div>
				</div>
			</div>
		</v-sheet>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				:disabled="loading"
				elevation="5"
				variant="elevated"
				append-icon="mdi-printer"
				color="primary"
				:text="$t('print')"
				@click.prevent="print"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>
table, th, td {
	border: 1px solid grey;
	border-collapse: collapse;
}

th, td {
	padding-left: 5px;
	padding-top: 5px;
	padding-bottom: 5px;
}
</style>