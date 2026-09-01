import carros from "../model/carro.js"
//INSERT INTO carros(id, marca, ano) VALUES ("Fiat" , 1989)
class RepositoryCarro{
async Find(){
    const carro = await carros.findAll()

return carro

}

async Create(){
    
}

async Update(){
    
}

async Delete(){
    
}


}

export default new RepositoryCarro()