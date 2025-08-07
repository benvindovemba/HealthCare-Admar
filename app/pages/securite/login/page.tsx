import Logo from "@/public/admar/logo.png";
import Image from "next/image";
import { Button } from '@/components/ui/button'
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import AuthLayout from "@/app/_components/AuthLayout";
import { handleLogin } from "./action";

  export default function Login () {
    return (
      <AuthLayout>
        <form action={handleLogin} className="flex flex-col items-center justify-center space-y-6 w-full max-w-sm mx-auto">
          
          {/******** Logo ********/}
          <Link href="/">
          <div className="flex items-center justify-center space-x-2">
            <Image
              src={Logo}
              alt="Admar Logo"
              className="h-8 w-auto"
              priority
            />
          

          {/******** Título ********/}
          <h1 className="text-2xl font-bold text-center text-gray-800">Entrar na sua conta</h1>
          </div>
          </Link>
          {/******** Campo Email ********/}
          <div className="w-full">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 text-left">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/*********** Campo Senha ***********/}
          <div className="w-full">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 text-left">
              Senha
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/*********** Remember e Esqueci a Senha ***********/}
          <div className="flex items-center justify-between w-full text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <span>Lembrar-me</span>
            </label>
            <Link href="/pages/securite/forgotPassword">Esqueceu a senha?</Link>
          </div>

          {/*********** Botão Entrar ***********/}
          <Button type="submit" className="w-full">
            Entrar
          </Button>

          {/*********** Link para registro ***********/}
          <span className="text-sm">
            Ainda não tem conta?{' '}
            <Link href="/pages/securite/register">
              <strong>Crie uma agora</strong>
            </Link>
          </span>
        </form>
      </AuthLayout>
    );
  };

