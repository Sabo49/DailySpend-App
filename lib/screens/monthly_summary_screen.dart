import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:intl/intl.dart';
import 'package:fl_chart/fl_chart.dart';
import 'package:share_plus/share_plus.dart';
import '../models/expense.dart';
import '../providers/expense_provider.dart';
import '../providers/settings_provider.dart';
import '../theme/app_theme.dart';

class MonthlySummaryScreen extends StatefulWidget {
  const MonthlySummaryScreen({super.key});

  @override
  State<MonthlySummaryScreen> createState() => _MonthlySummaryScreenState();
}

class _MonthlySummaryScreenState extends State<MonthlySummaryScreen> {
  DateTime _selectedMonth = DateTime.now();

  @override
  Widget build(BuildContext context) {
    return Consumer2<ExpenseProvider, SettingsProvider>(
      builder: (context, expenseProvider, settingsProvider, child) {
        final monthlyExpenses = expenseProvider.getExpensesForMonth(
          _selectedMonth,
        );
        final totalAmount = expenseProvider.getTotalForMonth(_selectedMonth);
        final categoryTotals = expenseProvider.getCategoryTotalsForMonth(
          _selectedMonth,
        );
        final averageDaily = expenseProvider.getAverageDailySpending(
          _selectedMonth,
        );

        return Scaffold(
          appBar: AppBar(
            title: const Text('สรุปรายเดือน'),
            backgroundColor: Colors.transparent,
            elevation: 0,
            actions: [
              IconButton(
                icon: const Icon(Icons.share),
                onPressed: () => _shareMonthlyReport(
                  totalAmount,
                  categoryTotals,
                  averageDaily,
                ),
              ),
            ],
          ),
          body: SingleChildScrollView(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Month Selector
                _buildMonthSelector(),

                const SizedBox(height: 20),

                // Summary Cards
                _buildSummaryCards(
                  totalAmount,
                  averageDaily,
                  monthlyExpenses.length,
                  settingsProvider,
                ),

                const SizedBox(height: 20),

                // Budget Status
                if (settingsProvider.monthlyBudget > 0)
                  _buildBudgetStatus(totalAmount, settingsProvider),

                const SizedBox(height: 20),

                // Category Chart
                if (categoryTotals.values.any((amount) => amount > 0))
                  _buildCategoryChart(categoryTotals, totalAmount),

                const SizedBox(height: 20),

                // Category Breakdown
                _buildCategoryBreakdown(categoryTotals, totalAmount),

                const SizedBox(height: 20),

                // Warnings
                _buildWarnings(categoryTotals, totalAmount),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildMonthSelector() {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            IconButton(
              onPressed: () {
                setState(() {
                  _selectedMonth = DateTime(
                    _selectedMonth.year,
                    _selectedMonth.month - 1,
                  );
                });
              },
              icon: const Icon(Icons.chevron_left),
            ),
            Expanded(
              child: Text(
                DateFormat('MMMM yyyy', 'th').format(_selectedMonth),
                style: Theme.of(
                  context,
                ).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
                textAlign: TextAlign.center,
              ),
            ),
            IconButton(
              onPressed: _selectedMonth.isBefore(DateTime.now())
                  ? () {
                      setState(() {
                        _selectedMonth = DateTime(
                          _selectedMonth.year,
                          _selectedMonth.month + 1,
                        );
                      });
                    }
                  : null,
              icon: const Icon(Icons.chevron_right),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSummaryCards(
    double totalAmount,
    double averageDaily,
    int transactionCount,
    SettingsProvider settingsProvider,
  ) {
    return Row(
      children: [
        Expanded(
          child: _buildSummaryCard(
            'ยอดรวม',
            '฿${NumberFormat('#,##0.00').format(totalAmount)}',
            Icons.account_balance_wallet,
            settingsProvider.isBudgetExceeded(totalAmount)
                ? const LinearGradient(
                    colors: [Color(0xFFEF4444), Color(0xFFDC2626)],
                  )
                : AppTheme.primaryGradient,
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: _buildSummaryCard(
            'เฉลี่ยต่อวัน',
            '฿${NumberFormat('#,##0.00').format(averageDaily)}',
            Icons.trending_up,
            AppTheme.secondaryGradient,
          ),
        ),
      ],
    );
  }

  Widget _buildSummaryCard(
    String title,
    String value,
    IconData icon,
    LinearGradient gradient,
  ) {
    return Card(
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          gradient: gradient,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                Icon(icon, color: Colors.white, size: 20),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              value,
              style: const TextStyle(
                color: Colors.white,
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBudgetStatus(
    double totalAmount,
    SettingsProvider settingsProvider,
  ) {
    final budgetUsage = settingsProvider.getBudgetUsagePercentage(totalAmount);
    final remainingBudget = settingsProvider.getRemainingBudget(totalAmount);
    final isExceeded = settingsProvider.isBudgetExceeded(totalAmount);

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  isExceeded ? Icons.warning : Icons.savings,
                  color: isExceeded
                      ? Colors.red
                      : Theme.of(context).colorScheme.primary,
                ),
                const SizedBox(width: 8),
                Text(
                  'สถานะงบประมาณ',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'งบประมาณ: ฿${NumberFormat('#,##0.00').format(settingsProvider.monthlyBudget)}',
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                Text(
                  '${budgetUsage.toStringAsFixed(1)}%',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: isExceeded
                        ? Colors.red
                        : Theme.of(context).colorScheme.primary,
                  ),
                ),
              ],
            ),

            const SizedBox(height: 8),

            LinearProgressIndicator(
              value: (budgetUsage / 100).clamp(0.0, 1.0),
              backgroundColor: Theme.of(
                context,
              ).colorScheme.primary.withOpacity(0.2),
              valueColor: AlwaysStoppedAnimation<Color>(
                isExceeded ? Colors.red : Theme.of(context).colorScheme.primary,
              ),
            ),

            const SizedBox(height: 12),

            Text(
              isExceeded
                  ? 'เกินงบประมาณ ฿${NumberFormat('#,##0.00').format(-remainingBudget)}'
                  : 'เหลืองบประมาณ ฿${NumberFormat('#,##0.00').format(remainingBudget)}',
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: isExceeded
                    ? Colors.red
                    : Theme.of(context).colorScheme.secondary,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCategoryChart(
    Map<ExpenseCategory, double> categoryTotals,
    double totalAmount,
  ) {
    final nonZeroCategories = categoryTotals.entries
        .where((entry) => entry.value > 0)
        .toList();

    if (nonZeroCategories.isEmpty) return const SizedBox.shrink();

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'สัดส่วนรายจ่ายตามหมวดหมู่',
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 20),

            SizedBox(
              height: 200,
              child: PieChart(
                PieChartData(
                  sections: nonZeroCategories.asMap().entries.map((entry) {
                    final index = entry.key;
                    final categoryEntry = entry.value;
                    final category = categoryEntry.key;
                    final amount = categoryEntry.value;
                    final percentage = (amount / totalAmount) * 100;

                    return PieChartSectionData(
                      value: amount,
                      title: '${percentage.toStringAsFixed(1)}%',
                      color: _getCategoryColor(index),
                      radius: 80,
                      titleStyle: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    );
                  }).toList(),
                  sectionsSpace: 2,
                  centerSpaceRadius: 40,
                ),
              ),
            ),

            const SizedBox(height: 16),

            // Legend
            Wrap(
              spacing: 16,
              runSpacing: 8,
              children: nonZeroCategories.asMap().entries.map((entry) {
                final index = entry.key;
                final categoryEntry = entry.value;
                final category = categoryEntry.key;

                return Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 12,
                      height: 12,
                      decoration: BoxDecoration(
                        color: _getCategoryColor(index),
                        shape: BoxShape.circle,
                      ),
                    ),
                    const SizedBox(width: 4),
                    Text(
                      '${category.icon} ${category.displayName}',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                );
              }).toList(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCategoryBreakdown(
    Map<ExpenseCategory, double> categoryTotals,
    double totalAmount,
  ) {
    final sortedCategories =
        categoryTotals.entries.where((entry) => entry.value > 0).toList()
          ..sort((a, b) => b.value.compareTo(a.value));

    if (sortedCategories.isEmpty) {
      return Card(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            children: [
              Icon(
                Icons.pie_chart_outline,
                size: 48,
                color: Theme.of(context).colorScheme.primary.withOpacity(0.5),
              ),
              const SizedBox(height: 16),
              Text(
                'ยังไม่มีรายจ่ายในเดือนนี้',
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                  color: Theme.of(
                    context,
                  ).colorScheme.onSurface.withOpacity(0.7),
                ),
              ),
            ],
          ),
        ),
      );
    }

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'รายละเอียดตามหมวดหมู่',
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),

            ...sortedCategories.map((entry) {
              final category = entry.key;
              final amount = entry.value;
              final percentage = (amount / totalAmount) * 100;

              return Container(
                margin: const EdgeInsets.only(bottom: 12),
                child: Row(
                  children: [
                    Text(category.icon, style: const TextStyle(fontSize: 20)),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                category.displayName,
                                style: Theme.of(context).textTheme.bodyMedium
                                    ?.copyWith(fontWeight: FontWeight.w600),
                              ),
                              Text(
                                '฿${NumberFormat('#,##0.00').format(amount)}',
                                style: Theme.of(context).textTheme.bodyMedium
                                    ?.copyWith(
                                      fontWeight: FontWeight.bold,
                                      color: Theme.of(
                                        context,
                                      ).colorScheme.primary,
                                    ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              Expanded(
                                child: LinearProgressIndicator(
                                  value: percentage / 100,
                                  backgroundColor: Theme.of(
                                    context,
                                  ).colorScheme.primary.withOpacity(0.2),
                                  valueColor: AlwaysStoppedAnimation<Color>(
                                    Theme.of(context).colorScheme.primary,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text(
                                '${percentage.toStringAsFixed(1)}%',
                                style: Theme.of(context).textTheme.bodySmall
                                    ?.copyWith(fontWeight: FontWeight.w600),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              );
            }).toList(),
          ],
        ),
      ),
    );
  }

  Widget _buildWarnings(
    Map<ExpenseCategory, double> categoryTotals,
    double totalAmount,
  ) {
    final warnings = <String>[];

    // Check for categories over 40%
    categoryTotals.forEach((category, amount) {
      if (amount > 0) {
        final percentage = (amount / totalAmount) * 100;
        if (percentage > 40) {
          warnings.add(
            'หมวดหมู่ "${category.displayName}" ใช้จ่าย ${percentage.toStringAsFixed(1)}% ของยอดรวม',
          );
        }
      }
    });

    if (warnings.isEmpty) return const SizedBox.shrink();

    return Card(
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.orange.withOpacity(0.1),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.orange.withOpacity(0.3)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(Icons.warning, color: Colors.orange),
                const SizedBox(width: 8),
                Text(
                  'คำแนะนำ',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: Colors.orange,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            ...warnings
                .map(
                  (warning) => Padding(
                    padding: const EdgeInsets.only(bottom: 4),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          '• ',
                          style: TextStyle(color: Colors.orange),
                        ),
                        Expanded(
                          child: Text(
                            warning,
                            style: Theme.of(context).textTheme.bodyMedium
                                ?.copyWith(color: Colors.orange.shade700),
                          ),
                        ),
                      ],
                    ),
                  ),
                )
                .toList(),
          ],
        ),
      ),
    );
  }

  Color _getCategoryColor(int index) {
    final colors = [
      const Color(0xFF6366F1),
      const Color(0xFF10B981),
      const Color(0xFFF59E0B),
      const Color(0xFFEF4444),
      const Color(0xFF8B5CF6),
      const Color(0xFF06B6D4),
      const Color(0xFFF97316),
    ];
    return colors[index % colors.length];
  }

  void _shareMonthlyReport(
    double totalAmount,
    Map<ExpenseCategory, double> categoryTotals,
    double averageDaily,
  ) {
    final monthName = DateFormat('MMMM yyyy', 'th').format(_selectedMonth);
    final sortedCategories =
        categoryTotals.entries.where((entry) => entry.value > 0).toList()
          ..sort((a, b) => b.value.compareTo(a.value));

    String report = '📊 สรุปรายจ่าย $monthName\n\n';
    report += '💰 ยอดรวม: ฿${NumberFormat('#,##0.00').format(totalAmount)}\n';
    report +=
        '📈 เฉลี่ยต่อวัน: ฿${NumberFormat('#,##0.00').format(averageDaily)}\n\n';

    if (sortedCategories.isNotEmpty) {
      report += '📋 รายละเอียดตามหมวดหมู่:\n';
      for (final entry in sortedCategories) {
        final category = entry.key;
        final amount = entry.value;
        final percentage = (amount / totalAmount) * 100;
        report +=
            '${category.icon} ${category.displayName}: ฿${NumberFormat('#,##0.00').format(amount)} (${percentage.toStringAsFixed(1)}%)\n';
      }
    }

    report += '\n📱 สร้างโดย DailySpend – บันทึกรายจ่ายรายวัน';

    Share.share(report, subject: 'สรุปรายจ่าย $monthName');
  }
}
