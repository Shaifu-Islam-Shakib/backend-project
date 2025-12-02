import express from 'express';
import * as middlewear from '../middlewears/middlewear.js';
import reviewRouter from '../routes/reviewRoutes.js';
import {upload} from '../lib/multer.js'
const router = express.Router();
import * as movieController from '../controllers/movie/movieController.js';
router.use('/:movieId/reviews', reviewRouter);

const field = [
  {name:'avatar',maxCount:1},
  {name:'doc',maxCount:2},
  ]
router.route('/')
  .get( movieController.findAllMovie)
  .post(middlewear.authenticate, movieController.createMovie);
router.route('/uploads')
.post(upload.fields(field),movieController.uploadsAvater);

router.route('/:id')
  .get(movieController.findSingleMovie)
  .put(middlewear.authenticate, middlewear.authorize(['user', 'admin']), middlewear.hasOwnership('Movie'), movieController.updateFullMovie)
  .patch(middlewear.authenticate, middlewear.authorize(['user', 'admin']), middlewear.hasOwnership('Movie'), movieController.updatePartialMovie)
  .delete(middlewear.authenticate, middlewear.authorize(['user', 'admin']), middlewear.hasOwnership('Movie'), movieController.deleteMovie);

export default router;

