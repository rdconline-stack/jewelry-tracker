<script
	setup
	lang="ts"
>
const prop = defineProps<{
	valueA: number;
	valueB: number;
}>();
const balance = () => {
	return Number(prop.valueA - prop.valueB);
}

</script>

<template>
	<div class=" d-flex flex-row">
		<span>
			{{
				balance() < 0 ? $t('over') + ':' :
					balance() > 0 ? $t('below') + ':' :
						''
			}}
		</span>
		<v-sheet
			width="20"
			class="font-weight-bold"
			:class="balance() < 0 ? 'text-blue-grey-darken-4' :
					balance() > 0 ? 'text-red-darken-4' : ''"
		>{{ formatNumber(Math.abs(balance()), 'standard', 0) }}
		</v-sheet>
	</div>
</template>

<style scoped>

</style>