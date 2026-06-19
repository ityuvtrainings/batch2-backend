const UserCotroller = require('../schema/user')
exports.CreateUser = async (req, res) => {
    try {
        const createUser = await UserCotroller.create(req.body)
        res.json({ 'state': 'done', 'response': createUser })
    } catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }

}
exports.FindAllUser = async (req, res) => {
    try {
        const userall = await UserCotroller.find()
        res.json({ 'status': 'done', 'body': userall })
    } catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }
}
exports.FindOneUser = async (req, res) => {
    try {
        const filter = req.body
        const userall = await UserCotroller.findOne(filter)
        res.json({ 'status': 'done', 'body': userall })
    } catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }
}
exports.DeleteOneUser = async (req, res) => {
    try {
        console.log(req.query)
        res.json({ 'status': 'done', 'body': req.query })
    }
    catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }
}
exports.UpdateUser = async (req, res) => {
 try {
        console.log(req.params.key)
        res.json({ 'status': 'done', 'body': req.params.key })
    }
    catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }
}
exports.DeleteOneUserPost = async (req, res) => {
    try {
        console.log(req.body)
        res.json({ 'status': 'done', 'body': req.body })
    }
    catch (error) {
        console.log(error)
        res.json({ 'state': 'error', 'error': error.message })
    }
}