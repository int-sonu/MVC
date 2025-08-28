import {Router} from 'express'
import {hello} from "../controller/usercontroller.js"
const route=Router()
route.get('/',hello)
export default route