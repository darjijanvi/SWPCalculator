 import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function SWPCalculator() {
  const [investment, setInvestment] = useState("");
  const [withdrawal, setWithdrawal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const [finalValue, setFinalValue] = useState<string | null>(null);
const [totalWithdrawn, setTotalWithdrawn] = useState<string | null>(null);

  const calculateSWP = () => {
    if (!investment || !withdrawal || !rate || !years) {
      Alert.alert("Please fill all fields");
      return;
    }

    let balance = parseFloat(investment);
    let monthlyWithdrawal = parseFloat(withdrawal);
    let annualRate = parseFloat(rate);
    let totalMonths = parseInt(years) * 12;

    let monthlyRate = annualRate / 12 / 100;
    let totalW = 0;

    for (let i = 0; i < totalMonths; i++) {
      // interest
      balance = balance + balance * monthlyRate;

      // withdrawal
      balance = balance - monthlyWithdrawal;

      totalW += monthlyWithdrawal;

      if (balance <= 0) {
        balance = 0;
        break;
      }
    }
 setFinalValue(Number(balance).toFixed(2));
setTotalWithdrawn(Number(totalW).toFixed(2));
  };

  const resetAll = () => {
    setInvestment("");
    setWithdrawal("");
    setRate("");
    setYears("");
    setFinalValue(null);
    setTotalWithdrawn(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SWP Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Initial Investment"
        keyboardType="numeric"
        value={investment}
        onChangeText={setInvestment}
      />

      <TextInput
        style={styles.input}
        placeholder="Monthly Withdrawal"
        keyboardType="numeric"
        value={withdrawal}
        onChangeText={setWithdrawal}
      />

      <TextInput
        style={styles.input}
        placeholder="Annual Return (%)"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      <TextInput
        style={styles.input}
        placeholder="Time (Years)"
        keyboardType="numeric"
        value={years}
        onChangeText={setYears}
      />

      <TouchableOpacity style={styles.btn} onPress={calculateSWP}>
        <Text style={styles.btnText}>Calculate</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetBtn} onPress={resetAll}>
        <Text style={styles.resetText}>Reset</Text>
      </TouchableOpacity>

      {finalValue !== null && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            Total Withdrawn: ₹ {totalWithdrawn}
          </Text>
          <Text style={styles.resultText}>
            Final Balance: ₹ {finalValue}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  btn: {
    backgroundColor: "#2e86de",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resetBtn: {
    borderWidth: 1,
    borderColor: "#2e86de",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  resetText: {
    color: "#2e86de",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultBox: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#f1f2f6",
  },
  resultText: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: "600",
  },
});


