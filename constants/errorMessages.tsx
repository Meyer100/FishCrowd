// constants/errorMessages.ts
import { ErrorCode } from '../enums/ErrorCode';

export const errorMessages: Record<ErrorCode, string> = {
  [ErrorCode.None]: '',
  [ErrorCode.ServerError]: 'Der opstod en serverfejl. Prøv igen senere.',
  [ErrorCode.EmptyArgument]: 'Mangler nødvendige oplysninger.',
  [ErrorCode.UnAuthorized]: 'Du har ikke adgang.',

  [ErrorCode.UsernameTooShortOrLong]: 'Navnet skal være mellem 2 og 20 tegn.',
  [ErrorCode.DeviceAlreadyHasUser]: 'Denne enhed har allerede en bruger.',
  [ErrorCode.UserDoesNotExists]: 'Brugeren findes ikke.',

  [ErrorCode.NoFishCaughtFound]: 'Ingen fangster blev fundet.',
};
