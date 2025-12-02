import express from 'express';
import * as reviewController from '../controllers/review/reviewController.js';
const router = express.Router({mergeParams:true});
router.route('/')
.get(reviewController.findAllReview)
.post(reviewController.createReview);

router.route('/:id')
.get(reviewController.findSingleReview)
.put(reviewController.updateFullReview)
.patch(reviewController.updatePartialReview)
.delete(reviewController.deleteReview);

export default router;