const { repositoryFactory } = require('../repositories/factory')

async function findByAcceptGuidance (req, res) {
    const repository = repositoryFactory()
    const teachers = await repository.findByAcceptGuidance()
    return res.json(teachers)
}

module.exports = { findByAcceptGuidance }