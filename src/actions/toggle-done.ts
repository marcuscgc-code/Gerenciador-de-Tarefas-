"use server"
import { prisma } from "@/utils/prisma"
export const updateTaskStatus = async (taskId: string)=>{

  try{
    const currentTask = await prisma.tasks.findUnique({
        where:{id: taskId}
    })

    // para atualizar o banco de dados conforme o front end

    if(!currentTask) return

    const updatedStatus = await prisma.tasks.update({
        where:{id:taskId},
        data:{done: !currentTask.done}
    })
    if(!updatedStatus) return
    console.log(updatedStatus)
    return updatedStatus
  }catch(error){
    throw error
  }
}