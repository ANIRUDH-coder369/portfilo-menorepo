import { Router } from 'express'
import { SkillDelete, skillGet, skillPost, skillUpdate } from '../controller/Skill.controller'
const router = Router()

router
    .post('/post', skillPost)
    .get('/get', skillGet)
    .put('/update/:cid', skillUpdate)
    .delete('/delete/:cid', SkillDelete)

module.exports = router