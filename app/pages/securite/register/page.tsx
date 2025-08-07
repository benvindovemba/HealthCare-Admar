'use client'

import { z } from 'zod'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Field } from '@/components/ui/fieldset'
import { Heading } from '@/components/ui/heading'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Text, Strong } from '@/components/ui/text'
import AuthLayout from '@/app/_components/AuthLayout'
import Image from 'next/image'
import Logo from '@/public/admar/logo.png'
import Link from 'next/link'

const schema = z
  .object({
    email: z.string().email('Email inválido'),
    name: z.string().min(2, 'Nome muito curto'),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
    confirmPassword: z.string(),
    country: z.string().nonempty('Selecione um país'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })

type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: FormData) => {
    toast.success('Conta criada com sucesso!')
    console.log('Dados enviados:', data)
    reset()
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid w-full max-w-sm grid-cols-1 gap-8"
      >
        <Link href='/'>
          <div className="flex items-center justify-center  space-x-2">
            <Image
              src={Logo}
              alt="Logotipo da Admar"
              className="h-7 w-auto"
              priority
            />
         
        <Heading>Criar conta</Heading>
         </div>
        </Link>
        <Field>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </Field>

        <Field>
          <Label htmlFor="name">Nome completo</Label>
          <Input id="name" {...register('name')} />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </Field>

        <Field>
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            {...register('password')}
          />
          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        </Field>

        <Field>
          <Label htmlFor="confirmPassword">Confirmar senha</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </Field>

        <Field>
          <Label>País</Label>
          <Controller
            control={control}
            name="country"
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecione o país" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="angola">Angola</SelectItem>
                  <SelectItem value="portugal">Portugal</SelectItem>
                  <SelectItem value="brasil">Brasil</SelectItem>
                  <SelectItem value="mocambique">Moçambique</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.country && <p className="text-sm text-red-500">{errors.country.message}</p>}
        </Field>

        <Button type="submit" className="w-full">
          Criar conta
        </Button>

        <Text>
          Já tem uma conta?{' '}
          <Link href="/securite/login">
            <Strong>Entrar</Strong>
          </Link>
        </Text>
      </form>
    </AuthLayout>
  )
}
