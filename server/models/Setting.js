const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  // General
  siteName: { type: String, default: 'Glass Store' },
  siteDescription: String,
  aboutUs: String,

  heroEnabled: { type: Boolean, default: true },
  featuresEnabled: { type: Boolean, default: true },
  productsEnabled: { type: Boolean, default: true },
  statsEnabled: { type: Boolean, default: true },
  
  // Homepage
  heroTitle: { type: String, default: 'به فروشگاه مدرن خوش آمدید' },
  heroSubtitle: { type: String, default: 'تجربه‌ای نوین از خرید آنلاین با طراحی شیشه‌ای و مدرن' },
  heroButtonText: { type: String, default: 'مشاهده محصولات' },
  featuresTitle: { type: String, default: 'چرا ما را انتخاب کنید؟' },
  features: [{
    icon: String,
    title: String,
    desc: String
  }],
  productsTitle: { type: String, default: 'محصولات ویژه' },
  productCount: { type: Number, default: 8 },
  viewAllText: { type: String, default: 'مشاهده همه محصولات' },
  stats: [{
    number: String,
    label: String
  }],
  
  // Contact
  contactInfo: {
    address: String,
    phone: String,
    email: String
  },
  
  // Header & Footer
  logo: String,
  favicon: String,
  headerLinks: [{ title: String, url: String }],
  footerText: String,
  footerLinks: [{ title: String, url: String }],
  
  // Theme
  theme: {
    bgColor: { type: String, default: '#0a0a1a' },
    glassBg: { type: String, default: 'rgba(255,255,255,0.03)' },
    blur: { type: Number, default: 20 },
    borderRadius: { type: Number, default: 24 },
    opacity: { type: Number, default: 0.2 },
    primaryColor: { type: String, default: '#6c5ce7' },
    secondaryColor: { type: String, default: '#00cec9' },
    fontFamily: { type: String, default: 'Vazirmatn, sans-serif' },
    darkMode: { type: Boolean, default: false }
  },
  
  // Language
  defaultLanguage: { type: String, enum: ['fa', 'en'], default: 'fa' },
  
  // Payment Gateways
  paymentGateways: {
    zarinpal: {
      enabled: { type: Boolean, default: false },
      merchantId: String,
      sandbox: { type: Boolean, default: true }
    },
    paypal: {
      enabled: { type: Boolean, default: false },
      clientId: String,
      clientSecret: String,
      sandbox: { type: Boolean, default: true }
    }
  },
  
  // SEO
  metaTitle: String,
  metaDescription: String
});

module.exports = mongoose.model('Setting', settingSchema);