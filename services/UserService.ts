import { AxiosResponse } from "axios";
import { ApiResponse, LoginReponse, LoginRequest } from "../models/Models";
import APIManager from "./APIManager";

export default class UserService { 
    static async createUser(loginRequestDto: LoginRequest): Promise<ApiResponse<LoginReponse>> {
        const response: AxiosResponse<ApiResponse<LoginReponse>> = await APIManager.post<ApiResponse<LoginReponse>>('user/createaccount', loginRequestDto);
        return response.data;
    }
}