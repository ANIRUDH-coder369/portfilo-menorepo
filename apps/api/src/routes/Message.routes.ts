import { Router } from 'express'
import { messageDelete, messageGet, messagePost, messageUpdate } from '../controller/Message.controller'
const router = Router()

router
    .post('/post', messagePost)
    .get('/get', messageGet)
    .put('/update/:cid', messageUpdate)
    .delete('/delete/:cid', messageDelete)

module.exports = router