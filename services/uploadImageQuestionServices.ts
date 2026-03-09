
import api, { apiUpload } from ".";

export const fetchUploadImages = async () => {
    const data = await api.get("teacher/daily-exam/questions/upload/image");

    return data?.data;
};


export const uploadImageStore = async (payload: FormData) => {
    const data = await apiUpload.post("teacher/daily-exam/questions/upload/image", payload);

    return data;
}
