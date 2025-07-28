import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/expense_provider.dart';
import '../providers/settings_provider.dart';
import '../theme/app_theme.dart';
import 'add_expense_screen.dart';
import 'daily_expenses_screen.dart';
import 'monthly_summary_screen.dart';
import 'settings_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _currentIndex = 0;

  late final List<Widget> _screens;

  @override
  void initState() {
    super.initState();
    _screens = [
      const DailyExpensesScreen(),
      const AddExpenseScreen(),
      const MonthlySummaryScreen(),
      const SettingsScreen(),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<SettingsProvider>(
      builder: (context, settingsProvider, child) {
        return Scaffold(
          body: Container(
            decoration: BoxDecoration(
              gradient: settingsProvider.isDarkMode
                  ? AppTheme.darkBackgroundGradient
                  : AppTheme.backgroundGradient,
            ),
            child: _screens[_currentIndex],
          ),
          bottomNavigationBar: Container(
            decoration: BoxDecoration(
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.1),
                  blurRadius: 10,
                  offset: const Offset(0, -5),
                ),
              ],
            ),
            child: BottomNavigationBar(
              currentIndex: _currentIndex,
              onTap: (index) {
                setState(() {
                  _currentIndex = index;
                });
              },
              type: BottomNavigationBarType.fixed,
              backgroundColor: settingsProvider.isDarkMode
                  ? AppTheme.surfaceDark
                  : AppTheme.surfaceLight,
              selectedItemColor: settingsProvider.isDarkMode
                  ? AppTheme.primaryDark
                  : AppTheme.primaryLight,
              unselectedItemColor: settingsProvider.isDarkMode
                  ? AppTheme.onSurfaceDark.withOpacity(0.6)
                  : AppTheme.onSurfaceLight.withOpacity(0.6),
              elevation: 0,
              items: const [
                BottomNavigationBarItem(
                  icon: Icon(Icons.list_alt),
                  label: 'รายการ',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.add_circle),
                  label: 'เพิ่มรายการ',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.analytics),
                  label: 'สรุปรายเดือน',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.settings),
                  label: 'ตั้งค่า',
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
