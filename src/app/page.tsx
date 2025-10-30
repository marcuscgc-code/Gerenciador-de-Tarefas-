"use client"
//cliente componente é todo componente que uma açao é feito pelo usuario, voce precisa avisar e colocar "use cliente" 
//em funcoes, quando se colocou parametros, nao precisa colocar arrow function
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Plus,FilePenLine, Trash, ListCheck, Sigma, LoaderCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { deleteTask } from "@/actions/delete-task";
import EditTask from "@/components/edit-task";
// preciso colocar export pra chamar import em outro arquivo
import { getTasks } from "@/actions/get-tasks-from-db";
import { useEffect, useState } from "react";
import { Tasks } from "@/generated/prisma";
import { NewTask } from "@/actions/add-task";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { updateTaskStatus } from "@/actions/toggle-done";
import Filter from "@/components/filter";
import { FilterType } from "@/components/filter";
import { deleteCompletedTasks } from "@/actions/clear-completed-tasks";
const Home = () => {
  //useState do react -- vai buscar array com 2 tarefas
  const [taskList, setTasksList] = useState<Tasks[]>([])
const [task, setTask] = useState<string>('')
// uma useState comecando com False
const [loading, setLoading] = useState<boolean>(false)

const[currentFilter, setCurrentFilter] = useState<FilterType>('all')
// tera que armazenas filtered  task como array por sao varias taks
//  pelo fato de FilteredTask ter recebido os valores de TaskList, troca o TaskList.map() para FilteredTasks
// só que, agora é chamada o useeffect que muda com o switch currenteFilter
const [filteredTask, setFilteredTasks]= useState<Tasks[]>([])
console.log(task)
//coloca aysnc porque getTasks é conexao com bd logo ele é assincrono, logo ele tem wait no arquivo, e quando chama, tem que usar async
const handleGetTasks = async ()=>{
  
  try{
    const tasks = await getTasks()
    //precisar fazer tipagem do tipo de dado
    //o arquivo pode ser undefine, tem que tratar
    if(!tasks) return
    //quando chegar aqui, quer dizer que os dados estão prontos e bons
      setTasksList(tasks)
      console.log(tasks)
    }catch(error){
    throw error
    }
    setLoading(false)
  }

  const handAddTask = async () =>{
   try{
    if(task.length == 0 || !task){
      toast.error('Insira uma atividade')
      setLoading(false)
      return
    }
    const myNewTask = await NewTask(task)
    if(!myNewTask) return
    await handleGetTasks()
    setTask('')
    toast.success("Tarefa adicionada com sucesso")
    console.log(myNewTask)
    console.log(task)

   }catch(error){
    throw error
   }
  }
//async quando for buscar informaçoes do banco de dados
const handleDeleteTask = async (id: string)=>{
try{
if (!id) return
const deletedTask = await deleteTask(id)
if(!deletedTask) return
toast.warning('Atividade deletada com sucesso')
await handleGetTasks()
console.log(deleteTask)
}catch(error){
  throw error
}

}

const handleToggleTask = async (taskId:string ) =>{
  // abre uma array e coloca operadore spreads ". . ."
  // clona as informacoes de um objeto
const previousTasks = [...taskList]
//criar uma atualizacao de estado responsavel
// primeiro pegar o id da atividade e mudar entre false e true
//STATE responsavel por fazer a atualizacao
try{
  setTasksList((prev) => {
    const updatedTaskList = prev.map(task=>{
      if(task.id === taskId){
        return{
          ...task,
          done : !task.done
        }
      }else{
          return task
        }
      
    })
    //isso é feito somente no front, terá que fazer no back, no banco de dados
    return updatedTaskList
    
  })
  
  const getFromBd  = await updateTaskStatus(taskId)
  // quer receber o valor alterado
  console.log(getFromBd)
  
}catch(error){
  // se der algum problema no bd, volta pro estado inicial
  setTasksList(previousTasks)
  throw error
}
}
//criar funcao async pois vai mexer com banco de dados
//criar funcao async pois vai mexer com banco de dados
const clearCompletedTasks = async () => {
  const deletedTasks = await deleteCompletedTasks()
  console.log(deletedTasks)
  handleGetTasks()
}

//funcao de callback arrow function
useEffect(() => {
  handleGetTasks();
}, []);

console.log(taskList)
// quando o currentFilter mudar, nós temos que chamar uma funcao pra fazer o filtro, e a melhor soliucao é usar useeffect
// sao dois paramentros, primeiro é um array function, o segundo é um array
useEffect(()=>{
  console.log(currentFilter)
  switch(currentFilter){
    case "all": setFilteredTasks(taskList)
    break
    case "pending":
      // buscar no function todas as propriedades negativas
      const pedingTasks = taskList.filter(task=> task.done === false)
      // passar pro setFilteredTasks os valores que pedintTasksrecebeu somente de tasks negativas
      setFilteredTasks(pedingTasks)
      break
    case "completed":
      //acessar variavel de Estado taskList onde tem todas as informacoes que sao buscados no BD
      //coloca task ou qualquer outro nome, vai filtras pelas atividades que foram concluidas com task.done
      const completedTasks = taskList.filter(task =>task.done)
      setFilteredTasks(completedTasks)
  }
  //quero que me mostre no console quando alterar o filter, pois o console so pega ao iniciar a pagina, que semrpe será all
}, [currentFilter, taskList])

  return (
    // main: área principal da tela (ocupa 100% da largura e altura da janela)
    // Tailwind classes:
    // w-full h-screen → ocupa toda a tela
    // bg-gray-100 → define fundo cinza-claro
    // flex justify-center items-center → centraliza o conteúdo no meio da tela (horizontal e vertical)
    // p-4 → adiciona espaçamento interno
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center p-4">
      
      {/* O Card é o “bloco principal”, tipo uma caixa delimitada e estilizada */}
      {/* max-w-lg impede que fique muito largo, ideal em layouts responsivos */}
      <Card className="w-full max-w-lg">

        {/* CardHeader é a parte superior do card — normalmente um título ou elementos de entrada */}
        {/* space-y-4 → adiciona espaçamento vertical entre elementos filhos */}
        <CardHeader className="space-y-4">
          
          {/* Agrupa o Input e o botão lado a lado */}
          {/* flex → coloca em linha
              gap-2 → insere espaçamento de 8px entre eles
          */}
          <div className="flex gap-2">
            {/* Campo de input onde o usuário digita a tarefa */}
            {/* flex-1 → ocupa todo o espaço restante no container */}
            <Input placeholder="Adicionar Tarefa"  onChange={(e)=>setTask(e.target.value)} value={task} className="flex-1" />

            {/* Botão para adicionar uma nova tarefa */}
            {/* variant="default" → estilo padrão do shadcn */}
            {/* cursor-pointer → transforma o cursor em "mãozinha" */}
            <Button variant="default" className="cursor-pointer" onClick={handAddTask}>
              {/* Ícone de “+” antes do texto, tamanho 16px */}
              {/* mr-2 → separa o ícone do texto com margem à direita */}
              {/* renderização condicional */}
              {loading ?<LoaderCircle className="animate-spin"/> : <Plus size={16} className="mr-2" />}
          
              Cadastrar
            </Button>
          </div>
            


          {/* Inserção do separador (linha horizontal) abaixo do input */}
          <Separator />

          {/* Seção dos filtros (Todas / Não Finalizadas / Concluídas) */}
          {/* flex + gap-2 → coloca lado a lado com espaçamento */}
          {/* flex-wrap → quebra linha caso fique muito estreito */}
          {/* mandando uma variavel de estado para um componente por via Props */}
         <Filter currentFilter ={currentFilter} setCurrentFilter={setCurrentFilter}/>
        </CardHeader>

        {/* Parte inferior do card, onde as tarefas são listadas */}
        <CardContent>
          
          {/* Agrupa as tarefas com um pequeno espaçamento entre elas */}
          <div className="space-y-2">

            {/* PRIMEIRA TAREFA */}
            {/* bg-white → fundo branco
                h-14 → altura fixa de 56px
                flex justify-between items-center → alinha os filhos na horizontal
                border e rounded-lg → bordas suaves e contorno leve
                shadow-sm hover:shadow-md → sombra pequena que aumenta no hover
            */}

              {taskList.length === 0 && <p className="text-xs boarder-t-1 py-2">Nenhuma atividade cadastrada</p> }
            {filteredTask.map(task =>(
              <div className="bg-white h-14 flex justify-between items-center border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow" key={task.id}>
              {/* Barrinha lateral colorida à esquerda da tarefa (indicando status) */}
              {/* {`${ ?}`}  cria condicoes de implementação com base no elemento*/}
              <div className={`${task.done ? 'w-1 h-full bg-green-500 rounded-l-lg': 'w-1 h-full bg-red-500 rounded-l-lg'}`}></div>

              {/* Texto da tarefa */}
              <p className="flex-1 px-4 text-sm font-medium cursor-pointer hover:text-gray-600" onClick={() => handleToggleTask(task.id)}>{task.task}</p>
              

              {/* Ações (editar / deletar) */}
              <div className="flex items-center gap-2 pr-4">
                {/* task nome da propriety */}
                <EditTask task={task} handleGetTasks={handleGetTasks} />

                {/* Ícone de lápis para editar */}

            
                
                {/* Ícone de lixeira para apagar */}
                <Trash size={16} onClick={()=> handleDeleteTask(task.id)} className="cursor-pointer text-gray-600 hover:text-red-600 transition-colors" />
              </div>
            </div>
            ))}

         
            

            
           
          </div>

         

          <div className="flex justify-between mt-4">
          <div className="flex gap-2 items-center">
               <ListCheck size={18}/>
              <p className="text-xs">Tarefas Concluidas ({taskList.filter(task => task.done).length}/{taskList.length})</p>
            </div>
          
            <AlertDialog>
    {/* as child vai entender que o componente Trigger vai herdar todas as caracteristicas do botao */}
  <AlertDialogTrigger asChild>
  <Button className="text-xs h-7 cursor-pointer" variant="outline"><Trash /> Limpar tarefas Concluidas</Button>
    
    </AlertDialogTrigger>
  <AlertDialogContent >
    <AlertDialogHeader>
      <AlertDialogTitle>Tem certeza que deseja excluir x items</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="cursor-pointer" onClick={clearCompletedTasks}>Sim</AlertDialogAction>
      <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
            
            </div>
            <div className="h-2 w-full bg-red-400 mt-4 rounded-md">
              {/* template string */}
              {/* taskList */}
              <div className="h-full  bg-blue-500" style={{width: `${(taskList.filter(task => task.done).length / taskList.length) * 100}%`,}}>

              </div>
              <div className="flex justify-end mt-2 gap-2 mb-2">
              <Sigma size={18}/>
              <p className="text-xs ">{taskList.length} tarefas no total</p>
              </div>
            </div>
            {/* Pop uP */}
            
            
          
                  </CardContent>
      </Card>
    </main>
  );
};

// Exporta o componente "Home" como o padrão do arquivo
// Assim ele pode ser importado facilmente em outro lugar: import Home from './Home';
export default Home;