interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">
              <strong>آخر تحديث:</strong> 14 ديسمبر 2024
            </p>
            <p className="text-sm text-green-800 mt-2">
              نحن في Labbaass App نلتزم بحماية خصوصيتك وبياناتك الصحية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك الطبية والشخصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>نقطة الانطلاق المفضلة</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تفاصيل الجلسات العلاجية المحجوزة</li>
                <li>الحالة الصحية للمريض</li>
                <li>الأدوية والعلاجات المطلوبة</li>
                <li>سجل الخدمات السابقة</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والجولات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. كيف نستخدم بياناتك</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تنفيذ وإدارة طلبات الخدمات التمريضية</li>
              <li>التواصل معك بشأن مواعيدك والتحديثات الطبية</li>
              <li>تحسين خدماتنا الصحية وتجربة المستخدم</li>
              <li>إرسال نصائح صحية وعروض (يمكنك إلغاء الاشتراك في أي وقت)</li>
              <li>ضمان الأمان والخصوصية الطبية</li>
              <li>الامتثال للمتطلبات القانونية والصحية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. مشاركة البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>الكادر الطبي:</strong> لتنفيذ الخدمات التمريضية المحجوزة</li>
              <li><strong>مقدمي الخدمات:</strong> مثل خدمات الدفع (عند الحاجة)</li>
              <li><strong>الجهات الصحية:</strong> عند الطلب القانوني أو لحماية سلامتك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نتخذ إجراءات أمنية صارمة لحماية بياناتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تشفير البيانات أثناء النقل والتخزين</li>
              <li>التخزين المحلي الآمن في جهازك (localStorage)</li>
              <li>وصول محدود للبيانات الشخصية</li>
              <li>مراجعة دورية لإجراءات الأمان</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>الوصول إلى بياناتك الشخصية وتحديثها</li>
              <li>حذف حسابك وجميع بياناتك</li>
              <li>سحب موافقتك على معالجة البيانات</li>
              <li>تقديم شكوى بشأن كيفية معالجة بياناتك</li>
              <li>إلغاء الاشتراك من الرسائل التسويقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. ملفات تعريف الارتباط (Cookies)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم localStorage لحفظ تفضيلاتك وتسهيل تجربتك. يمكنك مسح هذه البيانات من خلال إعدادات المتصفح أو حذف حسابك من التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. الكادر الطبي الخارجي</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نتعاون مع ممرضين وأخصائيين صحيين معتمدين لتقديم الخدمات. هؤلاء ملتزمون بقوانين الخصوصية الطبية ولا يحق لهم استخدام بياناتك إلا لتنفيذ الخدمة الصحية المتفق عليها.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. الأطفال والقصّر</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا موجهة للأشخاص الذين تبلغ أعمارهم 18 عاماً فما فوق. يمكن طلب خدمات رعاية الأطفال بواسطة أولياء الأمور فقط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. التغييرات على السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> privacy@labbaassapp.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> labbaassapp.shop</p>
            </div>
          </div>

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