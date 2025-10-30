// Criando componente React

import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FilePenLine, SquarePen } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Tasks } from "@/generated/prisma";
import { useState } from "react";
import { toast } from "sonner";
import { editTask } from "@/actions/edit-task";


// Arrow funciton
// fazer uma desestrurização

type TasksProps ={
  task: Tasks
  handleGetTasks: () => void
}
const EditTask = ({task, handleGetTasks } : TasksProps) =>{
  // mandar pra useState começar task.task pra comecar com a tarefa armazenada ja existente
  const [editedTask, setEditedTask] = useState(task.task)

  // criar uma funcao pra mudar a tarefa e acontecer alguma coisa
  // essa funcao vai rodar quando clicar no Button
  const handleEditTask = async () =>{
    try{
// precisar fazer verificao, pegar o novo valor e editar e mandar pro banco de dados
// o que tem no input ? editedTask
// Lembrando que handleGetList traz as tasks e ja existe taskList.map(task=>)
if(editedTask !== task.task){
  // se sao diferente , vai mandar pro banco de dados fazendo uma requisiçao
  toast.success('voce pode mandar informacoes ao BD')
}else{
  toast.error('as informaçoes não foram alteradas')
  return
}
  await editTask ({
  idTask: task.id,
  newTask: editedTask
})
await handleGetTasks(); 
    }catch(error){
      throw error
    }
    
// apos a verificao, criar uma funcao no back end pra basicamnete pegar a informação e atualizar no BD
  }
return(
    <Dialog>
              <DialogTrigger asChild>
              <FilePenLine size={16} className="cursor-pointer text-gray-600 hover:text-blue-600 transition-colors" />
              </DialogTrigger>
              <DialogContent>
                {/* <p>{task.task}</p> */}
                <DialogHeader>
                  <DialogTitle>
                  Editar Tarefas
                  </DialogTitle>
                </DialogHeader>   

                <div className="flex gap-2">
                  {/* precisar criar uma variavel de estado para o input */}
                  {/* EditTask variavel de estado */}
                  <Input 
                  placeholder="Editar Tarefa" 
                  value={editedTask}
                  // atualizar variavel de estado 
                  // (e) um parametro
                  // e.target pra pegar o valor do input  e value pra pegar o valor dele
                  onChange={(e)=> setEditedTask(e.target.value)}
                  />
                  <DialogClose asChild>
                  <Button className="cursor-pointer"
                    onClick={handleEditTask}
                  >
                    Editar
                  </Button>
                  </DialogClose>
                </div>
              </DialogContent>
          </Dialog>
)
}
export default EditTask