import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import UserManagementClient from "./UserManagementClient";

export const metadata = {
  title: "Gerenciar Usuários | Admin",
};

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return (
      <RootLayoutContainer>
        <div style={{ padding: "4rem", textAlign: "center" }}>
          <h1>Acesso Negado</h1>
          <p>Você precisa de permissões de administrador para ver esta página.</p>
        </div>
      </RootLayoutContainer>
    );
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const sidebarItems = [
    { label: 'Voltar ao App', href: '/dashboard', icon: '⬅️' },
    { label: 'Dashboard Admin', href: '/admin', icon: '📊' },
    { label: 'Gerenciar Cursos', href: '/admin/courses', icon: '📚' },
    { label: 'Gerenciar Usuários', href: '/admin/users', icon: '👥', active: true }
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <UserManagementClient initialUsers={users} />
    </RootLayoutContainer>
  );
}
