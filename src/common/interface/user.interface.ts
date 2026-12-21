import { GenderEnum, PrivacyAccountEnum, ProviderEnum, RoleEnum, twoStepVerificationEnum } from "../index";

export interface IUser {
  _id?: number;
  name: string;
  email: string;
  age: number;
  bio: string
  password: string;
  role: RoleEnum;
  gender: GenderEnum;
  phoneNumber: string;
  isVerived?: boolean;
  privacyAccount?: PrivacyAccountEnum
  twoStepVerification?: twoStepVerificationEnum
  provider?: ProviderEnum
  profileImage?: string
  coverImage?: string[]
  followers?: string[]
  followersCount?: number
  blocked?: string[]
  created_at?: string
  updated_at?: string
  deleted_at?: string | undefined
}
