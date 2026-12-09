import { useState } from 'react';
import { ChevronDown, Download, Star, Shield, Clock, Users, CheckCircle, MessageCircle, Mail, Phone, MapPin, ArrowRight, Menu, X } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-2xl">🩵</span>
              </div>
              <span className="text-xl text-gray-800">Labbaass App</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('features')} className="text-gray-600 hover:text-blue-600 transition-colors">
                المزايا
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-600 hover:text-blue-600 transition-colors">
                الخدمات
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-600 hover:text-blue-600 transition-colors">
                آراء العملاء
              </button>
              <button onClick={() => scrollToSection('blog')} className="text-gray-600 hover:text-blue-600 transition-colors">
                المدونة
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-blue-600 transition-colors">
                اتصل بنا
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                ابدأ الآن
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-right text-gray-600 hover:text-blue-600 py-2">
                المزايا
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-right text-gray-600 hover:text-blue-600 py-2">
                الخدمات
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-right text-gray-600 hover:text-blue-600 py-2">
                آراء العملاء
              </button>
              <button onClick={() => scrollToSection('blog')} className="block w-full text-right text-gray-600 hover:text-blue-600 py-2">
                المدونة
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-right text-gray-600 hover:text-blue-600 py-2">
                اتصل بنا
              </button>
              <button
                onClick={onGetStarted}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
                رعاية صحية في منزلك 🏠
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-6">
                رعاية صحية منزلية احترافية
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احصل على أفضل خدمات الرعاية الصحية في منزلك مع فريق من الأخصائيين المعتمدين. خدمة متاحة على مدار الساعة بأسعار شفافة ومنافسة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  <span>ابدأ الآن</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('download')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-full hover:shadow-lg transition-all border-2 border-blue-600 flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>حمّل التطبيق</span>
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <div className="text-3xl text-gray-900 mb-1">+5000</div>
                  <div className="text-sm text-gray-600">عميل راضٍ</div>
                </div>
                <div>
                  <div className="text-3xl text-gray-900 mb-1">4.9/5</div>
                  <div className="text-sm text-gray-600 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    التقييم
                  </div>
                </div>
                <div>
                  <div className="text-3xl text-gray-900 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">خدمة مستمرة</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-8 text-white mb-4">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 rounded-full p-3">
                        <span className="text-3xl">🩵</span>
                      </div>
                      <div>
                        <div className="text-sm opacity-90">طلب جديد</div>
                        <div className="text-lg">رعاية منزلية</div>
                      </div>
                    </div>
                    <div className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      قيد التنفيذ
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>اليوم - 10:00 صباحاً</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>الرياض - حي النخيل</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4" />
                      <span>أخصائي الرعاية: أحمد محمد</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-50 rounded-xl p-3 text-center">
                    <span className="text-2xl block mb-1">🩺</span>
                    <span className="text-xs text-gray-600">رعاية منزلية</span>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-3 text-center">
                    <span className="text-2xl block mb-1">👴</span>
                    <span className="text-xs text-gray-600">كبار السن</span>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <span className="text-2xl block mb-1">🏃</span>
                    <span className="text-xs text-gray-600">تأهيل حركي</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12">
          <button
            onClick={() => scrollToSection('features')}
            className="text-blue-600 hover:text-blue-700 transition-colors animate-bounce"
          >
            <ChevronDown className="w-8 h-8 mx-auto" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">لماذا تختار Labbaass؟</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نوفر لك أفضل خدمات الرعاية الصحية المنزلية مع فريق محترف ومعتمد
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">فريق معتمد</h3>
              <p className="text-gray-600">
                جميع أخصائيي الرعاية لدينا حاصلون على تراخيص معتمدة وخبرة عملية
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">متاح 24/7</h3>
              <p className="text-gray-600">
                خدماتنا متاحة على مدار الساعة لراحتك وطمأنينتك
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">أسعار شفافة</h3>
              <p className="text-gray-600">
                أسعار واضحة بدون تكاليف خفية مع إمكانية الدفع نقداً
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">دعم فني</h3>
              <p className="text-gray-600">
                فريق دعم فني متاح للرد على استفساراتك في أي وقت
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">خدماتنا الصحية</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من خدمات الرعاية الصحية المنزلية
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">🩺</span>
              </div>
              <h3 className="text-xl text-gray-900 mb-3">رعاية منزلية</h3>
              <p className="text-gray-600 mb-4">
                خدمات رعاية شاملة في منزلك تشمل المتابعة الصحية والرعاية اليومية
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl text-blue-600">200</span>
                <span className="text-gray-600">ر.س / زيارة</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">👴</span>
              </div>
              <h3 className="text-xl text-gray-900 mb-3">رعاية كبار السن</h3>
              <p className="text-gray-600 mb-4">
                رعاية متخصصة لكبار السن مع فريق مدرب على احتياجاتهم الخاصة
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl text-purple-600">250</span>
                <span className="text-gray-600">ر.س / زيارة</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">👶</span>
              </div>
              <h3 className="text-xl text-gray-900 mb-3">رعاية الأطفال</h3>
              <p className="text-gray-600 mb-4">
                رعاية صحية متخصصة للأطفال مع فريق مؤهل في التعامل مع الأطفال
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl text-green-600">220</span>
                <span className="text-gray-600">ر.س / زيارة</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">🏃</span>
              </div>
              <h3 className="text-xl text-gray-900 mb-3">تأهيل حركي</h3>
              <p className="text-gray-600 mb-4">
                جلسات تأهيل حركي في المنزل لاستعادة الحركة والنشاط
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl text-orange-600">180</span>
                <span className="text-gray-600">ر.س / جلسة</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
              <div className="bg-gradient-to-br from-red-100 to-pink-100 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">💉</span>
              </div>
              <h3 className="text-xl text-gray-900 mb-3">عناية أساسية</h3>
              <p className="text-gray-600 mb-4">
                خدمات العناية الأساسية والإجراءات البسيطة في منزلك
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl text-red-600">100</span>
                <span className="text-gray-600">ر.س / خدمة</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all text-white">
              <div className="bg-white/20 rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="text-xl mb-3">خدمات أخرى</h3>
              <p className="text-white/90 mb-4">
                هل تحتاج خدمة أخرى؟ تواصل معنا وسنوفر لك الحل المناسب
              </p>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-blue-600 px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                اتصل بنا
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نفخر بثقة عملائنا وتقديراتهم العالية لخدماتنا
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "خدمة ممتازة جداً! الأخصائية كانت في غاية الاحترافية والتعامل الراقي مع والدي المسن. التطبيق سهل الاستخدام والأسعار مناسبة. أنصح الجميع بتجربة الخدمة."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-blue-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👨</span>
                </div>
                <div>
                  <div className="text-gray-900">محمد العتيبي</div>
                  <div className="text-sm text-gray-600">رعاية كبار السن</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "تجربة رائعة! سرعة في الاستجابة ومهنية عالية في التعامل. الأخصائي ��صل في الوقت المحدد وقدم خدمة متميزة. شكراً لفريق العمل المحترف."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-purple-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👩</span>
                </div>
                <div>
                  <div className="text-gray-900">فاطمة الغامدي</div>
                  <div className="text-sm text-gray-600">رعاية منزلية</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 border border-green-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "أفضل تطبيق للرعاية الصحية المنزلية! الخدمة ممتازة والأسعار واضحة من البداية. جدتي سعيدة جداً بالرعاية التي تتلقاها. جزاكم الله خيراً."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-green-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👨</span>
                </div>
                <div>
                  <div className="text-gray-900">عبدالله المالكي</div>
                  <div className="text-sm text-gray-600">رعاية كبار السن</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "خدمة احترافية وسريعة. طلبت جلسات تأهيل حركي لوالدتي والحمدلله النتائج ممتازة. الأخصائي شرح لنا كل التمارين بوضوح. شكراً لكم."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-orange-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👩</span>
                </div>
                <div>
                  <div className="text-gray-900">نورة القحطاني</div>
                  <div className="text-sm text-gray-600">تأهيل حركي</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "تطبيق رائع وسهل الاستخدام. الحجز سريع والدفع نقدي مريح. الأخصائية التي جاءت كانت لطيفة ومحترمة جداً. تجربة ممتازة بكل المقاييس."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-blue-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👨</span>
                </div>
                <div>
                  <div className="text-gray-900">خالد الشمري</div>
                  <div className="text-sm text-gray-600">عناية أساسية</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "ماشاء الله تبارك الله، خدمة في القمة! طلبت رعاية لطفلي وكانت الأخصائية متمكنة جداً ومتعاونة. سعر مناسب وخدمة راقية. الله يبارك فيكم."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-pink-200 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl">👩</span>
                </div>
                <div>
                  <div className="text-gray-900">سارة الدوسري</div>
                  <div className="text-sm text-gray-600">رعاية الأطفال</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-white mb-4">حمّل التطبيق الآن</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              ابدأ رحلتك مع Labbaass App واحصل على رعاية صحية منزلية بضغطة زر
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3 w-full sm:w-auto justify-center">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-600">متاح على</div>
                <div className="text-lg">Google Play</div>
              </div>
            </button>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl hover:shadow-2xl transition-all flex items-center gap-3 w-full sm:w-auto justify-center">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-600">متاح على</div>
                <div className="text-lg">App Store</div>
              </div>
            </button>
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={onGetStarted}
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full hover:bg-white/30 transition-all border border-white/30"
            >
              أو جرّب النسخة التجريبية الآن
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">مدونة Labbaass</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مقالات تقنية حول تطوير التطبيقات والرعاية الصحية الرقمية
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <a
              href="/blog/react-native-healthcare-apps"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'blog1';
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                <span className="text-6xl">⚛️</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                    تطوير التطبيقات
                  </span>
                  <span className="text-sm text-gray-500">15 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  تطوير تطبيقات الرعاية الصحية باستخدام React
                </h3>
                <p className="text-gray-600 mb-4">
                  دليل شامل لبناء تطبيقات الرعاية الصحية الحديثة باستخدام React وأحدث التقنيات. تعرف على أفضل الممارسات والأدوات...
                </p>
                <div className="flex items-center text-blue-600 gap-2 group-hover:gap-3 transition-all">
                  <span>اقرأ المزيد</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
            <a
              href="/blog/user-experience-healthcare"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'blog2';
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <span className="text-6xl">🎨</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs">
                    تجربة المستخدم
                  </span>
                  <span className="text-sm text-gray-500">12 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  تصميم تجربة مستخدم فعّالة في تطبيقات الصحة
                </h3>
                <p className="text-gray-600 mb-4">
                  كيف نصمم واجهات سهلة وآمنة لتطبيقات الرعاية الصحية؟ نصائح وأفضل الممارسات من خبراء Hoska Dev...
                </p>
                <div className="flex items-center text-purple-600 gap-2 group-hover:gap-3 transition-all">
                  <span>اقرأ المزيد</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
            <a
              href="/blog/secure-healthcare-apps"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'blog3';
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                <span className="text-6xl">🔒</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                    الأمان
                  </span>
                  <span className="text-sm text-gray-500">10 ديسمبر 2024</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  بناء تطبيقات صحية آمنة وموثوقة
                </h3>
                <p className="text-gray-600 mb-4">
                  معايير الأمان والخصوصية في تطبيقات الرعاية الصحية. تعرف على كيفية حماية بيانات المستخدمين وبناء تطبيقات موثوقة...
                </p>
                <div className="flex items-center text-green-600 gap-2 group-hover:gap-3 transition-all">
                  <span>اقرأ المزيد</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">
              لديك سؤال أو استفسار؟ نحن هنا للمساعدة
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">البريد الإلكتروني</h3>
                  <a href="mailto:info@labbaassapp.shop" className="text-blue-600 hover:underline">
                    info@labbaassapp.shop
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">الهاتف</h3>
                  <a href="tel:+966500000000" className="text-green-600 hover:underline" dir="ltr">
                    +966 50 000 0000
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg text-gray-900 mb-1">العنوان</h3>
                  <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-lg text-gray-900 mb-3">تطوير بواسطة</h3>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-blue-600 hover:text-blue-700 transition-colors mb-2"
                >
                  <span className="text-2xl">💻</span>
                  <span className="text-xl">Hoska Dev</span>
                </a>
                <p className="text-sm text-gray-600 mb-3">
                  شركة متخصصة في تطوير التطبيقات والمواقع الإلكترونية
                </p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  زيارة الموقع →
                </a>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">الاسم</label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">الرسالة</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {formSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>تم الإرسال بنجاح!</span>
                  </>
                ) : (
                  <>
                    <span>إرسال الرسالة</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full w-10 h-10 flex items-center justify-center">
                  <span className="text-2xl">🩵</span>
                </div>
                <span className="text-xl">Labbaass App</span>
              </div>
              <p className="text-gray-400 text-sm">
                رعاية صحية منزلية احترافية في متناول يدك
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('features')} className="block text-gray-400 hover:text-white transition-colors text-sm">
                  المزايا
                </button>
                <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-white transition-colors text-sm">
                  الخدمات
                </button>
                <button onClick={() => scrollToSection('testimonials')} className="block text-gray-400 hover:text-white transition-colors text-sm">
                  آراء العملاء
                </button>
                <button onClick={() => scrollToSection('blog')} className="block text-gray-400 hover:text-white transition-colors text-sm">
                  المدونة
                </button>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">الخدمات</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>رعاية منزلية</p>
                <p>رعاية كبار السن</p>
                <p>رعاية الأطفال</p>
                <p>تأهيل حركي</p>
                <p>عناية أساسية</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>info@labbaassapp.shop</p>
                <p dir="ltr">+966 50 000 0000</p>
                <p>الرياض، السعودية</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © 2024 Labbaass App. جميع الحقوق محفوظة
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>تطوير بواسطة</span>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Hoska Dev
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}