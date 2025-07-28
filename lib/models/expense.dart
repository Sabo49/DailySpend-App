import 'package:intl/intl.dart';

enum ExpenseCategory {
  food('อาหาร', '🍽️'),
  transport('เดินทาง', '🚗'),
  shopping('ช้อปปิ้ง', '🛍️'),
  rent('ค่าเช่า', '🏠'),
  other('อื่นๆ', '📝');

  const ExpenseCategory(this.displayName, this.icon);
  final String displayName;
  final String icon;
}

class Expense {
  final String id;
  final String title;
  final double amount;
  final ExpenseCategory category;
  final DateTime date;
  final bool isNecessary;

  Expense({
    required this.id,
    required this.title,
    required this.amount,
    required this.category,
    required this.date,
    required this.isNecessary,
  });

  // Convert to JSON for storage
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'amount': amount,
      'category': category.name,
      'date': date.toIso8601String(),
      'isNecessary': isNecessary,
    };
  }

  // Create from JSON
  factory Expense.fromJson(Map<String, dynamic> json) {
    return Expense(
      id: json['id'],
      title: json['title'],
      amount: json['amount'].toDouble(),
      category: ExpenseCategory.values.firstWhere(
        (cat) => cat.name == json['category'],
      ),
      date: DateTime.parse(json['date']),
      isNecessary: json['isNecessary'],
    );
  }

  // Get formatted date string in Thai
  String get formattedDate {
    final formatter = DateFormat('EEEE ที่ d MMM yyyy', 'th');
    return formatter.format(date);
  }

  // Get formatted amount with Thai currency
  String get formattedAmount {
    final formatter = NumberFormat('#,##0.00', 'th');
    return '฿${formatter.format(amount)}';
  }

  // Copy with method for updates
  Expense copyWith({
    String? id,
    String? title,
    double? amount,
    ExpenseCategory? category,
    DateTime? date,
    bool? isNecessary,
  }) {
    return Expense(
      id: id ?? this.id,
      title: title ?? this.title,
      amount: amount ?? this.amount,
      category: category ?? this.category,
      date: date ?? this.date,
      isNecessary: isNecessary ?? this.isNecessary,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is Expense && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;
}
