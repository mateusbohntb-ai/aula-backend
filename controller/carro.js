import ServiceCarro from "../service/carro.js"

class ControllerCarro {
    // Recebimento e a saida
    async Buscar(_, res) {
        try {
            const carros = await ServiceCarro.Buscar()
            res.status(200).send({ mensagem: carros })

        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }

    Detalhe(req, res) {
        try {

            const id = req.params.id
            const carro = ServiceCarro.Detalhe(id)

            res.status(200).send({ mensagem: carro })

        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }

    }

    Criar(req, res) {
        try {

            const { id, marca, ano } = req.body

            ServiceCarro.Criar(id, marca, ano)

            res.status(201).send({
                mensagem: "Cadastrado com sucesso"
            })
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }
    }

    Alterar(req, res) {
        try {

        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }

    }



    Deletar(req, res) {
        try {

            const id = req.params.id

            ServiceCarro.Deletar(id)

            res.status(204).send({
                mensagem: "Deletado"
            })
        } catch (error) {
            res.status(500).send({
                mensagem: error.menssage
            })
        }

    }


}

export default new ControllerCarro()