import { useState } from "react";
import { useShop } from "../context/ShopContext";

const STEPS = ["Delivery", "Payment", "Confirm"];

const Checkout = ({ onClose }) => {
  const { cart, cartTotal, cartOriginalTotal, cartSavings, clearCart, addToast } = useShop();

  const [step, setStep] = useState(0);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [orderId] = useState(() => `RM${Date.now().toString().slice(-8)}`);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    pincode: "",
    address: "",
    city: "",
    state: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", holder: "" });

  const handleAddressChange = (e) => {
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isAddressValid = Object.values(address).every((v) => v.trim() !== "");

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
      clearCart();
      addToast("🎉 Payment Successful! Order placed.", "success");
    }, 2000);
  };

  return (
    <div className="co-overlay">
      <div className="co-panel">
        <div className="co-header">
          <h2>🛒 Checkout</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {!paid ? (
          <>
            <div className="co-stepper">
              {STEPS.map((s, i) => (
                <div key={s} className={`co-step ${i === step ? "active" : ""} ${i < step ? "done" : ""}`}>
                  <div className="co-step-circle">{i < step ? "✓" : i + 1}</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div className="co-body">
              {step === 0 && (
                <div className="co-section">
                  <h3>📦 Delivery Address</h3>
                  <div className="co-form">
                    <div className="co-form-row">
                      <input name="name" placeholder="Full Name" value={address.name} onChange={handleAddressChange} />
                      <input name="phone" placeholder="Phone Number" value={address.phone} onChange={handleAddressChange} />
                    </div>
                    <input name="address" placeholder="House No, Street, Area" value={address.address} onChange={handleAddressChange} />
                    <div className="co-form-row">
                      <input name="city" placeholder="City" value={address.city} onChange={handleAddressChange} />
                      <input name="state" placeholder="State" value={address.state} onChange={handleAddressChange} />
                      <input name="pincode" placeholder="Pincode" value={address.pincode} onChange={handleAddressChange} />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="co-section">
                  <h3>💳 Payment Method</h3>
                  <div className="co-payment-methods">
                    {[
                      { id: "upi", label: "UPI", icon: "📱" },
                      { id: "card", label: "Credit / Debit Card", icon: "💳" },
                      { id: "netbanking", label: "Net Banking", icon: "🏦" },
                      { id: "cod", label: "Cash on Delivery", icon: "💵" },
                    ].map((m) => (
                      <label key={m.id} className={`co-method ${paymentMethod === m.id ? "selected" : ""}`}>
                        <input
                          type="radio"
                          name="payment"
                          value={m.id}
                          checked={paymentMethod === m.id}
                          onChange={() => setPaymentMethod(m.id)}
                        />
                        <span className="co-method-icon">{m.icon}</span>
                        <span>{m.label}</span>
                      </label>
                    ))}
                  </div>

                  {paymentMethod === "upi" && (
                    <div className="co-sub-form">
                      <input
                        placeholder="Enter UPI ID (e.g. name@upi)"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                  )}

                  {paymentMethod === "card" && (
                    <div className="co-sub-form">
                      <input
                        placeholder="Card Number"
                        maxLength={19}
                        value={card.number}
                        onChange={(e) => setCard({ ...card, number: e.target.value })}
                      />
                      <div className="co-form-row">
                        <input
                          placeholder="MM / YY"
                          maxLength={5}
                          value={card.expiry}
                          onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                        />
                        <input
                          placeholder="CVV"
                          maxLength={3}
                          type="password"
                          value={card.cvv}
                          onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                        />
                      </div>
                      <input
                        placeholder="Name on Card"
                        value={card.holder}
                        onChange={(e) => setCard({ ...card, holder: e.target.value })}
                      />
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="co-sub-form">
                      <select>
                        <option value="">-- Select Bank --</option>
                        {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "Yes Bank"].map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {paymentMethod === "cod" && (
                    <p className="co-cod-note">💵 Pay ₹{cartTotal} in cash when your order is delivered.</p>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="co-section">
                  <h3>🧾 Order Summary</h3>
                  <div className="co-summary-items">
                    {cart.map((item) => (
                      <div key={item.id} className="co-summary-item">
                        <img src={item.image} alt={item.name} />
                        <div>
                          <p className="co-item-name">{item.name}</p>
                          <p className="co-item-qty">Qty: {item.quantity}</p>
                        </div>
                        <span className="co-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="co-price-breakdown">
                    <div className="co-breakdown-row">
                      <span>MRP Total</span><span>${cartOriginalTotal}</span>
                    </div>
                    <div className="co-breakdown-row green">
                      <span>Discount</span><span>− ${cartSavings}</span>
                    </div>
                    <div className="co-breakdown-row">
                      <span>Delivery</span><span className="free-tag">FREE</span>
                    </div>
                    <div className="co-breakdown-divider" />
                    <div className="co-breakdown-row bold">
                      <span>Total Payable</span><span>${cartTotal}</span>
                    </div>
                  </div>

                  <div className="co-address-preview">
                    <p className="co-label">📦 Delivering to</p>
                    <p><strong>{address.name}</strong> · {address.phone}</p>
                    <p>{address.address}, {address.city}, {address.state} – {address.pincode}</p>
                  </div>

                  <div className="co-address-preview">
                    <p className="co-label">💳 Payment via</p>
                    <p><strong>{paymentMethod === "upi" ? `UPI – ${upiId}` : paymentMethod === "card" ? "Credit / Debit Card" : paymentMethod === "netbanking" ? "Net Banking" : "Cash on Delivery"}</strong></p>
                  </div>
                </div>
              )}
            </div>

            <div className="co-footer">
              <div className="co-total-bar">
                <span>Total:</span>
                <strong>${cartTotal}</strong>
              </div>
              <div className="co-nav-btns">
                {step > 0 && (
                  <button className="co-back-btn" onClick={() => setStep(step - 1)}>← Back</button>
                )}
                {step < 2 ? (
                  <button
                    className="co-next-btn"
                    disabled={step === 0 && !isAddressValid}
                    onClick={() => setStep(step + 1)}
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    className={`co-pay-btn ${paying ? "paying" : ""}`}
                    onClick={handlePay}
                    disabled={paying}
                  >
                    {paying ? (
                      <span className="co-spinner-row">
                        <span className="co-spinner" /> Processing...
                      </span>
                    ) : (
                      `Pay $${cartTotal}`
                    )}
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="co-success">
            <div className="co-success-icon">✅</div>
            <h2>Payment Successful!</h2>
            <p>Your order has been placed.</p>
            <p className="co-order-id">Order ID: <strong>{orderId}</strong></p>
            <p className="co-delivery-est">🚚 Estimated delivery in <strong>3–5 business days</strong></p>
            <button className="co-done-btn" onClick={onClose}>Continue Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
