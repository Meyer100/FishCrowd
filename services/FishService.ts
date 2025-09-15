import { AxiosResponse } from "axios";
import { ApiResponse, AddFishRequest, AddFishResponse, FishCaughtResponse } from "../models/Models";
import APIManager from "./APIManager";

export default class FishService { 
    static async addFish(addFishRequest: AddFishRequest): Promise<ApiResponse<AddFishResponse>> {
        const response: AxiosResponse<ApiResponse<AddFishResponse>> = await APIManager.post<ApiResponse<AddFishResponse>>('fish', addFishRequest);
        return response.data;
    }

    static async getAllFish(): Promise<ApiResponse<FishCaughtResponse[]>> {
        const response: AxiosResponse<ApiResponse<FishCaughtResponse[]>> = await APIManager.get<ApiResponse<FishCaughtResponse[]>>('fish?accesscode=' + '77472e4a30544e38a940974d1dbe9a4b');
        return response.data;
    }
}