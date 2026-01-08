const express = require('express')



const userController = require('./controllers/userController');
const bookController = require('./controllers/bookController')
const jwtMiddleware = require('./Middlewares/jwtMiddleware');
const multerMiddleware = require('./Middlewares/multerMiddleware');
const jwtAdminmiddleware = require('./Middlewares/jwtAdminmiddleware');
const adminController = require('./controllers/adminController')
const jobController = require('./controllers/jobController')
const resumeMulterMiddleware = require('./Middlewares/resumeMulttermiddleware')
const applicationController = require('./controllers/applicationController')
const purchaseController = require('./controllers/purchaseController')


const router = new express.Router()


router.post('/registerUser', userController.registerUser);
router.post('/loginUser', userController.loginUser)
router.post('/googleLogin', userController.googleLogin)
router.post('/addBook', jwtMiddleware, multerMiddleware.array('uploadImage'), bookController.addbookController)
router.get('/getbooks', jwtMiddleware, bookController.getallBooks)
router.get('/:id/getsingleBook', jwtMiddleware, bookController.getsingleBook)
router.patch('/:id/updateProfile', jwtMiddleware, multerMiddleware.single("profilePic"), userController.updateProfile)
router.get('/getallUsers', jwtAdminmiddleware, adminController.getallUsers)
router.post('/addjobs', jwtAdminmiddleware, jobController.jobControllers)
router.get('/getjobs', jobController.getAlljobs)
router.delete('/:id/deleteJob', jwtAdminmiddleware, jobController.deleteJob)
router.post('/applyJob', resumeMulterMiddleware.single('resume'), applicationController.applyJobController)
router.get('/getallApplications', jwtAdminmiddleware, applicationController.getallApplicationsController)
router.post('/buyBook', jwtMiddleware, purchaseController.buyBook)
router.get('/getSoldBooksByUser', jwtMiddleware, purchaseController.getSoldBookByUser)
router.get('/getPurchasedBooks', jwtMiddleware, purchaseController.getPurchasedBooks)

module.exports = router;
