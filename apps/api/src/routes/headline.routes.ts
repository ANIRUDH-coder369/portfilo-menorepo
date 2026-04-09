import { Router } from 'express'
import { headlineDelete, headlineGet, headlinePost, headlineUpdate } from '../controller/headline.controller'
const router = Router()

router
    .post('/post', headlinePost)
    .get('/get', headlineGet)
    .put('/update/:cid', headlineUpdate)
    .delete('/delete/:cid', headlineDelete)

module.exports = router