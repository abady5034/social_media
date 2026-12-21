export let errorValidation: any = {
  invalidEmail: {
    ar: "البريد الالكتروني غير صحيح",
    en: "Email Invalid",
  },
  minLengthPassword: {
    ar: "يجب أن تكون كلمة المرور 8 خانات على الأقل",
    en: "Password must be at least 8 characters long",
  },
  upperCasePassword: {
    ar: "يجب أن تحتوي على حرف كبير واحد على الأقل (A-Z)",
    en: "Password must contain at least one uppercase letter",
  },
  lowerCasePassword: {
    ar: "يجب أن تحتوي على حرف صغير واحد على الأقل (a-z)",
    en: "Password must contain at least one lowercase letter",
  },
  numberPassword: {
    ar: "يجب أن تحتوي على رقم واحد على الأقل (0-9)",
    en: "Password must contain at least one number",
  },
  specialPassword: {
    ar: "يجب أن تحتوي على رمز خاص واحد على الأقل (مثل @$!%*?&)",
    en: "Password must contain at least one special character",
  },
  confirmPassword: {
    ar: "تاكيد كلمة المرور غير صحيحة",
    en: "Confirm Password Not Matched",
  },
  phoneErrors: {
    ar: "رقم الهاتف غير مدعوم",
    en: "Phone number not supported",
  },
  minAge: {
    ar: "السن يجب ان يكون اصغر من 60 و اكبر من 18",
    en: "Age Invalid",
  },
};

export let regex: any = {
  email: /^[a-zA-Z0-9._%+-]+@(gmail\.com|icloud\.com|outlook\.com)$/,
  phoneNumber: /^(?:\+201[0125]\d{8}|\+9665\d{8})$/,
  upperCasePassword: /[A-Z]/,
  lowerCasePassword: /[a-z]/,
  numberPassword: /[0-9]/,
  specialPassword: /[^A-Za-z0-9]/,
};

export const getErrorMessage = (errCode: string, lang: string = "en") => {
  return errorValidation[errCode][lang];
};
