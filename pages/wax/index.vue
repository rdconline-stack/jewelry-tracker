<script
	setup
	lang="ts"
>


const items = ref([
	{
		remark: 23,
		title: 'Hello',
		total: 293,
		cancel: 231
	},
	{
		remark: 23,
		title: 'Check',
		total: 93,
		cancel: 221,
	},
	{
		remark: 60,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 60,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 60,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	},
	{
		remark: 70,
		title: 'Check',
		total: 66,
		cancel: 201,
	}
]);

const indexItems = computed(() => items.value.map((item, index) => {
	return {
		...item,
		globalIndex: index + 1,
	}
}))
const checkRemark = computed(() => [...new Set(items.value.map((item: any) => item.remark))])

</script>
<template>
	<div>
		<table class="border">
			<tr>
				<th>no</th>
				<th>remark</th>
				<th>title</th>
				<th>total</th>
				<th>cancel</th>
			</tr>
			<template v-for="remark in checkRemark">
				<tr
					v-for="(item, index) in indexItems.filter((it: any) => it.remark == remark)"
					:key="index"
				>
					<td>{{
							item.globalIndex
						}}
					</td>
					<td
						:rowspan="items.filter((it: any) => it.remark == remark).length"
						v-if="index == 0"
					>{{ item.remark }}
					</td>
					<td>{{ item.title }}</td>
					<td>{{ item.total }}</td>
					<td>{{ item.cancel }}</td>
				</tr>
			</template>
		
		</table>
	</div>
</template>
<!--<template>-->
<!--	<div>-->
<!--		&lt;!&ndash;		<div>&ndash;&gt;-->
<!--		&lt;!&ndash;			<UtilCameraCapture/>&ndash;&gt;-->
<!--		&lt;!&ndash;		</div>&ndash;&gt;-->
<!--	</div>-->
<!--</template>-->

<style scoped>

table, th, td {
	border: 1px solid black;
}
</style>