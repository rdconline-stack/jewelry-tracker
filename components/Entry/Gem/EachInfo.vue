<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";

defineProps<{
	items: GemItem[]
}>();
const shapeMap = useState<any>('shapeMap')
</script>

<template>
	<v-list
		rounded
		class="pa-0 ma-0 my-1 border-t border-e border-s"
		density="compact"
	>
		<v-hover v-for="(gem, index) in items">
			<template #default="{props, isHovering}">
				<v-list-item
					v-bind="props"
					class="py-0 my-0 border-b"
					:class="{'text-indigo bg-indigo-lighten-5': isHovering}"
				>
					<div
						class="d-flex flex-row align-center ga-2 justify-space-between pa-0"
					>
						<div
							class="d-flex flex-row align-center ga-2"
						>
							<v-sheet
								width="10"
								class="font-weight-bold"
							>{{ index + 1 }}.
							</v-sheet>
							<UtilImage
								:width="30"
								:height="30"
								:src="shapeMap[gem.shape].avatarUrl"
								:border="false"
							/>
						</div>
						<v-sheet
							width="135"
							class="text-start"
						>{{ $t('size') }}៖ <b>{{ gem.length }} mm </b> X {{ gem.width }}
						</v-sheet>
						<div>{{ useUtil().numberFormatToFixed(gem.weightCT) }} ct</div>
						<v-sheet
							width="60"
							class="text-end font-weight-bold"
						>{{ useUtil().numberFormatToFixed(gem.quantity) }} p
						</v-sheet>
					</div>
				</v-list-item>
			</template>
		
		</v-hover>
	</v-list>
</template>

<style scoped>

</style>