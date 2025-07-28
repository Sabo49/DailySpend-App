class AppSettings {
  final double monthlyBudget;
  final bool isDarkMode;
  final String currency;

  AppSettings({
    this.monthlyBudget = 0.0,
    this.isDarkMode = false,
    this.currency = '฿',
  });

  // Convert to JSON for storage
  Map<String, dynamic> toJson() {
    return {
      'monthlyBudget': monthlyBudget,
      'isDarkMode': isDarkMode,
      'currency': currency,
    };
  }

  // Create from JSON
  factory AppSettings.fromJson(Map<String, dynamic> json) {
    return AppSettings(
      monthlyBudget: json['monthlyBudget']?.toDouble() ?? 0.0,
      isDarkMode: json['isDarkMode'] ?? false,
      currency: json['currency'] ?? '฿',
    );
  }

  // Copy with method for updates
  AppSettings copyWith({
    double? monthlyBudget,
    bool? isDarkMode,
    String? currency,
  }) {
    return AppSettings(
      monthlyBudget: monthlyBudget ?? this.monthlyBudget,
      isDarkMode: isDarkMode ?? this.isDarkMode,
      currency: currency ?? this.currency,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is AppSettings &&
        other.monthlyBudget == monthlyBudget &&
        other.isDarkMode == isDarkMode &&
        other.currency == currency;
  }

  @override
  int get hashCode => Object.hash(monthlyBudget, isDarkMode, currency);
}
