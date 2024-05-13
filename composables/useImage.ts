export const useImage = () => {
    const compress = (imgToCompress: any, resizingFactor: number, quality: number, callback: any) => {
        // showing the compressed image
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        const originalWidth = imgToCompress.width;
        const originalHeight = imgToCompress.height;

        const canvasWidth = originalWidth * resizingFactor;
        const canvasHeight = originalHeight * resizingFactor;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // @ts-ignore
        context.drawImage(
            imgToCompress,
            0,
            0,
            originalWidth * resizingFactor,
            originalHeight * resizingFactor
        );

        // reducing the quality of the image
        // let compressedImage;
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    callback(blob);
                    // compressedImage.src = URL.createObjectURL(compressedImageBlob);
                    // document.querySelector("#size").innerHTML = bytesToSize(blob.size);
                }
            },
            "image/*",
            quality
        );
        // return compressedImage;
    }
    return {
        compress
    }
}