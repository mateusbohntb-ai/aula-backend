import RepositoryCarro from "../repository/carro.js"

class ServiceCarro {
    async Buscar() {
        return RepositoryCarro.Find()
    }

    async Detalhe(id ) {
         if (!id) {
             throw new Error("Favor informar o ID")
         }
       
         const carro = await RepositoryCarro.Detalhes(id)
       
         if (!carro) {
             throw new Error(`ID ${id} do carro não encontrado`)
         }
       return carro
    }
    //FUNÇÃO(PARAMETRO)
   async Criar(marca, ano) {

           if (!marca || !ano) {
               throw new Error("Favor informar todos os dados ")
       ''
           }
       
 const carro = await RepositoryCarro.Create(marca,ano)
        return { carro}
    }

   async Alterar(id,marca,ano) {
        if (!id||!marca||!ano) {
            throw new Error("Favor informar os dados");
        }
      

      const carroalterado = await RepositoryCarro.Update(id,marca,ano)
      
      return carroalterado
     }

    async Deletar(id) {
       
            if (!id) {
                throw new Error("Favor informar todos os dados ")
            }
       
            const Deletarc = await RepositoryCarro.Delete(id)
       
            return Deletarc
    }



}

export default new ServiceCarro