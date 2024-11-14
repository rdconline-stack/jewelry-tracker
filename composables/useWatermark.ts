import {useDateFormat} from "@vueuse/core";

export const useWatermark = () => {
    async function blobToImage(blob: Blob): Promise<HTMLImageElement> {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const url = URL.createObjectURL(blob);

            img.onload = () => {
                resolve(img);
                URL.revokeObjectURL(url); // Clean up the object URL
            };

            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Blob to Image conversion failed'));
            };

            img.src = url;
        });
    }

    const withText = async (originalImage: Blob, text: string) => {
        const canvasImage = await blobToImage(originalImage);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        const userProfile = useState<any>('authProfile');
        const fullName = userProfile?.value.profile?.firstname + userProfile?.value.profile?.lastname;
        text = `Date: ${useDateFormat(new Date, 'DD/MM/YYYY hh:mm a').value}, By: [${fullName}] ${text}`
        const canvasWidth = canvasImage.width;
        const canvasHeight = canvasImage.height;

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // initializing the canvas with the original image
        //@ts-ignore
        context.drawImage(canvasImage, 0, 0, canvasWidth, canvasHeight);

        // Set watermark style
        //@ts-ignore
        context.font = '12px serif';
        //@ts-ignore
        context.fillStyle = 'rgba(0, 0, 0, 0.5)'; // Background color and opacity
        //@ts-ignore
        const textWidth = context.measureText(text).width;
        const textHeight = 14; // Approximate height of the text
        const padding = 10;

        // Draw background rectangle
        //@ts-ignore
        context.fillRect(0, canvasImage.height - textHeight - padding, canvasImage.width, textHeight + padding);

        // Set text color and draw text
        //@ts-ignore
        context.fillStyle = 'white';
        //@ts-ignore
        context.fillText(text, padding / 2, canvasImage.height - padding / 2);

        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Canvas to Blob conversion failed'));
                }
            });
        });
    }
    const withImage = (image: string) => {
        return image;
    }
    return {
        withText
    }
}