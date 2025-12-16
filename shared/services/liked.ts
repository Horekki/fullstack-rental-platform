import { axiosInstance } from "./instance";
import { CreateLikedItemValues, LikedDTO } from "./dto/liked.dto";


export const getLiked = async (): Promise<LikedDTO> => {
    return (await axiosInstance.get<LikedDTO>('/liked')).data;
};

export const removeLiked = async (id: number): Promise<LikedDTO> => {
    return (await axiosInstance.delete<LikedDTO>('/liked/' + id)).data;
};

export const addLikedItem = async (values: CreateLikedItemValues): Promise<LikedDTO> => {
    return (await axiosInstance.post<LikedDTO>('/liked', values)).data;
};