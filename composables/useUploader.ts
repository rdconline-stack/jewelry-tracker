export const useUploader = () => {
    const upload = async (formData: any) => {
        try {
            const {mediaApi, mediaBucket, mediaFolder, mediaAuth, mediaToken} = useRuntimeConfig().public;
            const {data} = await useFetch(mediaApi, {
                body: formData,
                method: 'post',
            // @ts-ignore
                headers: {
                    token: mediaToken,
                    authorization: mediaAuth
                },
                params: {
                    folder: mediaFolder,
                    bucket: mediaBucket,
                    key: 'jewelry'
                }
            });
            // @ts-ignore
            return data.value['name'];
        } catch (e) {
            return null;
        }
    };
    return {
        upload
    }
}