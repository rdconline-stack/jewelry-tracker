export const useIcon = () => {
	const icons: any[] = [
		{
			value: 'order',
			icon: 'mdi-arrow-right-bottom',
			color: '#5C6BC0'
		},
		{
			value: 'design',
			icon: 'mdi-draw',
			color: '#9FA8DA'
		},
		{
			value: 'print',
			icon: 'mdi-printer-check',
			color: '#F8BBD0'
		},
		{
			value: 'prepare-wax',
			icon: 'mdi-merge',
			color: '#1976D2'
		},
		{
			value: 'wax',
			icon: 'mdi-select-group',
			color: '#7B1FA2'
		},
		{
			value: 'cast',
			icon: 'mdi-water-check-outline',
			color: '#FB8C00'
		},
		{
			value: 'clean',
			icon: 'mdi-beaker-plus-outline',
			color: '#90A4AE'
		},
		{
			value: 'pop-clean',
			icon: 'mdi-beaker-minus-outline',
			color: '#37474F'
		},
		{
			value: 'finish',
			icon: 'mdi-check-all',
			color: '#FFFFFF00'
		},
	];
	const map: any = {}
	icons.forEach(i => {
		map[i.value] = i;
	})
	return map;
}
