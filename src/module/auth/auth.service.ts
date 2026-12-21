import { HydratedDocument } from "mongoose";
import { BadRequestException, blockUser, compareHash, confirmNewToken, generateHash, generateToken, IUser, newToken, OTP, rotateToken, triesKey, twoStepVerificationEnum } from "../../common/index";
import { DatabaseRepo } from "../../database/db.repo";
import { userModel } from "../../database/model/user.model";
import { ConfirmResetPassword, ForgetPasswordDTO, LoginConfirmDTO, LoginDTO, NewPasswordDTO, ResendOtpDTO, ResetPasswordDTO, RotateTokenDTO, TwoStepVerificationConfirmDTO, VerifyAccountDTO } from "./auth.validation";


class AuthService {
  private readonly authRepo: DatabaseRepo<IUser>;

  constructor() {
    this.authRepo = new DatabaseRepo<IUser>(userModel);
  }

  async signup(body: IUser) {
    let { name, email, age, password, bio, role, gender, phoneNumber } = body
    let user = await this.authRepo.findOne({ filter: { email } })
    if (user) throw new BadRequestException({ message: "Email Already Exists" })
    let passHash = await generateHash({ plaintext: password })
    let result = await this.authRepo.create({ data: { name, email, age, bio, password: passHash, role, gender, phoneNumber } }) as HydratedDocument<IUser>
    OTP.sendOTP({ userId: String(result._id), recipients: { to: email }, purpose: "Verify Acount", })
    let token = newToken({ user: result.toJSON(), sub: "Login Confirm" })
    return { message: `User Signup Successfuly\nOTP Send To Email : ${email}`, data: { user: result.toJSON(), token } }
  }

  async verifyAccount(body: VerifyAccountDTO) {
    let { email, otp } = body
    let user = await this.authRepo.exists({ filter: { email } })
    confirmNewToken({ user: user.toJSON(), token: body.token })
    blockUser(String(user._id))
    if (user.isVerived) throw new BadRequestException({ message: "User Already Verified" })
    OTP.confirmOTP({ otp, userId: String(user._id) })
    user.isVerived = true
    return { message: "User Verified Done" }
  }

  async resendOtp(body: ResendOtpDTO) {
    let { email } = body;
    let user = await this.authRepo.exists({ filter: { email } })
    OTP.sendOTP({ userId: String(user._id), recipients: { to: email }, purpose: "OTP Verification", })
    let token = newToken({ user: user.toJSON(), sub: "Login Confirm" })
    return { message: `OTP Send Done To Email : ${user.email}`, data: { token } }
  }

  async login(body: LoginDTO, issuer: string) {
    let { email, password } = body
    let user = await this.authRepo.exists({ filter: { email } })
    blockUser(String(user._id))
    let isMatched = await compareHash({ plaintext: password, hashText: user.password })
    if (!isMatched) {
      triesKey(String(user._id))
      throw new BadRequestException({ message: "Password Wrong" })
    }
    if (user.twoStepVerification === twoStepVerificationEnum.enable) {
      OTP.sendOTP({ userId: String(user._id), recipients: { to: user.email }, purpose: "Login Confirm" })
      let token = newToken({ user: user.toJSON(), issuer, sub: "Login Confirm" })
      return { message: `OTP Send Done To Email : ${user.email}`, data: { token } }
    }
    let { accessToken, refreshToken } = generateToken({ user, issuer })
    return { message: "Login Successfuly", data: { accessToken, refreshToken } }
  }

  async loginConfirm(body: LoginConfirmDTO, issuer: string) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    confirmNewToken({ user: user.toJSON(), token: body.token })
    blockUser(String(user._id))
    OTP.confirmOTP({ otp: body.otp, userId: String(user._id) })
    let { accessToken, refreshToken } = generateToken({ user, issuer })
    return { message: "Login Successfuly", data: { accessToken, refreshToken } }
  }

  async rotateToken(body: RotateTokenDTO, issuer: string) {
    let accessToken = rotateToken({ refreshToken: body.refreshToken, issuer })
    return { data: accessToken }
  }

  async forgetPassword(body: ForgetPasswordDTO) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    OTP.sendOTP({ userId: String(user.email), recipients: { to: user.email }, purpose: "Change Password Verification", })
    let token = newToken({ user: user.toJSON(), sub: "Login Confirm" })
    return { message: `OTP Send Done To Email : ${user.email}`, data: { token } }
  }

  async confirmforgetPassword(body: ConfirmResetPassword, issuer: string) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    confirmNewToken({ user: user.toJSON(), token: body.token })
    blockUser(String(user._id))
    OTP.confirmOTP({ otp: body.otp, userId: String(user._id) })
    newToken({ user, issuer, sub: "Forget Password" })
    return { message: "OTP Correct" }
  }

  async newPassword(body: NewPasswordDTO) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    await confirmNewToken({ user, token: body.token })
    user.password = await generateHash({ plaintext: body.newPassword })
    user.save()
    return { message: "Password Updated Successfuly" }
  }

  async resetPassword(user: IUser, body: ResetPasswordDTO) {
    let { oldPassword, newPassword } = body
    let isMatched = compareHash({ plaintext: oldPassword, hashText: user.password })
    if (!isMatched) throw new BadRequestException({ message: "Old Password Is Wrong" })
    let passHash = await generateHash({ plaintext: newPassword })
    await this.authRepo.updateOne({ filter: { email: user.email }, data: { password: passHash } })
    return { message: "Password Added Successfuly" }
  }

  async twoStepVerificationEnable(user: HydratedDocument<IUser>, issuer: string) {
    if (user.twoStepVerification == twoStepVerificationEnum.enable) throw new BadRequestException({ message: `it is already ${user.twoStepVerification}` })
    OTP.sendOTP({ userId: String(user._id), recipients: { to: user.email }, purpose: "2 Step Verification" })
    let token = newToken({ sub: "Two Step Verification Confirm", user: user.toJSON(), issuer })
    return { message: `OTP Send Done To Email : ${user.email}`, data: { token } }
  }

  async twoStepVerificationDisable(user: HydratedDocument<IUser>, issuer: string) {
    if (user.twoStepVerification == twoStepVerificationEnum.disable) throw new BadRequestException({ message: `it is already ${user.twoStepVerification}` })
    OTP.sendOTP({ userId: String(user._id), recipients: { to: user.email }, purpose: "2 Step Verification" })
    let token = newToken({ sub: "Two Step Verification Confirm", user: user.toJSON(), issuer })
    return { message: `OTP Send Done To Email : ${user.email}`, data: { token } }
  }

  async twoStepVerificationConfirm(user: HydratedDocument<IUser>, body: TwoStepVerificationConfirmDTO) {
    blockUser(String(user._id))
    await confirmNewToken({ user: user.toJSON(), token: body.token })
    await OTP.confirmOTP({ otp: body.otp, userId: String(user._id) })
    user.twoStepVerification = user.twoStepVerification === twoStepVerificationEnum.enable ? twoStepVerificationEnum.disable : twoStepVerificationEnum.enable
    await user.save()
    return { message: `2-Step Verification : ${user.twoStepVerification}`, data: user.toJSON() }
  }
}


export default new AuthService();














/**
 * 
 * logout : 
 * 1. token => invalid 
 * token ==> user 3amel login wla l2 
 *   access token , refresh token
 *   iat ===> refresh token 1:00
 *   ttl ===> refresh token 11:00
 */