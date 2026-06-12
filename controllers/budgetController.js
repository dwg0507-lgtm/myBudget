const Budget = require("../models/budgetModel");

const getBudgets = async (req, res) => {
  const budgets = await Budget.find();
  res.render("index", { budgets });
};

const addBudgetForm = async (req, res) => {
  res.render("add");
};

const addBudget = async (req, res) => {
  const { title, amount, date, category } = req.body;
  await Budget.create({ title, amount, date, category });
  res.redirect("/");
};

const editBudgetForm = async (req, res) => {
  const budget = await Budget.findById(req.params.id);
  res.render("edit", { budget });
};

const editBudget = async (req, res) => {
  const { title, amount, date, category } = req.body;
  await Budget.findByIdAndUpdate(req.params.id, { title, amount, date, category });
  res.redirect("/");
};

const deleteBudget = async (req, res) => {
  await Budget.findByIdAndDelete(req.params.id);
  res.redirect("/");
};

module.exports = {
  getBudgets,
  addBudgetForm,
  addBudget,
  editBudgetForm,
  editBudget,
  deleteBudget,
};