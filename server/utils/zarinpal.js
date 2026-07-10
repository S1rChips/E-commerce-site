const axios = require('axios');

const ZARINPAL_START = 'https://www.zarinpal.com/pg/rest/WebGate/PaymentRequest.json';
const ZARINPAL_SANDBOX_START = 'https://sandbox.zarinpal.com/pg/rest/WebGate/PaymentRequest.json';
const ZARINPAL_VERIFY = 'https://www.zarinpal.com/pg/rest/WebGate/PaymentVerification.json';
const ZARINPAL_SANDBOX_VERIFY = 'https://sandbox.zarinpal.com/pg/rest/WebGate/PaymentVerification.json';

exports.requestPayment = async ({ amount, description, email, mobile, callbackUrl, merchantId, sandbox }) => {
  const url = sandbox ? ZARINPAL_SANDBOX_START : ZARINPAL_START;
  try {
    const response = await axios.post(url, {
      MerchantID: merchantId,
      Amount: amount, // ریال
      Description: description,
      Email: email,
      Mobile: mobile,
      CallbackURL: callbackUrl
    });
    if (response.data.Status === 100) {
      const authority = response.data.Authority;
      const paymentUrl = sandbox
        ? `https://sandbox.zarinpal.com/pg/StartPay/${authority}`
        : `https://www.zarinpal.com/pg/StartPay/${authority}`;
      return { authority, paymentUrl };
    } else {
      throw { code: response.data.Status, message: 'Zarinpal request failed' };
    }
  } catch (error) {
    throw error;
  }
};

exports.verifyPayment = async ({ authority, amount, merchantId, sandbox }) => {
  const url = sandbox ? ZARINPAL_SANDBOX_VERIFY : ZARINPAL_VERIFY;
  try {
    const response = await axios.post(url, {
      MerchantID: merchantId,
      Authority: authority,
      Amount: amount
    });
    if (response.data.Status === 100 || response.data.Status === 101) {
      return { verified: true, refId: response.data.RefID };
    } else {
      return { verified: false, code: response.data.Status };
    }
  } catch (error) {
    throw error;
  }
};