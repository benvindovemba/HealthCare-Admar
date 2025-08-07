import AuthLayout from '@/app/_components/AuthLayout'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/fieldset'
import { Label } from '@/components/ui/label'
import { Heading } from '@/components/ui/heading'
import { Input } from '@/components/ui/input'
import { Strong, Text } from '@/components/ui/text'
import Logo from '@/public/admar/logo.png'
import Image from 'next/image'
import Link from 'next/link'

export default function ForgotPass() {
  return (
    <AuthLayout>
      <form action="" method="POST" className="grid w-full max-w-sm grid-cols-1 gap-8 mx-auto">
        <Link href='/'>
          <div className="flex items-center justify-center space-x-2">
            <Image
              src={Logo}
              alt="Logotipo da Admar"
              className="h-7 w-auto"
              priority
            />
          <Heading className="text-xl font-bold">ForgotPass</Heading>
        </div>
      </Link>

        <Text className="text-center">
          Insira o seu email e enviaremos um link para redefinir a sua palavra-passe.
        </Text>

        <Field>
          <Label>Email</Label>
          <Input type="email" name="email" required />
        </Field>

        <Button type="submit" className="w-full">
          Redefinir palavra-passe
        </Button>

        <Text className="text-center">
          Ainda não tem conta?{' '}
          <Link href="/pages/securite/register">
            <Strong>Criar conta</Strong>
          </Link>
        </Text>
      </form>
    </AuthLayout>
  )
}
