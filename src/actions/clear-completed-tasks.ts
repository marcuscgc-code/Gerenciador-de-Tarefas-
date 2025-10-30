"use server"

import { prisma } from "@/utils/prisma"

export const deleteCompletedTasks = async () =>{
try{
//vai pegar todas as tarefas com done sendo true
// bota awai pois vai se comunicar com o BD
await prisma.tasks.deleteMany({
    // abre condicao
    where:{done:true}
})
const allTasks = await prisma.tasks.findMany()
if(!allTasks) return
return allTasks

}catch(error){
    throw error
}
}