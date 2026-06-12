const express = require("express");
const router = express.Router();
const {
  getBudgets,
  addBudgetForm,
  addBudget,
  editBudgetForm,
  editBudget,
  deleteBudget,
} = require("../controllers/budgetController");

router.route("/").get(getBudgets);
router.route("/add").get(addBudgetForm).post(addBudget);
router.route("/edit/:id").get(editBudgetForm).put(editBudget);
router.route("/delete/:id").delete(deleteBudget);

module.exports = router;