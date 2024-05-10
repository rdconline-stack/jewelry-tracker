<script setup lang="ts">
definePageMeta({
	middleware: "protected"
});
const id = ref<number>(10);
const news = ref<string>("this is abc new!")
const routeToPage1 = () => {
	navigateTo({
		path: '/test/page1',
		query: {
			"id": id.value,
			"news": news.value
		}
	})
}
const IDRoute = ref<number>(0);
const routeToPageById = (id: number) => {
  navigateTo({
	  path: `/test/${id}`,
	  query: {
		  news: news.value
	  }
  })
}
</script>

<template>
	<div class="pa-2 d-flex ga-2 flex-column    ">
		<TestParent :id :news>
			<TestChild></TestChild>
		</TestParent>
		<div class="d-flex flex-row ga-2">
			<v-text-field
				label="ID"
				variant="outlined"
				hide-details
				v-model.number="IDRoute"
			></v-text-field>
			<v-text-field
				label="News"
				variant="outlined"
				hide-details
				v-model="news"
			></v-text-field>
		</div>
		<div class="d-flex flex-row ga-2">
			<v-btn
				text="page 1"
				@click="routeToPage1"
			></v-btn>
			<v-btn
				:text="`page ${IDRoute}`"
				@click="routeToPageById(IDRoute)"
			></v-btn>
		</div>
		<v-sheet width="500" height="400" border>
			<NuxtPage></NuxtPage>
		</v-sheet>
	</div>
</template>