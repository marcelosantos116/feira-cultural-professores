const { repositoryFactory } = require('../repositories/factory')

async function findByAcceptEvaluate (req, res) {
    const repository = repositoryFactory()
    const teachers = await repository.findByAcceptEvaluate()
    return res.json(teachers)
}

module.exports = { findByAcceptEvaluate }