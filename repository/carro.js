import carros from "../model/carro.js"
//INSERT INTO carros(id, marca, ano) VALUES ("Fiat" , 1989)
class RepositoryCarro{
async Find(){
    const carro = await carros.findAll()

return carro

}

async Detalhes(id){
    const dd =await carros.findByPk(id)

 return dd
}

async Create(marca,ano){
    const criarcarros = await carros.create({marca,ano})

    return criarcarros
}

async Update(id,marca,ano){
    
        const update = await carros.findByPk(id)

        if(!update){
            throw new Error("Carro não encontrado");
        }
        update.marca = marca
        update.ano = ano
    
        await update.save()

return update
}

async Delete(id){
    
const deletcarro = await carros.findByPk(id)

if(!deletcarro){
    throw new Error("Carro não encontrado");    
}
 await deletcarro.destroy()

 return deletcarro

}


}

export default new RepositoryCarro()