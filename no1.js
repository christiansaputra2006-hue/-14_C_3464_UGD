class CreditCardPayment {
    constructor(amount) {
        this.method = "Credit Card";
        this.amount = amount;
        this.fee = Math.round(amount * 0.02);
    }
}
class EWalletPayment {
    constructor(amount) {
        this.method = "E-Wallet";
        this.amount = amount;
        this.fee = 1500;
    }
}
class PaymentFactory {
    static createPayment(type, amount) {
        if (typeof amount !== "number" || !(amount > 0)) {
            throw new Error("Invalid amount!");
        }
        if (amount > 5000000) {
            throw new Error("Amount exceeds limit!");
        }
        if (type.toLowerCase() === "card") {
            return new CreditCardPayment(amount);
        }
        if (type.toLowerCase() === "ewallet") {
            return new EWalletPayment(amount);
        }
        throw new Error("Unknown payment type!");
    }
}
class PaymentGateway {
    constructor() {
        if (PaymentGateway.instance) {
            return PaymentGateway.instance;
        }
        this.transactions = [];
        PaymentGateway.instance = this;
    }
    process(payment) {
        const id = "TRX-" + String(this.transactions.length + 1).padStart(3, "0");
        this.transactions.push({ id, payment });
        console.log(`${id} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${payment.amount + payment.fee}`);
    }
    report() {
        const totalFee = this.transactions.reduce(
            (total, trx) => total + trx.payment.fee, 0
        );
        console.log("Jumlah transaksi:", this.transactions.length);
        console.log(`Pendapatan fee: Rp${totalFee}`);
    }
}
const g1 = new PaymentGateway();
const g2 = new PaymentGateway();
console.log("Gateway sama:", g1 === g2);
g1.process(PaymentFactory.createPayment("card", 150000));
g2.process(PaymentFactory.createPayment("ewallet", 50000));
g1.process(PaymentFactory.createPayment("card", 200000));
try {
    PaymentFactory.createPayment("cash", 1000);
} catch (e) {
    console.log("Error:", e.message);
}
try {
    PaymentFactory.createPayment("ewallet", -500);
} catch (e) {
    console.log("Error:", e.message);
}
try {
    PaymentFactory.createPayment("card", 9000000);
} catch (e) {
    console.log("Error:", e.message);
}
g2.report();