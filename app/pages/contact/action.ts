'use server'

export type ContactResponse =
  | { success: true; message: string }
  | { success: false; error: string }

export async function sendContactMessage(
  _prevState: unknown, // Ou `FormData | null` se preferir
  formData: FormData
): Promise<ContactResponse> {
  const name = formData.get('name')?.toString()
  const email = formData.get('email')?.toString()
  const message = formData.get('message')?.toString()

  // Validação básica
  if (!name || !email || !message) {
    return { success: false, error: 'Preencha todos os campos.' }
  }

  // Simulação de envio bem-sucedido
  return {
    success: true,
    message: 'Mensagem enviada com sucesso!',
  }
}
