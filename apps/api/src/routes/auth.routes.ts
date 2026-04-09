import { Router } from 'express'
import { phoneDelete, phoneGet, phonePost, phoneUpdate } from '../controller/auth.controller'
const router = Router()

router
    .post('/post', phonePost)
    .get('/get', phoneGet)
    .put('/update/:cid', phoneUpdate)
    .delete('/delete/:cid', phoneDelete)

module.exports = router