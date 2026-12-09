import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
  onBack: () => void;
}

export function ServiceSelection({ onSelectService, onBack }: ServiceSelectionProps) {
  const services = [
    {
      type: 'home-nursing' as ServiceType,
      name: 'رعاية منزلية',
      icon: '🩺',
      description: 'رعاية صحية شاملة في المنزل',
      price: 'من 200 ر.س',
      gradient: 'from-blue-500 to-cyan-600',
      features: ['قياس العلامات الحيوية', 'إعطاء الأدوية', 'رعاية يومية']
    },
    {
      type: 'elderly-care' as ServiceType,
      name: 'رعاية كبار السن',
      icon: '👴',
      description: 'رعاية خاصة لكبار السن',
      price: 'من 250 ر.س',
      gradient: 'from-purple-500 to-pink-600',
      features: ['متابعة صحية', 'مساعدة في الحركة', 'رعاية شخصية']
    },
    {
      type: 'child-care' as ServiceType,
      name: 'رعاية الأطفال',
      icon: '👶',
      description: 'رعاية صحية للأطفال',
      price: 'من 180 ر.س',
      gradient: 'from-pink-500 to-rose-600',
      features: ['رعاية أطفال', 'قياس الحرارة', 'إعطاء أدوية']
    },
    {
      type: 'physiotherapy' as ServiceType,
      name: 'تأهيل حركي',
      icon: '🏃',
      description: 'جلسات تأهيل حركي منزلية',
      price: 'من 150 ر.س',
      gradient: 'from-green-500 to-teal-600',
      features: ['تمارين حركية', 'إعادة تأهيل', 'تخفيف الألم']
    },
    {
      type: 'injections-wounds' as ServiceType,
      name: 'عناية أساسية',
      icon: '💉',
      description: 'حقن وتغيير ضمادات',
      price: 'من 100 ر.س',
      gradient: 'from-orange-500 to-red-600',
      features: ['حقن وريدية وعضلية', 'تغيير ضمادات', 'تعقيم جروح']
    },
  ];

  return (
    <div className="pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 pt-6 pb-20 px-4 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">اختر الخدمة</h2>
        </div>
        <p className="text-white/90 text-center">اختر نوع الرعاية الصحية المناسبة لك</p>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 -mt-8">
        <div className="space-y-4">
          {services.map((service) => (
            <button
              key={service.type}
              onClick={() => onSelectService(service.type)}
              className="w-full bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all active:scale-98 border border-gray-100 text-right"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`bg-gradient-to-br ${service.gradient} rounded-xl w-16 h-16 flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <span className="text-3xl">{service.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-gray-800 mb-1">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                    <span className="text-sm text-blue-700 whitespace-nowrap mr-2">
                      {service.price}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {service.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div className="text-gray-400 text-xl">
                  ←
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div>
              <h4 className="text-blue-900 mb-2">معلومة هامة</h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                جميع أخصائيي الرعاية لدينا مؤهلون ومعتمدون من وزارة الصحة. نوفر خدمة على مدار الساعة لضمان راحتك وصحتك.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="mt-4 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center">
              <span className="text-2xl">📞</span>
            </div>
            <div>
              <h4 className="text-white mb-1">تحتاج مساعدة؟</h4>
              <p className="text-sm text-white/90">فريق الدعم متوفر على مدار الساعة</p>
            </div>
          </div>
          <button className="w-full bg-white text-green-700 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors">
            اتصل بنا الآن
          </button>
        </div>
      </div>
    </div>
  );
}
