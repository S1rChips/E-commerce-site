const paypal = require('@paypal/checkout-server-sdk');

function environment(sandbox, clientId, clientSecret) {
  if (sandbox) {
    return new paypal.core.SandboxEnvironment(clientId, clientSecret);
  }
  return new paypal.core.LiveEnvironment(clientId, clientSecret);
}

function client(sandbox, clientId, clientSecret) {
  return new paypal.core.PayPalHttpClient(environment(sandbox, clientId, clientSecret));
}

exports.createOrder = async ({ amount, currency = 'USD', returnUrl, cancelUrl, sandbox, clientId, clientSecret }) => {
  const request = new paypal.orders.OrdersCreateRequest();
  request.requestBody({
    intent: 'CAPTURE',
    purchase_units: [{
      amount: { currency_code: currency, value: amount }
    }],
    application_context: {
      return_url: returnUrl,
      cancel_url: cancelUrl
    }
  });
  const response = await client(sandbox, clientId, clientSecret).execute(request);
  return {
    orderId: response.result.id,
    approvalUrl: response.result.links.find(link => link.rel === 'approve').href
  };
};

exports.captureOrder = async (orderId, sandbox, clientId, clientSecret) => {
  const request = new paypal.orders.OrdersCaptureRequest(orderId);
  request.requestBody({});
  const response = await client(sandbox, clientId, clientSecret).execute(request);
  return response.result;
};