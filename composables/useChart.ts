import {CHART_COLORS, color, transparentize} from "~/utils/chart";

export const useChart = () => {
    const titleFont = {
        fontColor: 'black',
        size: 16,
        family: "'Plus Jakarta Sans', 'Siemreap', sans-serif"
    }
    const labelFont = {
        size: 14,
        family: "'Plus Jakarta Sans', 'Siemreap', sans-serif"
    }
    const tooltip = {
        titleFont: titleFont,
        bodyFont: titleFont,
    }

    return {
        color,
        CHART_COLORS,
        transparentize,
        titleFont,
        labelFont,
        tooltip
    }
}