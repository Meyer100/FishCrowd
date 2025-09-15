import { BaitType } from "../enums/BaitType";
import { ErrorCode } from "../enums/ErrorCode";
import { FishType } from "../enums/FishType";
import { Role } from "../enums/Role";
import { SubscriptionLevel } from "../enums/SubscriptionLevel";

// ─────────────────────────────── 
// 📝 All files are named after c# models, so its easy to find matching model on API
// ───────────────────────────────

export type ApiResponse<T> = {
    data: T;
    errorCode: ErrorCode;
}

export type UserDTO = {
    userId: number;
    username: string;
    userTag: string;
    Role: Role;
    subscriptionLevel: SubscriptionLevel;
}

export type LoginRequest = {
    username: string;
    deviceId: string;
}

export type LoginReponse = {
    username: string;
    userTag: string;
    accessToken: string;
    recoveryCode: string;
    deviceId: string;
    role: string;
    subscriptionLevel: string;
    registered: Date;
}

export type AddFishRequest = {
    accessCode?: string;
    fishType?: FishType;
    baitType?: BaitType;
    weight?: number;
    height?: number;
    lat?: number;
    lng?: number;
    isPublic?: boolean;
    cityName?: string;
}

export type AddFishResponse = {
    fishId: number;
    fishType: FishType;
    baitType: BaitType;
    weight: number;
    height: number;
    lat: number;
    lng: number;
    isPublic: boolean;
    cityName?: string;
    caughtTime: Date;
}

export type FishCaughtResponse = {
    fishId: number;
    fishType: FishType;
    baitType: BaitType;
    weight: number;
    height: number;
    lat: number;
    lng: number;
    isPublic: boolean;
    cityName?: string;
    caughtTime: Date;
    user: UserDTO;
}