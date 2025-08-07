// app/admin/layout.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

const links = [
  { href: '/admin', label: 'Agendamentos' },
  { href: '/admin/users', label: 'Usuários' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-8 text-blue-700">Admin</h2>
        <nav className="flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-2 rounded hover:bg-blue-100 ${
                pathname === href ? 'bg-blue-200 font-semibold' : 'text-gray-700'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <form action="/api/auth/logout" method="POST" className="mt-auto pt-10">
          <Button
            type="submit"
            variant="ghost"
            className="w-full flex items-center gap-2 text-red-600 hover:text-red-700"
          >
            <LogOut className="w-4 h-4" /> Sair
          </Button>
        </form>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
