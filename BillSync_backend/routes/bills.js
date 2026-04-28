const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');
const { getBills, addBill, markPaid, deleteBill } = require('../controllers/billController');

router.get('/',         verifyToken, getBills);
router.post('/',        verifyToken, addBill);
router.put('/:id/pay',  verifyToken, markPaid);
router.delete('/:id',   verifyToken, deleteBill);

module.exports = router;