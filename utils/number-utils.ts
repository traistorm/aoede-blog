export const formatNumber = (value: number | string): string => {
    if (value === null || value === undefined || value === "") return "";

    const num = Number(value);
    if (isNaN(num)) return String(value);

    return new Intl.NumberFormat("en-US").format(num);
};