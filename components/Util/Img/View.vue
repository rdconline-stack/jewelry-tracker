<script
	setup
	lang="ts"
>
import {UseClipboard} from "@vueuse/components";

const props = withDefaults(defineProps<{
	item?: any,
	src: string;
}>(), {})

const dialogImg = ref(false);
const fullImg = () => {
	dialogImg.value = true
}
</script>

<template>
	<slot :dialog="fullImg"/>
	<v-dialog
		v-model="dialogImg"
		width="auto"
	>
		<v-card min-width="850">
			
			<v-img
				:aspect-ratio="1"
				:src="useImageUrl(src, 0, 0)"
			>
				<template #default>
					<div class="d-flex flex-row justify-space-between align-start py-1 px-3">
						<div
							class="d-flex flex-column text-caption"
							v-if="item"
						>
							<UseClipboard
								#="{copy, copied,text}"
								:source="item?.designCode || item?.jewelryCode "
							>
								<div
									class="font-weight-bold text-body-2 d-flex flex-row align-center"
								>
									{{ item?.designCode || item?.jewelryCode }}
									<v-btn
										color="black"
										variant="text"
										size="x-small"
										@click="copy()"
										:icon="copied ? '$copied' : '$copy'"
									/>
								</div>
							</UseClipboard>
							<LogicCustomer
								:id="item.customerId"
								#="{customerName, color, group, phone}"
							>
								<div class="d-flex flex-row ">
									<strong :class="`text-${color}`">{{ group }}:</strong>
									<div class="text-right ">{{ customerName }}</div>
								</div>
								<div>{{ phone }}</div>
							</LogicCustomer>
						</div>
						<div class="text-caption d-flex flex-column align-end pt-1">
							<div v-tooltip:left="'បង្កើត'">
								<v-icon icon="mdi-calendar-end"/>
								:
								{{ useDateFormat(item.createdAt, 'DD/MM/YYYY') }}
							</div>
							<b>{{ useTimeAgo(item.createdAt).value }}</b>
						</div>
					</div>
				</template>
				<template v-slot:placeholder>
					<div class="d-flex align-center justify-center fill-height">
						<v-progress-circular
							color="grey-lighten-4"
							indeterminate
						></v-progress-circular>
					</div>
				</template>
			</v-img>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>