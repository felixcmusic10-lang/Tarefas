//app/interacoes.js
"use server";

import { Prisma } from "@/lib/prisma";

//LEITURA: busca todas as tarefas
export async function listarTarefas() {
    return Prisma.tarefa.findMany();
    
}

//REGISTRO: grava uma tarefa nova
export async function salvarTarefa(titulo) {
    await Prisma.tarefa.create({data: {titulo}});
    
}
