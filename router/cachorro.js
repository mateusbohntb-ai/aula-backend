import express from "express"
import {somar,dividir} from "../service/cachorro.js"


const router = express.Router()

// Somar
router.post("/somar" , (req,res) => {

 try{

  const {numero1 , numero2} = req.body

 const resultado = somar(Number(numero1),Number(numero2))


 res.status(200).send({ 
  message : resultado
})

}catch (error) {

res.status(500).send({message: error.message})
  
}
})

router.post("/dividir",(req,res)=>{
  try {
    const {numero1,numero2} = req.body
    const resultado = dividir(numero1,numero2)

    res.status(200).send({
      message: resultado
    })
  } catch (error) {
    res.status(500).send({message :error.message})
  }
})

export default router 