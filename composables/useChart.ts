import {CHART_COLORS, color, transparentize} from "~/utils/chart";

export const useChart = () => {
    const titleFont = {
        size: 16,
        family: "'Plus Jakarta Sans', 'Siemreap', sans-serif"
    }
    const labelFont = {
        size: 14,
        family: "'Plus Jakarta Sans', 'Siemreap', sans-serif"
    }
    const scaleFont = {
        size: 12,
        family: "'Plus Jakarta Sans', 'Siemreap', sans-serif"
    }
    const label = {
        size: 10,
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
        scaleFont,
        titleFont,
        label,
        labelFont,
        tooltip
    }
}