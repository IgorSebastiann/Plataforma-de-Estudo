import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import { notFound } from "next/navigation";
import TrainingPlayerClient from "./TrainingPlayerClient";

export default async function TrainingDetailsPage(props) {
  // Access params asynchronously
  const { id } = await props.params;

  const session = await getServerSession(authOptions);
  
  const training = await prisma.training.findUnique({
    where: { id },
    include: { category: true }
  });

  if (!training) {
    return notFound();
  }

  // Check if user has completed it
  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_trainingId: {
        userId: session?.user?.id,
        trainingId: training.id
      }
    }
  });

  const sidebarItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
    { label: 'Treinamentos', href: '/trainings', icon: '📚', active: true },
    { label: 'Minhas Conquistas', href: '/profile', icon: '🏆' },
    ...(session?.user?.role === 'ADMIN' ? [{ label: 'Painel Admin', href: '/admin', icon: '⚙️' }] : [])
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <TrainingPlayerClient 
        training={training} 
        isCompleted={!!progress?.completed} 
      />
    </RootLayoutContainer>
  );
}
