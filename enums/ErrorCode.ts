
export enum ErrorCode {
    None = 0,
    ServerError = 1,
    EmptyArgument = 2,
    UnAuthorized = 3,

    UsernameTooShortOrLong = 1000,
    DeviceAlreadyHasUser = 1001,
    UserDoesNotExists = 1002,

    NoFishCaughtFound = 2000,    
}