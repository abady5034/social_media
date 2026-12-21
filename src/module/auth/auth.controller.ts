import { Router } from "express";
import type { Request, Response } from "express";
import authService from "./auth.service";
import { auth, IRequest, IUser, response } from "../../common/index";
import { validation } from "../../common/middleware/validator.middleware";
import { confirmforgetPasswordSchema, forgetPasswordSchema, loginConfirmSchema, loginSchema, newPasswordSchema, resendOtpSchema, resetPasswordSchema, rotateTokenSchema, signUpSchema, TwoStepVerificationConfirmDTO, twoStepVerificationConfirmSchema, twoStepVerificationSchema, verifyAccountSchema } from "./auth.validation";
import { HydratedDocument } from "mongoose";

const router = Router({ strict: true, caseSensitive: true });

router.get("/check-health", async (req: Request, res: Response): Promise<Response> => {
  return res.status(200).json({ message: "Done From Auth" });
});

router.post(
  "/signup",
  validation({ schema: signUpSchema }),
  async (req: Request, res: Response) => {
    let data = await authService.signup(req.body);
    response({ res, ...data });
  },
);

router.post("/verify-account", validation({ schema: verifyAccountSchema }), async (req: Request, res: Response) => {
  let data = await authService.verifyAccount(req.body)
  response({ res, ...data })
})

router.post("/2-step-verification/enable", validation({ schema: twoStepVerificationSchema }), auth, async (req: IRequest, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.twoStepVerificationEnable(req.user as HydratedDocument<IUser>, issuer)
  response({ res, ...data })
})

router.post("/2-step-verification/disable", validation({ schema: twoStepVerificationSchema }), auth, async (req: IRequest, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.twoStepVerificationDisable(req.user as HydratedDocument<IUser>, issuer)
  response({ res, ...data })
})

router.post("/2-step-verification-confirm", validation({ schema: twoStepVerificationConfirmSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await authService.twoStepVerificationConfirm(req.user as HydratedDocument<IUser>, req.body as TwoStepVerificationConfirmDTO)
  response({ res, ...data })
})

router.post("/resnd-otp", validation({ schema: resendOtpSchema }), async (req: Request, res: Response) => {
  let data = await authService.resendOtp(req.body);
  response({ res, ...data })
})

router.post("/login", validation({ schema: loginSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.login(req.body, issuer);
  response({ res, ...data })
})

router.post("/login-confirm", validation({ schema: loginConfirmSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.loginConfirm(req.body, issuer);
  response({ res, ...data })
})

router.post("/rotateToken", validation({ schema: rotateTokenSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.rotateToken(req.body, issuer);
  response({ res, ...data })
})

router.post("/forget-password", validation({ schema: forgetPasswordSchema }), async (req: Request, res: Response) => {
  let data = await authService.forgetPassword(req.body);
  response({ res, ...data })
})

router.post("/forget-password-confirm", validation({ schema: confirmforgetPasswordSchema }), async (req: Request, res: Response) => {
  let issuer: string = `${req.protocol}://${req.host}`
  let data = await authService.confirmforgetPassword(req.body, issuer);
  response({ res, ...data })
})

router.post("/new-password", validation({ schema: newPasswordSchema }), async (req: Request, res: Response) => {
  let data = await authService.newPassword(req.body);
  response({ res, ...data })
})

router.post("/reset-password", validation({ schema: resetPasswordSchema }), auth, async (req: IRequest, res: Response) => {
  let data = await authService.resetPassword(req.user as IUser, req.body);
  response({ res, ...data })
})


export default router;
