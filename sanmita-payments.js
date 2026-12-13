(function () {
  async function postJson(url, payload) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    let data = {};
    try {
      data = await response.json();
    } catch (error) {
      data = {};
    }
    if (!response.ok) {
      const failure = new Error(data.error || 'Payment request failed.');
      failure.status = response.status;
      failure.code = 'PAYMENT_REQUEST_FAILED';
      throw failure;
    }
    return data;
  }

  async function start(options) {
    if (!window.Razorpay) {
      const error = new Error('Payment gateway is still loading. Please try again.');
      error.code = 'GATEWAY_UNAVAILABLE';
      throw error;
    }

    const amount = Number(options.amount);
    if (!Number.isSafeInteger(amount) || amount < 100) {
      const error = new Error('The payment amount is invalid.');
      error.code = 'INVALID_AMOUNT';
      throw error;
    }

    const order = await postJson('/api/create-order', {
      amount,
      currency: options.currency || 'INR',
      receipt: options.receipt,
      notes: options.notes,
    });

    if (!order.order_id || !order.key_id) {
      const error = new Error('The payment order was not created correctly.');
      error.code = 'INVALID_ORDER';
      throw error;
    }

    return new Promise((resolve, reject) => {
      let settled = false;

      const checkout = new window.Razorpay({
        key: order.key_id,
        amount: Number(order.amount),
        currency: order.currency || 'INR',
        name: options.name || 'Sanmita Globals',
        description: options.description || 'Sanmita pantry order',
        image: options.image || '/Logo.png',
        order_id: order.order_id,
        prefill: options.prefill || {},
        notes: options.notes || {},
        theme: { color: '#1d2922' },
        handler: async function (payment) {
          settled = true;
          try {
            await postJson('/api/verify-payment', {
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_signature: payment.razorpay_signature,
            });
            resolve({ order, payment });
          } catch (error) {
            error.code = 'PAYMENT_VERIFICATION_FAILED';
            error.payment = payment;
            reject(error);
          }
        },
        modal: {
          ondismiss: function () {
            if (settled) return;
            settled = true;
            const error = new Error('Payment was cancelled.');
            error.code = 'PAYMENT_CANCELLED';
            reject(error);
          },
        },
      });

      checkout.on('payment.failed', function (response) {
        if (settled) return;
        settled = true;
        const error = new Error(response?.error?.description || 'Payment failed. Please try again.');
        error.code = 'PAYMENT_FAILED';
        error.details = response;
        reject(error);
      });

      checkout.open();
    });
  }

  window.SanmitaPayments = { start };
})();
