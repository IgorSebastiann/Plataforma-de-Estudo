import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import CourseManagementClient from "./CourseManagementClient";

export default async function CoursesAdminPage() {
  const session = await getServerSession(authOptions);

  const trainings = await prisma.training.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true }
  });

  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' }
  });

  const sidebarItems = [
    { label: 'Voltar ao App', href: '/dashboard', icon: '⬅️' },
    { label: 'Dashboard Admin', href: '/admin', icon: '📊' },
    { label: 'Gerenciar Cursos', href: '/admin/courses', icon: '📚', active: true },
    { label: 'Gerenciar Usuários', href: '/admin/users', icon: '👥' }
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <CourseManagementClient initialTrainings={trainings} categories={categories} />
    </RootLayoutContainer>
  );
}
