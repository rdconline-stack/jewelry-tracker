export const useImageUrl = (src: string, width: number | string, height: number | string) => {
    if (!src || src.startsWith('http://') || src.startsWith('https://')) {
        return src;
    }
    // @ts-ignore
    const baseUrl: string = useRuntimeConfig().public.imageViewUrl;
    if (!width || !height) {
        return baseUrl
            .replace('[SRC]', src)
            //@ts-ignore
            .replace('[WIDTH]', width || '')
            //@ts-ignore
            .replace('[HEIGHT]', height || '');
    } else {
        try {
            //@ts-ignore
            const ratio = width / height;
            if (ratio > 0.8 && ratio < 1.2) {
                let size = width > height ? width : height;
                //@ts-ignore
                size = size <= 120 ? 120 : size <= 200 ? 256 : 500;
                return baseUrl
                    .replace('[SRC]', src)
                    .replace('[WIDTH]', size.toString())
                    .replace('[HEIGHT]', size.toString());
            }
            return baseUrl
                .replace('[SRC]', src)
                .replace('[WIDTH]', width.toString())
                .replace('[HEIGHT]', height.toString());
        } catch {
            return baseUrl
                .replace('[SRC]', src)
                .replace('[WIDTH]', width?.toString() || '')
                .replace('[HEIGHT]', height?.toString() || '');
        }
    }
}