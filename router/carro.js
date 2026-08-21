import express from "express"


import ControllerCarro from "../controller/carro.js"

const router = express.Router()
//buscar todos
router.get("/buscar", ControllerCarro.Buscar)
//buscar um 
router.get("/detalhes/:id", ControllerCarro.Detalhe)
//Criar
router.post("/criar", ControllerCarro.Criar)
//alterar
router.put("/alterar/:id",ControllerCarro.Alterar)
//deletar
router.delete("/deletar/:id", ControllerCarro.Deletar)



export default router