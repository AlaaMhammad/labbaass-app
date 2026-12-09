import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    numberOfPeople: 1,
    sessionDuration: '',
    specialRequests: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'home-nursing' ? 'رعاية منزلية' : 
    serviceType === 'elderly-care' ? 'رعاية كبار السن' : 
    serviceType === 'child-care' ? 'رعاية الأطفال' :
    serviceType === 'physiotherapy' ? 'تأهيل حركي' :
    'عناية أساسية';

  const serviceIcon = 
    serviceType === 'home-nursing' ? '🩺' : 
    serviceType === 'elderly-care' ? '👴' : 
    serviceType === 'child-care' ? '👶' :
    serviceType === 'physiotherapy' ? '🏃' :
    '💉';

  const sessionDurations = 
    serviceType === 'home-nursing' ? ['4 ساعات', '6 ساعات', '8 ساعات', '12 ساعة'] :
    serviceType === 'elderly-care' ? ['6 ساعات', '8 ساعات', '12 ساعة', '24 ساعة'] :
    serviceType === 'child-care' ? ['3 ساعات', '5 ساعات', '8 ساعات', '12 ساعة'] :
    serviceType === 'physiotherapy' ? ['ساعة واحدة', '2 ساعتين', '3 ساعات'] :
    ['ساعة واحدة', '2 ساعتين'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الخدمة ومدة الجلسة
    if (serviceType === 'home-nursing') {
      basePrice = 200;
      if (formData.sessionDuration === '6 ساعات') basePrice = 280;
      if (formData.sessionDuration === '8 ساعات') basePrice = 350;
      if (formData.sessionDuration === '12 ساعة') basePrice = 500;
    } else if (serviceType === 'elderly-care') {
      basePrice = 250;
      if (formData.sessionDuration === '8 ساعات') basePrice = 320;
      if (formData.sessionDuration === '12 ساعة') basePrice = 480;
      if (formData.sessionDuration === '24 ساعة') basePrice = 850;
    } else if (serviceType === 'child-care') {
      basePrice = 180;
      if (formData.sessionDuration === '5 ساعات') basePrice = 250;
      if (formData.sessionDuration === '8 ساعات') basePrice = 350;
      if (formData.sessionDuration === '12 ساعة') basePrice = 500;
    } else if (serviceType === 'physiotherapy') {
      basePrice = 150;
      if (formData.sessionDuration === '2 ساعتين') basePrice = 250;
      if (formData.sessionDuration === '3 ساعات') basePrice = 350;
    } else if (serviceType === 'injections-wounds') {
      basePrice = 100;
      if (formData.sessionDuration === '2 ساعتين') basePrice = 150;
    }
    
    // إضافة ضريبة القيمة المضافة 15%
    const totalPrice = basePrice * 1.15;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  // حساب السعر عند تغيير مدة الجلسة
  useEffect(() => {
    if (formData.sessionDuration) {
      calculatePrice();
    }
  }, [formData.sessionDuration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.sessionDuration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('الرجاء إدخال عدد الأشخاص');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      details: formData.details,
      price: formData.price,
      sessionDuration: formData.sessionDuration,
      numberOfPeople: formData.numberOfPeople,
      specialRequests: formData.specialRequests
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 pt-6 pb-20 px-4 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onCancel}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">طلب خدمة</h2>
        </div>
        <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
          <div className="text-4xl">{serviceIcon}</div>
          <div>
            <h3 className="text-white">{serviceName}</h3>
            <p className="text-sm text-white/90">املأ التفاصيل لإكمال الطلب</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-5">
          {/* Number of People */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">عدد الأشخاص *</label>
            <input
              type="number"
              required
              min="1"
              max="10"
              value={formData.numberOfPeople || ''}
              onChange={(e) => setFormData({ ...formData, numberOfPeople: parseInt(e.target.value) || 0 })}
              placeholder="أدخل عدد الأشخاص"
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Session Duration */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">مدة الجلسة *</label>
            <select
              required
              value={formData.sessionDuration}
              onChange={(e) => setFormData({ ...formData, sessionDuration: e.target.value })}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            >
              <option value="">اختر مدة الجلسة</option>
              {sessionDurations.map((duration) => (
                <option key={duration} value={duration}>{duration}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">العنوان الكامل *</label>
            <textarea
              required
              rows={3}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="الحي، الشارع، رقم المبنى، رقم الشقة"
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none resize-none"
            />
          </div>

          {/* Details */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">تفاصيل إضافية</label>
            <textarea
              rows={2}
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              placeholder="أي معلومات إضافية قد تساعدنا في تقديم خدمة أفضل"
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none resize-none"
            />
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">طلبات خاصة</label>
            <input
              type="text"
              value={formData.specialRequests}
              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
              placeholder="مثال: تفضيل جنس معين، إحضار معدات معينة"
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Price Display */}
          {formData.price > 0 && (
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700">السعر الأساسي</span>
                <span className="text-gray-800">{Math.round(formData.price / 1.15)} ر.س</span>
              </div>
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-gray-600">ضريبة القيمة المضافة (15%)</span>
                <span className="text-gray-700">{Math.round(formData.price - (formData.price / 1.15))} ر.س</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-blue-200">
                <span className="text-gray-800">الإجمالي</span>
                <span className="text-blue-700">{formData.price} ر.س</span>
              </div>
              <p className="text-xs text-gray-600 mt-3 text-center">
                💳 الدفع نقداً عند تقديم الخدمة
              </p>
            </div>
          )}

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <span className="text-xl">ℹ️</span>
              <div>
                <p className="text-sm text-blue-900 mb-2">معلومة هامة:</p>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• سيتم التواصل معك لتأكيد الموعد خلال 30 دقيقة</li>
                  <li>• يمكنك إلغاء أو تعديل الطلب قبل 6 ساعات من الموعد</li>
                  <li>• جميع أخصائيي الرعاية معتمدون من وزارة الصحة</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={!formData.sessionDuration || formData.price === 0}
              className={`flex-1 rounded-xl py-4 transition-all shadow-md ${
                formData.sessionDuration && formData.price > 0
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              تأكيد الطلب
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}