<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>()

const loading = ref(false);
const holders = ref<any[]>([])
const submitData = ref({
	jewelryId: prop.item.id,
	users: []
})
const loadingSubmit = ref(false);
const sellerArray = ref<any[]>([])

const mapUser = ref<any>({})


const showOrder = ref(false)

const fetchHolder = async () => {
	loading.value = true;
	try {
		const data = await useUser().list(true);
		if (data.value) holders.value = data.value
			.filter(item => item.isActive)
		holders.value.forEach((item) => {
			mapUser.value[item.id] = item
		})
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
const onSubmit = async () => {
	submitData.value.users = sellerArray.value.map(id => ({
		userId: id,
		fullName: mapUser.value[id]?.fullName ?? '',
		avatarUrl: mapUser.value[id]?.avatarUrl ?? '',
	}));
	loadingSubmit.value = true;
	try {
		if (submitData.value.jewelryId) {
			const res = await useJewelry().setSeller(submitData.value);
			if (res) emit('close', res);
		}
	} catch (err) {
		console.error(err);
	} finally {
		loadingSubmit.value = false;
	}
}

onMounted(async () => {
	await fetchHolder();
	if (holders.value && holders.value.length > 0) {
		const holderMapById = holders.value.map((item) => item.id);
		sellerArray.value = prop.item.sellers.map(seller => seller.userId)
			.filter(id => holderMapById.includes(id));
	}
})
</script>

<template>
	<UtilDialogCard
		icon="check-decagram"
		title="គ្រឿងត្រួតពិនិត្យបញ្ចប់"
		class-header="bg-success-light"
		class-name="pa-1"
		@close="emit('close')"
	>
		<v-row
			dense
		>
			<v-col>
				<div class="pb-1 d-flex justify-center">
					<v-btn-toggle
						border
						divided
						v-model="showOrder"
						mandatory
					>
						<v-btn :value="true">{{ $t('order') }}</v-btn>
						<v-btn
							:value="false"
							append-icon="mdi-transit-connection"
						>{{ $t('jeweller') }}
						</v-btn>
					</v-btn-toggle>
				</div>
				<v-divider/>
				<v-sheet
					width="680"
					height="700"
					class="d-flex align-center justify-center ma-1"
				>
					<template v-if="showOrder">
						<PrintElementOrder
							:is-print="false"
							:item
						/>
					</template>
					<template v-if="!showOrder">
						<JewelryRecord :jewelry-id="item.id"/>
					</template>
				</v-sheet>
			</v-col>
			<v-col>
				<div
					class="border pa-2 text-body-2"
					v-if="item"
				>
					<div class="d-flex flex-row justify-space-between align-center">
						<div>រូបតំណាងៈ</div>
						<div>
							<UtilImgWithHover
								width="200"
								height="160"
								:init-size="200"
								:src="item.avatarUrl"
							/>
						</div>
					</div>
					<template v-if="item.finishedPhotoUrl">
						<div class="pb-2">រូបលើជញ្ជីងបញ្ចប់ៈ</div>
						<v-sheet
							border
							max-height="300"
							class="d-flex flex-row flex-wrap align-content-start pa-2  ga-2 overflow-auto"
						>
							<template v-for="sample in item.finishedPhotoUrl.split(';')">
								<UtilImgWithHover
									width="100"
									height="80"
									cover
									location="bottom center"
									:init-size="200"
									:src="sample"
								/>
							</template>
						</v-sheet>
					</template>
				</div>
				<div class="d-flex flex-row justify-center text-body-2 py-2 font-weight-bold text-accent">
					<v-icon icon="mdi-export"/>
					<span>{{
							$t('assign') + $t('seller')
						}}</span>
				</div>
				<v-list
					rounded
					width="400"
					height="400"
					border
					lines="two"
					class="ma-0 pa-0"
					select-strategy="multiple"
					color="success"
					v-model:selected="sellerArray"
				>
					<UtilLoading v-if="loading"/>
					<template v-else-if="holders.length > 0">
						<v-list-item
							v-for="(holder, index) in holders"
							:class="{'border-b': index + 1 < holders.length}"
							:value="holder.id"
							:key="holder.id"
						>
							<template #prepend="{isActive}">
								<v-avatar
									:size="isActive ? 40:35"
									variant="tonal"
									:image="holder.avatarUrl ? useImageUrl(holder.avatarUrl, 120, 120):  undefined"
									:icon="holder.avatarUrl ? undefined : 'mdi-account-circle-outline'"
								/>
							</template>
							<template #title="{isActive}">
								{{ isActive }}
								<span
									class="text-body-2"
									:class="{'font-weight-bold':isActive}"
								>{{ holder?.fullName }}</span>
							</template>
							<template #append="{isActive}">
								<v-icon
									v-if="isActive"
									color="accent"
									icon="mdi-checkbox-marked-circle-outline"
								/>
								<!--								<HelpJsonObj :obj="holder"/>-->
							</template>
						</v-list-item>
					</template>
					<template v-else>
						<UtilEmptyList/>
					</template>
				</v-list>
			</v-col>
		</v-row>
		<template #submit>
			<v-chip
				v-for="(user, index) in sellerArray"
				:key="index"
				@click="sellerArray.splice(index, 1)"
			>
				<template #prepend>
					{{ mapUser[user]?.fullName }}
				</template>
				<template #append>
					<v-avatar
						class="ml-1"
						size="small"
						:image="useImageUrl(mapUser[user]?.avatarUrl, 80, 80)"
					></v-avatar>
				</template>
			</v-chip>
			<v-btn
				variant="elevated"
				color="primary"
				:loading="loadingSubmit"
				@click="loadingSubmit ? undefined : onSubmit()"
			>submit
			</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>