"use server"
import { prisma } from "@/utils/prisma"
//precisar receber o valor do ADICIONAR TAREFA pra ser mandado pro banco de dados
export const NewTask = async (tarefa: string) =>{
    try{
        if(!tarefa) return
        const newTask = await prisma.tasks.create({
            data: {
                task: tarefa,
                done: false
            }
        })
        if(!newTask) return
        return newTask
    }catch(error){
        throw error
    }
}