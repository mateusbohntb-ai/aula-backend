//npm i bcrypt jsonwebtoken

import jwt from "jsonwebtoken"

const segredo = "ipersecreto"

export default async function authMiddleware(req , res , next) {
    console.log("aquiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiidafdafafa")
    try {
        
        //verificar se o jwt é valido 
       const token = req.headers["authorization"]
      console.log(token)
       if(!token){
        throw new Error()
       }

       const decoded = jwt.verify(token,segredo)

next()

    } catch (error) {
        res.status(403).send({
            message:"Usuário ou senha inválido"
        })
    }
}

