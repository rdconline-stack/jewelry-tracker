<script setup lang="ts">

const showChild = ref(false);
withDefaults(defineProps<{
	id?: number,
	news?: string
}>(), {id: 19, news: "Hello"})
</script>

<template>
	<v-card>
		<v-card-item>
			<div class="text-capitalize">{{ news }}</div>
			<div>Parent Component({{ id }}) :</div>
			<v-btn @click="showChild = !showChild">Show Child</v-btn>
			<TestChild v-if="showChild">
				<template
					#default="{ removeLastIndex , removeFirstIndex}"
				>
					<v-btn @click="removeLastIndex">
						Remove Last Index
					</v-btn>
					<v-btn @click="removeFirstIndex">
						Remove First Index
					</v-btn>
				</template>
			</TestChild>
		</v-card-item>
	</v-card>
</template>

<style scoped>

</style>