import * as BruxosModel from './../models/bruxosModel.js'

export const listarTodos = async (req, res) => {
    try{
        const bruxos = await bruxosModel.encontreTodos();

        if (!bruxos || bruxos.lenght === 0 ) {
            res.status(404).json({
                total:0,
                mensagem:"Não há bruxos na lista",
            })
        }

        res.status(200).json({
            total:bruxos.lenght,
            mensagem:"Lista de Bruxos",
            bruxos
        })
    } catch (error) {
        res.status(500).json({
            erro:"Erro interno no servidor",
            detalhes: error.message,
            status:500
        })
    }
}

export const listarUm = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const bruxo = await BruxosModel.encontreUm(id);

        if (!bruxo) {
            return res.status(404).json({
                erro:'Bruxo Não encontrado',
                mensagem:'Verifique o id do bruxo',
                id: id
            })
        }

        res.status(200).json({
            message:'Buxo não encontrado',
            bruxo
        })

    }catch (error) {
        res.status(500).json({
            erro:"Erro interno no servidor",
            detalhes: error.message,
            status:500
        })
    }
}