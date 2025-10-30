"use server"
//indicar qu é uma função que vai se vincular com o servidor
import { prisma } from "@/utils/prisma";
import { error } from "console";

export const getTasks = async () =>{
    try{
        const tasks = await prisma.tasks.findMany()
        //verificação
        if(!tasks) return
    
        console.log(tasks)
        return tasks
    } catch(error){
        throw error
    }
}