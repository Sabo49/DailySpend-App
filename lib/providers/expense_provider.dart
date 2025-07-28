import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/expense.dart';

class ExpenseProvider with ChangeNotifier {
  List<Expense> _expenses = [];
  bool _isLoading = false;

  List<Expense> get expenses => [..._expenses];
  bool get isLoading => _isLoading;

  // Get expenses for a specific date
  List<Expense> getExpensesForDate(DateTime date) {
    return _expenses.where((expense) {
      return expense.date.year == date.year &&
          expense.date.month == date.month &&
          expense.date.day == date.day;
    }).toList();
  }

  // Get expenses for a specific month
  List<Expense> getExpensesForMonth(DateTime date) {
    return _expenses.where((expense) {
      return expense.date.year == date.year && expense.date.month == date.month;
    }).toList();
  }

  // Get total amount for a specific month
  double getTotalForMonth(DateTime date) {
    final monthExpenses = getExpensesForMonth(date);
    return monthExpenses.fold(0.0, (sum, expense) => sum + expense.amount);
  }

  // Get expenses grouped by date
  Map<DateTime, List<Expense>> get expensesByDate {
    final Map<DateTime, List<Expense>> grouped = {};

    for (final expense in _expenses) {
      final dateKey = DateTime(
        expense.date.year,
        expense.date.month,
        expense.date.day,
      );
      if (grouped[dateKey] == null) {
        grouped[dateKey] = [];
      }
      grouped[dateKey]!.add(expense);
    }

    // Sort by date (newest first)
    final sortedKeys = grouped.keys.toList()..sort((a, b) => b.compareTo(a));
    final Map<DateTime, List<Expense>> sortedGrouped = {};
    for (final key in sortedKeys) {
      sortedGrouped[key] = grouped[key]!;
    }

    return sortedGrouped;
  }

  // Get category totals for a month
  Map<ExpenseCategory, double> getCategoryTotalsForMonth(DateTime date) {
    final monthExpenses = getExpensesForMonth(date);
    final Map<ExpenseCategory, double> categoryTotals = {};

    for (final category in ExpenseCategory.values) {
      categoryTotals[category] = 0.0;
    }

    for (final expense in monthExpenses) {
      categoryTotals[expense.category] =
          (categoryTotals[expense.category] ?? 0.0) + expense.amount;
    }

    return categoryTotals;
  }

  // Add new expense
  Future<void> addExpense(Expense expense) async {
    _expenses.add(expense);
    notifyListeners();
    await _saveExpenses();
  }

  // Update expense
  Future<void> updateExpense(String id, Expense updatedExpense) async {
    final index = _expenses.indexWhere((expense) => expense.id == id);
    if (index != -1) {
      _expenses[index] = updatedExpense;
      notifyListeners();
      await _saveExpenses();
    }
  }

  // Delete expense
  Future<void> deleteExpense(String id) async {
    _expenses.removeWhere((expense) => expense.id == id);
    notifyListeners();
    await _saveExpenses();
  }

  // Load expenses from storage
  Future<void> loadExpenses() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final expensesJson = prefs.getString('expenses');

      if (expensesJson != null) {
        final List<dynamic> expensesList = json.decode(expensesJson);
        _expenses = expensesList.map((json) => Expense.fromJson(json)).toList();
      }
    } catch (e) {
      debugPrint('Error loading expenses: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  // Save expenses to storage
  Future<void> _saveExpenses() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final expensesJson = json.encode(
        _expenses.map((e) => e.toJson()).toList(),
      );
      await prefs.setString('expenses', expensesJson);
    } catch (e) {
      debugPrint('Error saving expenses: $e');
    }
  }

  // Clear all expenses
  Future<void> clearAllExpenses() async {
    _expenses.clear();
    notifyListeners();
    await _saveExpenses();
  }

  // Get average daily spending for current month
  double getAverageDailySpending(DateTime date) {
    final monthExpenses = getExpensesForMonth(date);
    if (monthExpenses.isEmpty) return 0.0;

    final daysInMonth = DateTime(date.year, date.month + 1, 0).day;
    final totalAmount = monthExpenses.fold(
      0.0,
      (sum, expense) => sum + expense.amount,
    );

    return totalAmount / daysInMonth;
  }
}
