const { teachersTable } = require('../infra/models/inMemory')

class TeachersRepositoryInMemory {
    create (data) {
        teachersTable.push(data)
    }
    findAll () {
        return teachersTable
    }
    findByRm (rm) {
        const teacherFound = teachersTable.find(
            teacher => teacher.rm === rm
        )
        return teacherFound
    }
    findByArea (area) {
        const teachersFound = teachersTable.filter(
            teacher => teacher.area === area
        )
        return teachersFound
    }
    findBySubject (disciplinas) {
        const teachersFound = teachersTable.filter(
            teacher => teacher.disciplinas.includes(disciplinas)
        )
        return teachersFound
    }
    findByAcceptEvaluate () {
        const teachersFound = teachersTable.filter(
            teacher => teacher.aceitaAvaliar
        )
        return teachersFound
    }
    findByAcceptGuidance () {
        const teachersFound = teachersTable.filter(
            teacher => teacher.aceitaOrientar
        )
        return teachersFound
    }
}

module.exports = { TeachersRepositoryInMemory }