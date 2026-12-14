'use client'
import { useState } from "react"
import Button from "../Componnets/Button"
import Navegacao from "../Componnets/Nav"

export default function MinhasTarefas () {
            
    const[tarefa,settarefa] = useState("")

        const [tarefas,setTarefas]= useState([])


    function adicionarTarefa(){

        setTarefas([...tarefas,tarefa])

        setTarefa("")
    }

return (
    <>
        <div className="h-150 w-150 bg-gray-100 rounded-md ml-100 flex flex-col gap-10">
            <div className="flex gap-2 justify-start">
                <p className="text-3xl font-bold">📝</p>
                <h1 className="font-bold text-3xl">Minhas tarefas</h1>

            </div>

            <div className="flex gap-5 justify-center">
                <input value={tarefa} onChange={(e)=>settarefa(e.target.value)} placeholder="Digitie a tarefa" className="bg-white border border-black p-3 w-80 h-10 rounded-md" />
                <button className="bg-blue-500 rounded-md w-50 cursor-pointer text-white" onClick={adicionarTarefa}>Adicionar</button>
            </div>

            <div className="flex justify-center gap-20 m-4">
                <button className="cursor-pointer bg-blue-500 rounded-md w-50 text-white">Todas</button>
                <button className="cursor-pointer bg-blue-500 rounded-md w-50 text-white">Pendentes</button>
                <button className="cursor-pointer bg-blue-500 rounded-md w-50 text-white">concluidas</button>
            
            </div>


            <h1>Tarefas para fazer: {tarefa}</h1>

            <ul>{
                tarefas.map((tarefa, index)=>(
                    <li key={index}>{tarefa}</li>
                ))

                }
                </ul>

            <button>Limpar concluidas</button>        const


        </div>
    
    
    
    </>




)


}