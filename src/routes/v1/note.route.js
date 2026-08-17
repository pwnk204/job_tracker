import express from "express";
import { NoteController } from "../../controllers/index.js";
import { AuthMiddleware } from "../../middlewares/index.js";
import { ValidateMiddleware } from "../../middlewares/index.js";
import { NoteValidator } from "../../validators/index.js";
import notes from "../../models/notes.js";

// mergeParams: true is required so this router can access :applicationId from the parent router
const router = express.Router({ mergeParams: true });

router.use(AuthMiddleware.verifyUser);

router.route("/").post(ValidateMiddleware(NoteValidator.createNoteSchema), NoteController.addNote).get(NoteController.getNotes);

router.route("/:noteId").delete(NoteController.deleteNote);

export default router;
