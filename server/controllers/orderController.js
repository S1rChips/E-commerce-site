const Order = require('../models/Order');
const Product = require('../models/Product');
const Setting = require('../models/Setting');
const zarinpal = require('../utils/zarinpal');
const paypal = require('../utils/paypal');

exports.createOrder = async (req, res) => {
  try {
    const { items, paymentMethod } = req.body; // items: [{product, quantity}]
    // محاسبه مبلغ کل
    let totalAmount = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(400).json({ message: 'محصول نامعتبر' });
      totalAmount += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });
    }

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      paymentMethod
    });
    await order.save();

    const settings = await Setting.findOne();
    if (!settings) return res.status(500).json({ message: 'تنظیمات فروشگاه موجود نیست' });

    // انتخاب درگاه
    if (paymentMethod === 'zarinpal' && settings.paymentGateways.zarinpal.enabled) {
      const amountInRial = totalAmount * 10; // فرض کنید قیمت‌ها به تومان است و زرین‌پال ریال می‌خواهد
      const result = await zarinpal.requestPayment({
        amount: amountInRial,
        description: `پرداخت سفارش شماره ${order._id}`,
        callbackUrl: `${process.env.CLIENT_URL}/payment-result?orderId=${order._id}`,
        merchantId: settings.paymentGateways.zarinpal.merchantId,
        sandbox: settings.paymentGateways.zarinpal.sandbox,
        email: req.user.email,
        mobile: req.user.phone
      });
      order.authority = result.authority;
      await order.save();
      return res.json({ paymentUrl: result.paymentUrl });
    } else if (paymentMethod === 'paypal' && settings.paymentGateways.paypal.enabled) {
      const result = await paypal.createOrder({
        amount: totalAmount.toString(), // دلار
        returnUrl: `${process.env.CLIENT_URL}/payment-result?orderId=${order._id}`,
        cancelUrl: `${process.env.CLIENT_URL}/cart`,
        sandbox: settings.paymentGateways.paypal.sandbox,
        clientId: settings.paymentGateways.paypal.clientId,
        clientSecret: settings.paymentGateways.paypal.clientSecret
      });
      order.paypalOrderId = result.orderId;
      await order.save();
      return res.json({ approvalUrl: result.approvalUrl });
    } else {
      return res.status(400).json({ message: 'درگاه پرداخت انتخاب شده فعال نیست' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, token } = req.query; // token for PayPal
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'سفارش یافت نشد' });

    const settings = await Setting.findOne();

    if (order.paymentMethod === 'zarinpal') {
      const authority = req.query.Authority;
      const status = req.query.Status;
      if (status !== 'OK') {
        order.status = 'failed';
        await order.save();
        return res.redirect(`${process.env.CLIENT_URL}/payment-result?status=failed`);
      }
      const result = await zarinpal.verifyPayment({
        authority,
        amount: order.totalAmount * 10, // ریال
        merchantId: settings.paymentGateways.zarinpal.merchantId,
        sandbox: settings.paymentGateways.zarinpal.sandbox
      });
      if (result.verified) {
        order.status = 'paid';
        order.refId = result.refId;
        order.paidAt = new Date();
        await order.save();
        return res.redirect(`${process.env.CLIENT_URL}/payment-result?status=success&refId=${result.refId}`);
      } else {
        order.status = 'failed';
        await order.save();
        return res.redirect(`${process.env.CLIENT_URL}/payment-result?status=failed`);
      }
    } else if (order.paymentMethod === 'paypal') {
      const { token } = req.query;
      const capture = await paypal.captureOrder(
        token, // PayPal token
        settings.paymentGateways.paypal.sandbox,
        settings.paymentGateways.paypal.clientId,
        settings.paymentGateways.paypal.clientSecret
      );
      if (capture.status === 'COMPLETED') {
        order.status = 'paid';
        order.refId = capture.id;
        order.paidAt = new Date();
        await order.save();
        return res.redirect(`${process.env.CLIENT_URL}/payment-result?status=success&refId=${capture.id}`);
      } else {
        order.status = 'failed';
        await order.save();
        return res.redirect(`${process.env.CLIENT_URL}/payment-result?status=failed`);
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};