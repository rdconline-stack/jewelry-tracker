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
    const randomNumber = (from: number, to: number): number => {
        const min = Math.ceil(from);
        const max = Math.floor(to);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    const randomArrayNumber = (from: number, to: number, arrayLength: number) => {
        let ranArray = [];
        for (let i = 0; i < arrayLength; i++) {
            ranArray.push(randomNumber(from, to))
        }
        return ranArray;
    }
    return {
        randomArrayNumber,
        randomNumber,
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