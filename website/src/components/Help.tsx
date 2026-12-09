interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🩵</span>
            <h3 className="text-white">هل تحتاج مساعدة؟</h3>
          </div>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك في طلب خدمات الرعاية على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بن��</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                كيف أطلب ممرض منزلي؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب ممرض منزلي من خلال الضغط على زر "احجز ممرض" في الشريط السفلي، ثم اختيار نوع الخدمة (تمريض منزلي، رعاية كبار السن، رعاية الأطفال، علاج طبيعي، أو حقن وضمادات) وملء التفاصيل الطبية والموعد والعنوان.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                ما هي الخدمات الطبية المتوفرة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نوفر 5 خدمات رئيسية: تمريض منزلي شامل (قياس العلامات الحيوية والرعاية اليومية)، رعاية كبار السن (متابعة صحية ومساعدة في الحركة)، رعاية الأطفال (للأطفال المرضى)، علاج طبيعي (جلسات منزلية)، وحقن وضمادات (حقن علاجية وتغيير ضمادات).
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل الكادر التمريضي معتمد؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع الممرضين والممرضات لدينا مؤهلون ومعتمدون من وزارة الصحة السعودية. كما يخضعون لتدريبات دورية لضمان أعلى جودة خدمة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل يمكنني إلغاء أو تعديل الموعد؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء أو تعديل الموعد قبل 6 ساعات من الموعد المحدد دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند تقديم الخدمة. السعر النهائي يشمل ضريبة القيمة المضافة (15%).
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                كم تستغرق الجلسة العلاجية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                مدة الجلسة تختلف حسب نوع الخدمة: حقن وضمادات (1-2 ساعة)، علاج طبيعي (2-3 ساعات)، تمريض منزلي (4-6 ساعات)، رعاية كبار السن والأطفال (حسب الحاجة). سيتم إبلاغك بالمدة المحددة عند تأكيد الحجز.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل السعر يشمل المعدات الطبية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع أسعارنا تشمل المعدات الطبية الأساسية المعقمة. في حالة الحاجة لمعدات خاصة، سيتم إبلاغك بالتكلفة الإضافية مسبقاً.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل الخدمة متوفرة على مدار ال��اعة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، خدماتنا متوفرة 24/7 بما في ذلك أيام العطل والأعياد. لدينا فريق طوارئ متاح دائماً للحالات العاجلة.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-100">
                هل معلوماتي الصحية محمية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                بالطبع، نلتزم بأعلى معايير الخصوصية والسرية الطبية. جميع معلوماتك الصحية محمية ولن يتم مشاركتها مع أي جهة خارجية إلا بإذن منك أو بطلب قانوني.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📧</span>
              </div>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@labbaassapp.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📞</span>
              </div>
              <div>
                <p className="text-gray-600">خدمة العملاء</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">🌐</span>
              </div>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="https://labbaassapp.shop" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-800 hover:underline">
                  labbaassapp.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🕐</span>
            <h3 className="text-gray-800">ساعات العمل</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">جميع الأيام</span>
              <span className="text-gray-800">24 ساعة / 7 أيام</span>
            </div>
            <div className="mt-3 pt-3 border-t border-blue-200">
              <p className="text-xs text-blue-800 text-center">
                خدمة طوارئ متوفرة على مدار الساعة 🚨
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0">
              <span className="text-3xl">🚨</span>
            </div>
            <div>
              <h4 className="text-white mb-1">خدمة الطوارئ</h4>
              <p className="text-sm text-white/90">للحالات العاجلة، اتصل الآن</p>
            </div>
          </div>
          <a href="tel:+966555123456" className="w-full bg-white text-red-700 px-6 py-3 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
            <span>📞</span>
            <span>اتصال طوارئ</span>
          </a>
        </div>
      </div>
    </div>
  );
}