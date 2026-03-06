"use server";

import prisma from "@/lib/prismadb";
import { revalidatePath } from "next/cache";

export async function updateUserRole(id, role) {
  try {
    await prisma.user.update({
      where: { id },
      data: { role }
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error updating user role:", error);
    return { error: "Erro ao atualizar permissão do usuário" };
  }
}

export async function deleteUser(id) {
  try {
    await prisma.user.delete({
      where: { id }
    });
    
    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { error: "Erro ao excluir usuário" };
  }
}
