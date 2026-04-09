import { Router } from 'express'
import { adminLogin, adminLogout } from '../controller/admin.ciontroller'
const router = Router()

router
    .post('/adminLogin', adminLogin)
    .post('/adminLogout', adminLogout)

module.exports = router