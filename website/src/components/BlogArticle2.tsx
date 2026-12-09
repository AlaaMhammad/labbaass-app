import { ArrowRight, Calendar, User, Share2, ExternalLink } from 'lucide-react';

interface BlogArticle2Props {
  onBack: () => void;
}

export function BlogArticle2({ onBack }: BlogArticle2Props) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 py-6 px-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-purple-100 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة للمدونة</span>
          </button>
          <button className="text-white hover:text-purple-100 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Article Header */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm">
              تجربة المستخدم
            </span>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">12 ديسمبر 2024</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <User className="w-4 h-4" />
              <span className="text-sm">فريق Hoska Dev</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6 leading-tight">
            تصميم تجربة مستخدم فعّالة في تطبيقات الرعاية الصحية: دليل Hoska Dev الشامل
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            كيف نصمم واجهات سهلة، آمنة، وجذابة لتطبيقات الرعاية الصحية؟ خبرات عملية من Hoska Dev في بناء تطبيقات صحية ناجحة
          </p>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          {/* Hero Image Placeholder */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl h-64 md:h-96 flex items-center justify-center mb-12">
            <span className="text-8xl">🎨</span>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">المقدمة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              في عالم التطبيقات الصحية، تجربة المستخدم ليست مجرد تفصيل جمالي، بل هي عامل حاسم في نجاح التطبيق أو فشله. تخيل مريضاً يحتاج إلى حجز موعد طبي عاجل ولكنه يواجه واجهة معقدة ومربكة - النتيجة؟ إحباط، تخلي عن التطبيق، وربما تأخر في الحصول على الرعاية اللازمة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، ندرك أهمية التصميم المتمحور حول المستخدم، خاصة في المجال الصحي الحساس. عملنا على تطوير العديد من التطبيقات الصحية، بما في ذلك Labbaass App، علمنا أن التصميم الجيد يمكن أن يحدث فرقاً كبيراً في حياة الناس.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا المقال هو خلاصة خبرتنا في تصميم تجربة مستخدم فعالة لتطبيقات الرعاية الصحية. سنشارك أفضل الممارسات، التحديات الشائعة، والحلول العملية التي طبقناها في مشاريعنا الناجحة.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">فهم جمهورك: من هم مستخدمو التطبيقات الصحية؟</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              قبل البدء في التصميم، يجب أن نفهم من سيستخدم التطبيق. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نبدأ كل مشروع بدراسة شاملة للمستخدمين المستهدفين.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">الفئات العمرية المختلفة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              تطبيقات الرعاية الصحية تستقطب فئات عمرية متنوعة، كل منها لها احتياجات خاصة:
            </p>
            
            <h4 className="text-lg text-gray-800 mb-3 mt-6"><strong>كبار السن (60+ سنة)</strong></h4>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>يفضلون واجهات بسيطة بدون تعقيدات</li>
              <li>يحتاجون إلى خطوط كبيرة وواضحة (18px كحد أدنى)</li>
              <li>يواجهون صعوبة مع الإيماءات المعقدة (Complex Gestures)</li>
              <li>يقدّرون الرسائل التوضيحية والإرشادات</li>
              <li>غالباً ما يستخدمون الأجهزة اللوحية أكثر من الهواتف</li>
            </ul>

            <h4 className="text-lg text-gray-800 mb-3 mt-6"><strong>الفئة العمرية المتوسطة (30-60 سنة)</strong></h4>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>يبحثون عن توازن بين البساطة والوظائف المتقدمة</li>
              <li>يهتمون بالكفاءة وسرعة إنجاز المهام</li>
              <li>يقدّرون التصميم الاحترافي</li>
              <li>يستخدمون التطبيق لأنفسهم ولأفراد عائلاتهم</li>
            </ul>

            <h4 className="text-lg text-gray-800 mb-3 mt-6"><strong>الشباب (18-30 سنة)</strong></h4>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>يتوقعون واجهة حديثة وجذابة</li>
              <li>يفضلون الأنيميشن والتفاعلات السلسة</li>
              <li>يرغبون في مشاركة التجربة على وسائل التواصل</li>
              <li>حساسون للسرعة والأداء</li>
            </ul>

            <p className="text-gray-700 leading-relaxed mb-4 mt-6">
              في تطبيق Labbaass App، صممنا واجهة تلبي احتياجات جميع هذه الفئات. استخدمنا خطوطاً واضحة، ألواناً عالية التباين، وتدفقاً مبسطاً يسهل على الجميع استخدامه.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">مبادئ التصميم الأساسية في التطبيقات الصحية</h2>
            
            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">1. البساطة والوضوح</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              "البساطة هي أعلى درجات التطور" - هذا المبدأ ينطبق بشكل خاص على التطبيقات الصحية. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نتبع قاعدة "نقرة واحدة = مهمة واحدة".
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>استخدام تسميات واضحة للأزرار (مثل "احجز الآن" بدلاً من "التالي")</li>
              <li>تجنب الخيارات الزائدة التي تشتت المستخدم</li>
              <li>استخدام الأيقونات العالمية المفهومة</li>
              <li>توفير مسار واضح لكل عملية</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">2. الألوان والتباين</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              اختيار الألوان في التطبيقات الصحية ليس قراراً عشوائياً. كل لون يحمل معنى نفسياً:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>الأزرق والسماوي:</strong> يوحي بالثقة، الأمان، والاحترافية (مثل ما استخدمنا في Labbaass App)</li>
              <li><strong>الأخضر:</strong> يرمز للصحة، الطمأنينة، والنمو</li>
              <li><strong>الأبيض:</strong> النظافة والوضوح</li>
              <li><strong>تجنب الأحمر:</strong> إلا للتنبيهات المهمة (قد يثير القلق)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              التباين العالي بين النص والخلفية ضروري لسهولة القراءة، خاصة لكبار السن. نضمن نسبة تباين لا تقل عن 4.5:1 حسب معايير WCAG.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">3. التسلسل الهرمي المرئي</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              التسلسل الهرمي يوجه عين المستخدم إلى المعلومات الأهم أولاً:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>العناوين الكبيرة للمعلومات الرئيسية</li>
              <li>النصوص المتوسطة للتفاصيل</li>
              <li>النصوص الصغيرة للمعلومات الثانوية</li>
              <li>استخدام الألوان البارزة للأزرار الرئيسية (Call-to-Action)</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">4. الاتساق في التصميم</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              الاتساق يبني الثقة ويسهل التعلم. في مشاريعنا بـ <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نستخدم:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>نظام تصميم موحد (Design System) لجميع الصفحات</li>
              <li>نفس نمط الأزرار في كل مكان</li>
              <li>موقع ثابت لعناصر التنقل</li>
              <li>ألوان متسقة للحالات المختلفة (نجاح، خطأ، تحذير)</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">تجربة الحجز: قلب التطبيق</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تجربة الحجز هي أهم جزء في تطبيق الرعاية الصحية. يجب أن تكون سريعة، واضحة، وخالية من الأخطاء. دعنا نستعرض كيف صممنا تجربة حجز مثالية في Labbaass App.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">التدفق المتدرج (Progressive Disclosure)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              بدلاً من عرض نموذج طويل مخيف، نستخدم نهج "خطوة بخطوة":
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>الخطوة 1:</strong> اختيار نوع الخدمة بصور وأيقونات واضحة</li>
              <li><strong>الخطوة 2:</strong> تحديد التفاصيل (عدد الأشخاص، المدة)</li>
              <li><strong>الخطوة 3:</strong> اختيار التاريخ والوقت بتقويم بصري</li>
              <li><strong>الخطوة 4:</strong> إدخال العنوان مع خيار الموقع الحالي</li>
              <li><strong>الخطوة 5:</strong> مراجعة وتأكيد</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              كل خطوة تعرض مؤشر تقدم واضح، لذا يعرف المستخدم دائماً أين هو وكم تبقى. هذا النهج يقلل من معدل التخلي عن العملية بنسبة تصل إلى 40% حسب دراساتنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">التحقق الفوري من البيانات</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              لا أحد يحب ملء نموذج طويل ثم اكتشاف خطأ في البداية. نحن نتحقق من البيانات أثناء الكتابة:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>رسائل خطأ واضحة بجانب الحقل مباشرة</li>
              <li>علامات صح خضراء للحقول الصحيحة</li>
              <li>اقتراحات تلقائية للعناوين</li>
              <li>تنسيق تلقائي لأرقام الهواتف</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">الشفافية في التكلفة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              المفاجآت في السعر تقتل الثقة. في Labbaass App:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>نعرض السعر المبدئي منذ البداية</li>
              <li>نحدّث السعر تلقائياً مع كل تغيير</li>
              <li>نفصّل التكاليف (سعر الخدمة + ضريبة القيمة المضافة)</li>
              <li>نستخدم رسوم بيانية بصرية لوضوح أكبر</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">إمكانية الوصول (Accessibility)</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              التطبيقات الصحية يجب أن تكون متاحة للجميع، بما في ذلك الأشخاص ذوي الإعاقة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، إمكانية الوصول ليست اختيارية، بل معيار أساسي.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">دعم قارئات الشاشة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              للمستخدمين ضعاف البصر:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>إضافة تسميات ARIA لجميع العناصر التفاعلية</li>
              <li>ترتيب منطقي للعناصر باستخدام Tab Navigation</li>
              <li>أوصاف نصية بديلة لجميع الصور والأيقونات</li>
              <li>تنبيهات صوتية للرسائل المهمة</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">التحكم بحجم النص</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              السماح للمستخدمين بتكبير النص دون كسر التصميم. نستخدم وحدات نسبية (rem, em) بدلاً من البكسلات الثابتة.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">دعم الوضع الليلي (Dark Mode)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              يقلل من إجهاد العين، خاصة للاستخدام الليلي. وفرنا وضعاً داكناً متوازناً في جميع شاشات التطبيق.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">التفاعلات والأنيميشن</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأنيميشن ليست للزينة فقط، بل وسيلة لتحسين فهم المستخدم لما يحدث في التطبيق.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">الأنيميشن الوظيفية</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>تحولات الصفحات:</strong> انزلاق سلس بين الشاشات (300ms)</li>
              <li><strong>تحميل البيانات:</strong> مؤشرات تحميل هيكلية (Skeleton Screens) بدلاً من الدوائر الدوارة المملة</li>
              <li><strong>التغذية الراجعة:</strong> اهتزاز خفيف عند الخطأ، نبضة عند النجاح</li>
              <li><strong>الانتقالات:</strong> تلاشي ناعم للعناصر الجديدة</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نستخدم مكتبة Motion (Framer Motion سابقاً) لإنشاء تفاعلات سلسة وطبيعية دون التأثير على الأداء.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">حالات الفراغ (Empty States)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              ماذا يحدث عندما لا توجد بيانات؟ بدلاً من شاشة فارغة محبطة:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>نعرض رسالة إيجابية مع رسم توضيحي</li>
              <li>نقترح إجراءات واضحة (مثل "احجز خدمتك الأولى")</li>
              <li>نوضح فوائد استخدام الميزة</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">بناء الثقة من خلال التصميم</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              في المجال الصحي، الثقة هي كل شيء. التصميم يلعب دوراً محورياً في بنائها.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">عرض المصداقية</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>آراء العملاء:</strong> تقييمات حقيقية مع الأسماء والصور</li>
              <li><strong>الشهادات والاعتمادات:</strong> عرضها بوضوح (بدون مبالغة)</li>
              <li><strong>الشفافية:</strong> سياسة خصوصية واضحة وسهلة القراءة</li>
              <li><strong>معلومات الاتصال:</strong> بيانات حقيقية وواضحة</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">الأمان المرئي</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              نستخدم إشارات بصرية للأمان:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>أيقونة القفل عند إدخال البيانات الحساسة</li>
              <li>رسائل تأكيد واضحة بعد كل إجراء مهم</li>
              <li>تنبيهات واضحة قبل الإجراءات الحرجة (مثل الإلغاء)</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">الاختبار والتحسين المستمر</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              التصميم الجيد لا يتوقف عند الإطلاق. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نتبع نهج التحسين المستمر:
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">اختبارات المستخدم</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>A/B Testing:</strong> اختبار نسختين مختلفتين لمعرفة الأفضل</li>
              <li><strong>اختبارات قابلية الاستخدام:</strong> مراقبة مستخدمين حقيقيين أثناء استخدام التطبيق</li>
              <li><strong>استطلاعات الرضا:</strong> سؤال المستخدمين مباشرة عن تجربتهم</li>
              <li><strong>تحليل البيانات:</strong> دراسة سلوك المستخدمين داخل التطبيق</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">المقاييس المهمة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              نقيس نجاح التصميم بـ:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>معدل الإنجاز:</strong> كم مستخدم أتم عملية الحجز؟</li>
              <li><strong>الوقت المستغرق:</strong> كم يستغرق إتمام المهمة؟</li>
              <li><strong>معدل الخطأ:</strong> كم خطأ يرتكب المستخدمون؟</li>
              <li><strong>معدل العودة:</strong> كم مستخدم يعود لاستخدام التطبيق؟</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">التحديثات المدروسة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              التحديثات الكبيرة قد تربك المستخدمين. نتبع نهج التحديثات التدريجية:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>نشر التحديثات لمجموعة صغيرة أولاً</li>
              <li>جمع التعليقات والملاحظات</li>
              <li>تعديل وتحسين بناءً على البيانات</li>
              <li>نشر كامل بعد التأكد من النجاح</li>
            </ul>
          </section>

          {/* Section 8 */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">دراسة حالة: Labbaass App</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              دعونا نستعرض كيف طبقنا كل هذه المبادئ في تطبيق Labbaass App الذي طورناه في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>.
            </p>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">التحديات</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>جمهور متنوع (من الشباب إلى كبار السن)</li>
              <li>حاجة لواجهة بسيطة لكن وظيفية</li>
              <li>ضرورة بناء الثقة في خدمات الرعاية الصحية المنزلية</li>
              <li>متطلبات الأمان والخصوصية</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">الحلول المطبقة</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li><strong>نظام ألوان مهدئ:</strong> أزرق وسماوي للثقة والاحترافية</li>
              <li><strong>خطوط كبيرة:</strong> 16px كحد أدنى للنص الأساسي</li>
              <li><strong>أيقونات واضحة:</strong> إيموجي ورموز عالمية سهلة الفهم</li>
              <li><strong>تدفق بسيط:</strong> 5 خطوات واضحة للحجز</li>
              <li><strong>شفافية السعر:</strong> حساب فوري ومفصل</li>
              <li><strong>آراء حقيقية:</strong> تقييمات من مستخدمين فعليين</li>
            </ul>

            <h3 className="text-xl md:text-2xl text-gray-800 mb-4 mt-8">النتائج</h3>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 mr-4">
              <li>معدل إن��از حجز: 87% (مقارنة بمتوسط الصناعة 65%)</li>
              <li>وقت الحجز: أقل من دقيقتين</li>
              <li>تقييم التطبيق: 4.9/5 نجوم</li>
              <li>معدل العودة: 73% من المستخدمين يحجزون مرة أخرى</li>
            </ul>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تصميم تجربة مستخدم فعالة في تطبيقات الرعاية الصحية يتطلب توازناً دقيقاً بين البساطة، الوظائفية، والأمان. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a>، نضع المستخدم في قلب كل قرار تصميمي نتخذه.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              من خلال فهم عميق لاحتياجات المستخدمين، تطبيق مبادئ التصميم الأساسية، والاختبار المستمر، نستطيع بناء تطبيقات صحية لا تخدم الغرض فحسب، بل تحسن حياة الناس فعلاً.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              تطبيق Labbaass App هو شهادة على التزامنا بالتميز في تجربة المستخدم. وإذا كنت تخطط لبناء تطبيق صحي أو أي منتج رقمي آخر، فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a> جاهز لتحويل رؤيتك إلى واقع.
            </p>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 mt-8">
              <h3 className="text-xl text-gray-900 mb-4">هل تحتاج مساعدة في تصميم تطبيقك؟</h3>
              <p className="text-gray-700 mb-6">
                فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a> يقدم خدمات تصميم UX/UI احترافية تركز على المستخدم وتحقق أهداف عملك.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
                >
                  <span>استشارة مجانية</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://hoskadev.com/#portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-full hover:shadow-lg transition-all border-2 border-purple-600"
                >
                  <span>شاهد أعمالنا</span>
                </a>
              </div>
            </div>
          </section>

          {/* Author Info */}
          <div className="bg-gray-50 rounded-2xl p-6 mt-12 border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center">
                <span className="text-3xl">🎨</span>
              </div>
              <div>
                <h3 className="text-xl text-gray-900">فريق التصميم - Hoska Dev</h3>
                <p className="text-gray-600">خبراء تصميم تجربة المستخدم</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Hoska Dev</a> متخصصة في تصميم وتطوير تطبيقات ومواقع ذات تجربة مستخدم استثنائية. نجمع بين الجمال والوظائفية لخلق منتجات رقمية تحبها الناس وتحقق نتائج الأعمال.
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:underline flex items-center gap-2"
            >
              <span>تواصل مع فريق التصميم</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
