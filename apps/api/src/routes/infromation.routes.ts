import { Router } from 'express'
import { infromationDelete, infromationGet, infromationPost, infromationUpdate } from '../controller/infromation.controller'
const router = Router()

router
    .post('/post', infromationPost)
    .get('/get', infromationGet)
    .put('/update/:cid', infromationUpdate)
    .delete('/delete/:cid', infromationDelete)

module.exports = router