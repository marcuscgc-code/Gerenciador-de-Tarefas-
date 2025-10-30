"use server"
import { prisma } from "@/utils/prisma"
// async manda informacoe spro bd e vai esperar uma resposta
// { } significa objeto dentro 
// tem que tipar esse objeeto
type EditTaskProps ={
    // indica que tem 2 valores dentro da estruturação
    idTask: string
    newTask: string
}
export const  editTask = async ({idTask,newTask}: EditTaskProps) =>{
// buscar informacoes que estamos passando
// verificar o ID valido
try{
    if(!idTask || !newTask) return
//fazer a busca la no banco de dados ,  use await. tasks é o nome da tabela
    const editedTask = await prisma.tasks.update({
        // buscando no bando de dados uma tarefa com id = a idTask e está tualizando, só que somente a coluna
        where:{id:idTask},
        // vai dizer pro prisma, se encontrar atividade com id igual, vai atualizar
        data:{task:newTask}
    })
    if(!editedTask) return
    
}catch(error){
    throw error
}
} 