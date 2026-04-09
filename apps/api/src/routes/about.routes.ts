import { Router } from 'express'
import { aboutCreate, aboutDeleete, aboutRead, aboutUpdate } from '../controller/about.controller'
const router = Router()

router
    .post('/post', aboutCreate)
    .get('/get', aboutRead)
    .put('/update/:lid', aboutUpdate)
    .delete('/delete/:lid', aboutDeleete)

module.exports = router