const MESSAGES = {
  "Invalid login credentials": "Email o contraseña incorrectos.",
  "User already registered": "Ya existe una cuenta con ese email.",
  // Las cuentas nuevas quedan sin confirmar hasta que la empresa las aprueba.
  "Email not confirmed":
    "Tu cuenta todavía está en revisión. Te vamos a avisar por mail cuando esté aprobada.",
  "Password should be at least 6 characters.":
    "La contraseña debe tener al menos 6 caracteres.",
};

export const translateAuthError = (message) => MESSAGES[message] ?? message;
