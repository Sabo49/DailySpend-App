import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/settings.dart';

class SettingsProvider with ChangeNotifier {
  AppSettings _settings = AppSettings();
  bool _isLoading = false;

  AppSettings get settings => _settings;
  bool get isLoading => _isLoading;
  bool get isDarkMode => _settings.isDarkMode;
  double get monthlyBudget => _settings.monthlyBudget;

  // Update monthly budget
  Future<void> updateMonthlyBudget(double budget) async {
    _settings = _settings.copyWith(monthlyBudget: budget);
    notifyListeners();
    await _saveSettings();
  }

  // Toggle dark mode
  Future<void> toggleDarkMode() async {
    _settings = _settings.copyWith(isDarkMode: !_settings.isDarkMode);
    notifyListeners();
    await _saveSettings();
  }

  // Set dark mode
  Future<void> setDarkMode(bool isDark) async {
    _settings = _settings.copyWith(isDarkMode: isDark);
    notifyListeners();
    await _saveSettings();
  }

  // Update currency
  Future<void> updateCurrency(String currency) async {
    _settings = _settings.copyWith(currency: currency);
    notifyListeners();
    await _saveSettings();
  }

  // Load settings from storage
  Future<void> loadSettings() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final settingsJson = prefs.getString('settings');

      if (settingsJson != null) {
        final Map<String, dynamic> settingsMap = json.decode(settingsJson);
        _settings = AppSettings.fromJson(settingsMap);
      }
    } catch (e) {
      debugPrint('Error loading settings: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  // Save settings to storage
  Future<void> _saveSettings() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final settingsJson = json.encode(_settings.toJson());
      await prefs.setString('settings', settingsJson);
    } catch (e) {
      debugPrint('Error saving settings: $e');
    }
  }

  // Reset settings to default
  Future<void> resetSettings() async {
    _settings = AppSettings();
    notifyListeners();
    await _saveSettings();
  }

  // Check if budget is exceeded
  bool isBudgetExceeded(double totalSpent) {
    if (_settings.monthlyBudget <= 0) return false;
    return totalSpent > _settings.monthlyBudget;
  }

  // Get budget usage percentage
  double getBudgetUsagePercentage(double totalSpent) {
    if (_settings.monthlyBudget <= 0) return 0.0;
    return (totalSpent / _settings.monthlyBudget) * 100;
  }

  // Get remaining budget
  double getRemainingBudget(double totalSpent) {
    if (_settings.monthlyBudget <= 0) return 0.0;
    return _settings.monthlyBudget - totalSpent;
  }
}
