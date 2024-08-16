import Chart from "chart.js/auto";
import {CHART_COLORS, color, transparentize} from "~/utils/chart";
export const useChart = () => {
    const generateVisual = (chartId: string, config: any, chartRef: Ref<any>) => {
        if(chartRef.value) {
            chartRef.value.clear();
            chartRef.value.destroy();
        }
        chartRef.value = new Chart(
            document.getElementById(chartId) as HTMLCanvasElement,
            config
        )
    }
    return {
        color,
        CHART_COLORS,
        transparentize,
        generateVisual
    }
}