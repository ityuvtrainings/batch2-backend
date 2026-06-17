const UserCotroller = require('../schema/user')
exports.CreateUser = async (req, res) => {
    console.log(req.body)
    try {
       const createUser= await  UserCotroller.create(req.body)
        res.json({ 'state': 'done', 'response': createUser})
    } catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error':error.message})
    }

}
exports.FindAllUser = async (req, res) => {

}
exports.FindOneUser = async (req, res) => {

}
exports.DeleteOneUser = async (req, res) => {

}
exports.UpdateUser = async (req, res) => {

}