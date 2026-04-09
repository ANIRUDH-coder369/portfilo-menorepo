import { Router } from 'express'
import { projectDelete, projectGet, projectPost, projectUpdate } from '../controller/project.controller'
const router = Router()

router
    .post('/post', projectPost)
    .get('/get', projectGet)
    .put('/update/:cid', projectUpdate)
    .delete('/delete/:cid', projectDelete)

module.exports = router