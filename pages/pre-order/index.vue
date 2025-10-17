<script
	setup
	lang="ts"
>

</script>

<template>
	<div>
		<v-btn
			icon="mdi-printer"
			@click="printElement('printTest')"
		/>
	</div>
	<div id="printTest">
		<div class="section">
			<h1>Section 1</h1>
			<p>This content will appear on the first page.</p>
		</div>

		<div class="page-break"></div>

		<div class="section no-break">
			<h1>Section 2</h1>
			<p>This content will start on a new page and won't be split across pages.</p>
		</div>


		<div class="section">
			<h1>Section 3</h1>
			<p>This content will start on another new page.</p>
		</div>
	</div>
</template>

<style scoped>
@media print {
	.page-break {
		page-break-before: always; /* Forces a page break before this element */
	}

	.no-break {
		page-break-inside: avoid; /* Prevents breaking inside this element */
	}

	.section {
		margin-bottom: 40px;
	}
}
</style>