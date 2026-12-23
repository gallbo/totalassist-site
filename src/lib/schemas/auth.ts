import { z } from "zod";

// Quita espacios, guiones y puntos y pasa a mayúsculas: "h 377-848" → "H377848".
// Se usa también al salir del campo, para que la persona vea su cédula limpia.
export function limpiarCedula(valor: string) {
  return valor.replace(/[\s\-.‐-―_/]/g, "").toUpperCase();
}

const cedulaPolicy = z
  .string()
  .transform(limpiarCedula)
  .pipe(
    z
      .string()
      .min(1, "Escribe tu cédula de agente de la CNSF.")
      .regex(
        /^(?:[A-Z]\d{6}|\d{5})$/,
        "Revisa tu cédula: es una letra y 6 números (ej. H377848), o 5 números si es provisional.",
      ),
  );

export const registerSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre"),
  apellido_paterno: z.string().trim().min(2, "Ingresa tu apellido paterno"),
  apellido_materno: z
    .string()
    .trim()
    .max(150, "Apellido materno demasiado largo")
    .optional()
    .or(z.literal("")),
  // Recorta espacios antes de validar (el autocompletado del celular a veces
  // deja uno al final) y pasa a minúsculas.
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ message: "Ingresa un correo válido" })),
  telefono: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Ingresa un teléfono de 10 dígitos"),
  cedula: cedulaPolicy,
});
// Registro en dos pasos (Skipper, migración 144): la contraseña, el domicilio
// y el RFC se capturan en la liga de activación del correo de bienvenida.

export type RegisterInput = z.infer<typeof registerSchema>;
