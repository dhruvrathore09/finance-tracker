const express = require("express");
const {
  getRecords,
  getSummary,
  createRecord,
  updateRecord,
  toggleSettled,
  deleteRecord,
} = require("../controllers/recordController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.get("/summary", getSummary);
router.route("/").get(getRecords).post(createRecord);
router.route("/:id").put(updateRecord).delete(deleteRecord);
router.patch("/:id/settle", toggleSettled);

module.exports = router;