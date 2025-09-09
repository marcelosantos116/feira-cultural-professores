const { Router } = require('express')
const teachersListController = require('./controllers/teachersListController')
const teachersListByAreaController = require('./controllers/teachersListByAreaController')
const teachersListBySubjectController = require('./controllers/teachersListBySubjectController')
const teachersListByAcceptEvaluateController = require('./controllers/teachersListByAcceptEvaluateController')
const teachersListByAcceptGuidanceController = require('./controllers/teachersListByAcceptGuidanceController')
const subjectsListController = require('./controllers/subjectsListController')
const teachersCreateController = require('./controllers/teachersCreateController')
const router = Router()

router.get('/teachers', teachersListController.listAll)
router.get('/teachers/area/:area', teachersListByAreaController.findByArea)
router.get('/teachers/subject/:disciplina', teachersListBySubjectController.findBySubject)
router.get('/teachers/accept-evaluate',
    teachersListByAcceptEvaluateController.findByAcceptEvaluate)
router.get('/teachers/accept-guidance',
    teachersListByAcceptGuidanceController.findByAcceptGuidance)
router.post('/teachers', teachersCreateController.create)

router.get('/subjects', subjectsListController.listAll)
  
module.exports = { router }