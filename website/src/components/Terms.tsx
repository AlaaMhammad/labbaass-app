interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 pt-6 pb-16 px-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">شروط الاستخدام</h2>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-8 pb-24">
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
          {/* Intro */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">📋</span>
              <h3 className="text-gray-800">مقدمة</h3>
            </div>
            <p className="text-sm text-blue-900 leading-relaxed">
              آخر تحديث: 14 ديسمبر 2024
            </p>
            <p className="text-sm text-blue-800 mt-2">
              مرحباً بك في Labbaass App. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية المتعلقة بخدمات التمريض المنزلي.
            </p>
          </div>

          {/* Section 1 */}
          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق Labbaass App، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق. استخدامك المستمر يعني موافقتك الكاملة.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Labbaass App هو تطبيق لطلب خدمات التمريض المنزلي في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>خدمات التمريض المنزلي الشاملة (قياس العلامات الحيوية، إعطاء الأدوية، الرعاية اليومية)</li>
              <li>رعاية كبار السن (متابعة صحية، مساعدة في الحركة، رعاية شخصية)</li>
              <li>رعاية الأطفال المرضى (مراقبة الحالة، إعطاء أدوية، قياس الحرارة)</li>
              <li>جلسات العلاج الطبيعي المنزلية (تمارين علاجية، إعادة تأهيل)</li>
              <li>خدمات الحقن والضمادات (حقن وريدية وعضلية، تغيير ضمادات، تعقيم جروح)</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h3 className="text-gray-800 mb-3">3. شروط استخدام الخدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لاستخدام خدماتنا، يجب عليك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2 mr-4">
              <li>أن يكون عمرك 18 عاماً أو أكثر</li>
              <li>تقديم معلومات صحيحة ودقيقة عن الحالة الصحية للمريض</li>
              <li>التواجد في مناطق الخدمة المحددة داخل المملكة</li>
              <li>الامتثال لتعليمات الكادر التمريضي</li>
              <li>توفير بيئة مناسبة وآمنة للخدمة الطبية</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والإلغاء</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong>سياسة الحجز:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2 mr-4">
              <li>يجب حجز الخدمة قبل الموعد المطلوب بـ 6 ساعات على الأقل</li>
              <li>للحالات الطارئة، نوفر خدمة سريعة خلال ساعتين</li>
              <li>يتم تأكيد الحجز عبر التطبيق والرسائل النصية</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mb-2 mt-3">
              <strong>سياسة الإلغاء:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2 mr-4">
              <li>يمكن إلغاء الحجز مجاناً قبل 6 ساعات من الموعد</li>
              <li>الإلغاء خلال 6 ساعات من الموعد يستوجب دفع 50% من قيمة الخدمة</li>
              <li>الإلغاء خلال ساعة من الموعد أو عدم الحضور يستوجب دفع 100% من القيمة</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div>
            <h3 className="text-gray-800 mb-3">5. الأسعار والدفع</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              جميع الأسعار معروضة بالريال السعودي وتشمل ضريبة القيمة المضافة (15%). طريقة الدفع الحالية هي الدفع النقدي عند تقديم الخدمة. نحتفظ بالحق في تعديل الأسعار مع إشعار مسبق.
            </p>
          </div>

          {/* Section 6 */}
          <div>
            <h3 className="text-gray-800 mb-3">6. الكادر التمريضي</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع ممرضينا وممرضاتنا مؤهلون ومرخصون من وزارة الصحة السعودية. نضمن التزامهم بأعلى معايير الجودة والأخلاقيات المهنية والسرية الطبية. في حال وجود أي شكوى، يرجى التواصل معنا فوراً.
            </p>
          </div>

          {/* Section 7 */}
          <div>
            <h3 className="text-gray-800 mb-3">7. المسؤولية والضمان</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نلتزم بتقديم خدمات عالية الجودة، ولكن:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2 mr-4">
              <li>لا نتحمل مسؤولية تشخيص الحالات الطبية (يجب استشارة طبيب مختص)</li>
              <li>خدماتنا تكميلية ولا تغني عن الرعاية الطبية المتخصصة</li>
              <li>يجب إبلاغنا بأي حساسية أو أمراض مزمنة قبل الخدمة</li>
              <li>نحن مؤمنون ضد المسؤولية الطبية حسب القوانين السعودية</li>
            </ul>
          </div>

          {/* Section 8 */}
          <div>
            <h3 className="text-gray-800 mb-3">8. الخصوصية والسرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بالحفاظ التام على خصوصية معلوماتك الصحية والشخصية. لن يتم مشاركة أي معلومات مع أطراف ثالثة إلا بموافقتك أو بطلب قانوني. راجع سياسة الخصوصية لمزيد من التفاصيل.
            </p>
          </div>

          {/* Section 9 */}
          <div>
            <h3 className="text-gray-800 mb-3">9. السلوك المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يُمنع منعاً باتاً:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2 mr-4">
              <li>التحرش أو سوء المعاملة للكادر التمريضي</li>
              <li>تقديم معلومات صحية مضللة أو خاطئة</li>
              <li>طلب خدمات غير طبية من الكادر</li>
              <li>استخدام التطبيق بطرق احتيالية</li>
            </ul>
            <p className="text-sm text-gray-600 mt-2">
              أي انتهاك لهذه القواعد يؤدي لإيقاف الحساب فوراً واتخاذ الإجراءات القانونية.
            </p>
          </div>

          {/* Section 10 */}
          <div>
            <h3 className="text-gray-800 mb-3">10. حالات الطوارئ</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا ليست بديلاً عن خدمات الطوارئ الطبية. في حالات الطوارئ الحرجة (نوبات قلبية، حوادث خطيرة، نزيف حاد)، يجب الاتصال بـ 997 (الهلال الأحمر) فوراً.
            </p>
          </div>

          {/* Section 11 */}
          <div>
            <h3 className="text-gray-800 mb-3">11. حقوق الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع محتويات التطبيق (شعار، تصميم، نصوص، صور) محمية بحقوق الملكية الفكرية. لا يجوز نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          {/* Section 12 */}
          <div>
            <h3 className="text-gray-800 mb-3">12. تعديل الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك عليها.
            </p>
          </div>

          {/* Section 13 */}
          <div>
            <h3 className="text-gray-800 mb-3">13. إنهاء الخدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              يمكننا إيقاف أو إنهاء حسابك في حال مخالفة هذه الشروط أو سوء استخدام الخدمة. يمكنك حذف حسابك في أي وقت من إعدادات التطبيق.
            </p>
          </div>

          {/* Section 14 */}
          <div>
            <h3 className="text-gray-800 mb-3">14. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط للقوانين المعمول بها في المملكة العربية السعودية. أي نزاع يُحل ودياً أو عبر المحاكم السعودية المختصة.
            </p>
          </div>

          {/* Section 15 */}
          <div>
            <h3 className="text-gray-800 mb-3">15. معلومات الاتصال</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              لأي استفسارات حول هذه الشروط، يمكنك التواصل معنا:
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@labbaassapp.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> labbaassapp.shop</p>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Labbaass App - جميع الحقوق محفوظة © 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
