import { Router } from 'express'
import { inputDelete, inputGet, inputPost, inputUpdate } from '../controller/input.controller'
const router = Router()

router
    .post('/post', inputPost)
    .get('/get', inputGet)
    .put('/update/:cid', inputUpdate)
    .delete('/delete/:cid', inputDelete)

module.exports = router