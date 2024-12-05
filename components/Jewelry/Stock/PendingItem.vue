<script
	setup
	lang="ts"
>
import {useTimeAgo} from "@vueuse/core";

const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'selected'): void
}>()

</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-card
			class="text-body-2"
			width="300"
			v-bind="props"
			:elevation="isHovering ? 5 : 0"
			@click="emit('selected')"
		>
			<UtilImage
				:border="false"
				:height="150"
				:width="300"
				:src="item.avatarUrl"
				cover
			/>
			
			<v-card-title class="pa-1 text-body-1 d-flex flex-row">
				<div>{{ item.code }}</div>
				<v-spacer></v-spacer>
				<b>{{ item.grade }}</b>
			</v-card-title>
			
			<v-row
				dense
				justify="space-between"
				class="text-body-2 pa-1"
			>
				<v-col>{{ $t('weight') + $t('transferOut') }}: <b class="text-indigo-accent-4">{{
						formatNumber(item.weight)
					}}</b>
				</v-col>
				<v-col
					align="end"
					cols="4"
				>
					{{ item.size }}
				</v-col>
			</v-row>
			<v-row
				dense
				justify="space-between"
				class="text-body-2 pa-1"
				align="center"
			>
				<v-col cols="5">
					<v-chip
						label
						color="primary"
						class="font-weight-bold"
					>{{ item.createdByProfile.firstname }} {{ item.createdByProfile.lastname }}
					</v-chip>
				</v-col>
				<v-col
					cols="2"
					align-self="center"
					align="center"
				>
					<v-icon
						color="orange"
						icon="mdi-chevron-right-circle-outline"
					/>
				</v-col>
				<v-col
					cols="5"
					align="end"
				>
					<b v-if="item.metadata">{{ item.metadata.targetTransfer.fullName }}</b>
				</v-col>
			</v-row>
			
			<v-divider/>
			<v-card-actions class="py-0">
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
				/>
				<v-spacer/>
				<div class="text-capitalize">
					{{ useTimeAgo(item.createdAt).value }}
				</div>
			</v-card-actions>
		
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>