"use server"
import { prisma } from "@/utils/prisma"

export const deleteTask = async (idTask: string) => {
try{
if(!idTask) return
// toda vez que voce cria uma constante e manda o prisma(bd) fazer alguma coisa, ele retorna essa atividade 
const deletedTask = await prisma.tasks.delete({
    where:{
        id:idTask
    }
})
if(!deletedTask) return
return deletedTask
}catch(error){
    throw error
}

}