const Budget = require("../models/budgetModel");

const getBudgets = async (req, res) => {
  const today = new Date();
  const year = parseInt(req.query.year) || today.getFullYear();
  const month = parseInt(req.query.month) || today.getMonth() + 1;

  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-31`;

  const budgets = await Budget.find({
    date: { $gte: startDate, $lte: endDate },
  }).sort({ date: -1 });

  const income = budgets
    .filter((b) => b.type === "수입")
    .reduce((sum, b) => sum + b.amount, 0);
  const expense = budgets
    .filter((b) => b.type === "지출")
    .reduce((sum, b) => sum + b.amount, 0);
  const balance = income - expense;

  const categoryData = {};
  budgets
    .filter((b) => b.type === "지출")
    .forEach((b) => {
      categoryData[b.category] = (categoryData[b.category] || 0) + b.amount;
    });

  res.render("index", {
    budgets,
    income,
    expense,
    balance,
    year,
    month,
    categoryData: JSON.stringify(categoryData),
  });
};

const addBudgetForm = async (req, res) => {
  res.render("add");
};

const addBudget = async (req, res) => {
  const { title, amount, date, category, type } = req.body;
  await Budget.create({ title, amount, date, category, type });
  res.redirect("/");
};

const editBudgetForm = async (req, res) => {
  const budget = await Budget.findById(req.params.id);
  res.render("edit", { budget });
};

const editBudget = async (req, res) => {
  const { title, amount, date, category, type } = req.body;
  await Budget.findByIdAndUpdate(req.params.id, { title, amount, date, category, type });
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