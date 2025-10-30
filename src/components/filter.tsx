import { ArrowDownRight, Check, List } from "lucide-react";
import { Badge } from "./ui/badge";

export type FilterType = "all" | "pending" | "completed"

//precisar fazer tipagem
type FilterProps = {
    // quer dizer que CurrentFilter so recebe esses valores
    currentFilter: FilterType
    setCurrentFilter: React.Dispatch<React.SetStateAction<FilterType>>
}
//: FilterProps  faz a tipagem de seu componente
const Filter = ({currentFilter,setCurrentFilter} : FilterProps) =>{
return(
    <div className="flex gap-2 flex-wrap">
            
    {/* Badge “Todas” */}
    {/* hover:bg-blue-100 → muda leve fundo ao passar o mouse */}
    <Badge className="cursor-pointer hover:bg-blue-900" variant={`${currentFilter === 'all'? "default": "outline"}`}
    onClick={() =>setCurrentFilter("all")}
    >
      <List size={14} className="mr-1" />
      Todas
    </Badge>

    {/* Badge “Não Finalizadas” */}
    <Badge className="cursor-pointer hover:bg-blue-900" variant={`${currentFilter === 'pending' ? "default":"outline"}`}
    onClick={() =>setCurrentFilter("pending")}
    >
      <ArrowDownRight size={14} className="mr-1" />
      Não Finalizadas
    </Badge>

    {/* Badge “Concluídas” */}
    <Badge className="cursor-pointer hover:bg-blue-900" variant={`${currentFilter==="completed" ? "default":"outline"}`}
    onClick={() =>setCurrentFilter("completed")}
    >
      <Check size={14} className="mr-1" />
      Concluídas
    </Badge>
  </div>
)

}
export default Filter;