<script
	lang="ts"
	setup
>
const props = defineProps<{
	value: any[]
}>()
</script>

<style scoped>

</style>

<template>
	<table
		class="w-100"
	
	>
		<tbody>
		<tr
			v-for="(item, index) in (value ?? [])"
			:key="index"
		>
			<td
				class="text-center"
				width="20"
			>{{ index + 1 }}.
			</td>
			<td>
				<LogicEntryCategory
					:id="item.entryCategoryId"
					#default="{title}"
				>
					<v-sheet
						max-width="159"
						min-width="90"
					>
						<div class="font-weight-bold">{{ item?.entryNumber }}</div>
						<span>{{ title }}</span>
					
					</v-sheet>
				</LogicEntryCategory>
			</td>
			<td class="text-center">{{ item.jewelryTotalCount }}</td>
			<td class="">{{ formatNum(item.weightInit) }}</td>
			<td class="text-end">
				<v-sheet width="30">
											<span v-if="item.weightAddedMaterial + item.weightAddedStone">+
											{{ formatNum(item.weightAddedMaterial + item.weightAddedStone) }}
											</span>
				</v-sheet>
			</td>
			<td
				class="text-end"
			>
				<v-sheet width="25">
											<span v-if="item.weightSpare">{{
													formatNum(item.weightSpare)
												}}</span></v-sheet>
			</td>
			<td
				class="text-end"
			>
				<div>
					{{ formatNum(item.weightRemainingMaterial + item.weightRemainingStone) }}
				</div>
				<div
					v-if="item.weightRemainingMaterialAudit"
					class="d-flex flex-row align-center justify-end"
				>
					<span class=" ">{{
							formatNum(item.weightRemainingMaterialAudit)
						}}</span>
					:
					<v-icon
						icon="mdi-recycle-variant"
						size="x-small"
					/>
				</div>
			</td>
			<td class="text-end ">{{ formatNum(item.weightUpdate) }}</td>
			<td class="text-end">
										<div v-if="item.weightLoss < 0">{{ $t('over') }}</div>
				<span class="text-red ">{{
												formatNum(Math.abs(item.weightLoss))
											}}</span>
			</td>
		</tr>
		</tbody>
		<thead>
		<tr>
			<th
				width="20"
			>
				{{ $t('index') }}.
			</th>
			<th>
				{{ $t('entryNumber') }}
			</th>
			<th>
				{{ $t('quantity') + $t('jw') }}
			</th>
			<th>
				{{ $t('init') }}
			</th>
			<th>
				{{ $t('add') }}
			</th>
			<th class="text-center">
				{{ $t('spare') }}
			</th>
			<th>
				{{ $t('return') }}
			</th>
			<th>
				{{ $t('update') }}
			</th>
			<th>
				{{ $t('loss') }}
			</th>
		</tr>
		</thead>
	</table>
</template>