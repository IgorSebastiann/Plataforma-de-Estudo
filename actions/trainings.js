"use server";

import prisma from "@/lib/prismadb";
import { revalidatePath } from "next/cache";

export async function createTraining(formData) {
  try {
    const title = formData.get("title");
    const shortDesc = formData.get("shortDesc");
    const longDesc = formData.get("longDesc");
    const level = formData.get("level");
    const estimatedTime = parseInt(formData.get("estimatedTime"));
    const status = formData.get("status");
    const categoryId = formData.get("categoryId");

    const videoUrl = formData.get("videoUrl");

    await prisma.training.create({
      data: {
        title,
        shortDesc,
        longDesc,
        level,
        estimatedTime,
        status,
        categoryId,
        videoUrl: videoUrl || null,
        order: 99,
      }
    });

    revalidatePath("/admin/courses");
    revalidatePath("/trainings");
    return { success: true };
  } catch (error) {
    console.error("Error creating training:", error);
    return { error: "Erro ao criar treinamento" };
  }
}

export async function updateTraining(id, formData) {
  try {
    const title = formData.get("title");
    const shortDesc = formData.get("shortDesc");
    const longDesc = formData.get("longDesc");
    const level = formData.get("level");
    const estimatedTime = parseInt(formData.get("estimatedTime"));
    const status = formData.get("status");
    const categoryId = formData.get("categoryId");

    const videoUrl = formData.get("videoUrl");

    // Prepare update data
    const updateData = {
      title,
      shortDesc,
      longDesc,
      level,
      estimatedTime,
      status,
      categoryId,
    };

    if (videoUrl !== null && videoUrl !== undefined && videoUrl !== "") {
       updateData.videoUrl = videoUrl;
    }

    await prisma.training.update({
      where: { id },
      data: updateData
    });

    revalidatePath("/admin/courses");
    revalidatePath("/trainings");
    revalidatePath(`/trainings/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Error updating training:", error);
    return { error: "Erro ao atualizar treinamento" };
  }
}

export async function deleteTraining(id) {
  try {
    await prisma.training.delete({
      where: { id }
    });
    
    revalidatePath("/admin/courses");
    revalidatePath("/trainings");
    return { success: true };
  } catch (error) {
    console.error("Error deleting training:", error);
    return { error: "Erro ao excluir treinamento" };
  }
}
