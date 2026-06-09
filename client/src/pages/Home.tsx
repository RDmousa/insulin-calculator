import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  // TDD Calculator
  const [tddWeight, setTddWeight] = useState<number | string>('');
  const [tddMethod, setTddMethod] = useState<'standard' | 'manual'>('standard');
  const [tddManualDose, setTddManualDose] = useState<number | string>('');

  // ICR Calculator
  const [icrRule, setIcrRule] = useState<500 | 450 | 350>(500);
  const [icrCarbs, setIcrCarbs] = useState<number | string>('');

  // Carb Coverage Calculator
  const [carbsCoverage, setCarbsCoverage] = useState<number | string>('');
  const [icrValue, setIcrValue] = useState<number | string>('');

  // ISF Calculator
  const [isfRule, setIsfRule] = useState<1500 | 1800>(1500);
  const [isfCurrentSugar, setIsfCurrentSugar] = useState<number | string>('');
  const [isfTargetSugar, setIsfTargetSugar] = useState<number | string>('');

  // Correction Calculator
  const [correctionCurrentSugar, setCorrectionCurrentSugar] = useState<number | string>('');
  const [correctionTargetSugar, setCorrectionTargetSugar] = useState<number | string>('');
  const [correctionIsf, setCorrectionIsf] = useState<number | string>('');

  // Calculations
  const calculateTDD = () => {
    if (tddMethod === 'standard' && tddWeight) {
      return (Number(tddWeight) * 0.5).toFixed(1);
    }
    return tddManualDose ? Number(tddManualDose).toFixed(1) : '0.0';
  };

  const calculateICR = () => {
    if (icrCarbs) {
      const divisor = icrRule / 100;
      return (Number(icrCarbs) / divisor).toFixed(1);
    }
    return '0.0';
  };

  const calculateCarbCoverage = () => {
    if (carbsCoverage && icrValue) {
      return (Number(carbsCoverage) / Number(icrValue)).toFixed(1);
    }
    return '0.0';
  };

  const calculateISF = () => {
    if (isfCurrentSugar && isfTargetSugar) {
      const diff = Number(isfCurrentSugar) - Number(isfTargetSugar);
      return (diff / isfRule).toFixed(1);
    }
    return '0.0';
  };

  const calculateCorrection = () => {
    if (correctionCurrentSugar && correctionTargetSugar && correctionIsf) {
      const diff = Number(correctionCurrentSugar) - Number(correctionTargetSugar);
      return (diff / Number(correctionIsf)).toFixed(1);
    }
    return '0.0';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-3">
            حاسبة الأنسولين والكاربوهيدرات
          </h1>
          <p className="text-lg text-emerald-700">
            أداة طبية متقدمة لحساب جرعات الأنسولين والكاربوهيدرات
          </p>
          <p className="text-sm text-gray-600 mt-4">
            ⚕️ هذه الأداة للاستخدام الطبي المتخصص فقط · جميع الحسابات تقريبية وتستلزم مراجعة الطبيب المختص
          </p>
        </div>

        {/* Calculators */}
        <Tabs defaultValue="tdd" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 bg-white shadow-sm">
            <TabsTrigger value="tdd" className="text-xs md:text-sm">الجرعة الإجمالية</TabsTrigger>
            <TabsTrigger value="icr" className="text-xs md:text-sm">نسبة الكاربوهيدرات</TabsTrigger>
            <TabsTrigger value="carb" className="text-xs md:text-sm">تغطية الكاربوهيدرات</TabsTrigger>
            <TabsTrigger value="isf" className="text-xs md:text-sm">حساسية الأنسولين</TabsTrigger>
            <TabsTrigger value="correction" className="text-xs md:text-sm">جرعة التصحيح</TabsTrigger>
          </TabsList>

          {/* TDD Calculator */}
          <TabsContent value="tdd">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">
                      حاسبة الجرعة اليومية (TDD)
                    </h2>
                    <p className="text-gray-600">
                      حساب إجمالي الجرعة اليومية من الأنسولين بناءً على وزن الجسم
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-semibold mb-3 block">اختر طريقة الحساب</Label>
                      <div className="flex gap-3">
                        <Button
                          variant={tddMethod === 'standard' ? 'default' : 'outline'}
                          onClick={() => setTddMethod('standard')}
                          className="flex-1"
                        >
                          المعادلة القياسية (0.5 وحدة/كغ)
                        </Button>
                        <Button
                          variant={tddMethod === 'manual' ? 'default' : 'outline'}
                          onClick={() => setTddMethod('manual')}
                          className="flex-1"
                        >
                          إدخال يدوي
                        </Button>
                      </div>
                    </div>

                    {tddMethod === 'standard' ? (
                      <div>
                        <Label htmlFor="tdd-weight">وزن الجسم (كغ)</Label>
                        <Input
                          id="tdd-weight"
                          type="number"
                          placeholder="أدخل وزنك بالكيلوغرام"
                          value={tddWeight}
                          onChange={(e) => setTddWeight(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    ) : (
                      <div>
                        <Label htmlFor="tdd-manual">الجرعة اليومية الإجمالية (وحدة)</Label>
                        <Input
                          id="tdd-manual"
                          type="number"
                          placeholder="أدخل الجرعة"
                          value={tddManualDose}
                          onChange={(e) => setTddManualDose(e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    )}

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6">
                      <p className="text-gray-600 text-sm mb-2">الجرعة اليومية الإجمالية</p>
                      <p className="text-4xl font-bold text-emerald-900">{calculateTDD()}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        {tddMethod === 'standard' && tddWeight
                          ? `الجرعة = ${tddWeight} × 0.5`
                          : 'هذه الجرعة توزع على 3 حقن يومية (قبل الوجبات الثلاث)'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ICR Calculator */}
          <TabsContent value="icr">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">
                      حاسبة نسبة الأنسولين للكاربوهيدرات (ICR)
                    </h2>
                    <p className="text-gray-600">
                      حساب كمية الأنسولين المطلوبة لتغطية الكاربوهيدرات
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-semibold mb-3 block">اختر القاعدة</Label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <Button
                          variant={icrRule === 500 ? 'default' : 'outline'}
                          onClick={() => setIcrRule(500)}
                        >
                          قاعدة 500
                        </Button>
                        <Button
                          variant={icrRule === 450 ? 'default' : 'outline'}
                          onClick={() => setIcrRule(450)}
                        >
                          قاعدة 450
                        </Button>
                        <Button
                          variant={icrRule === 350 ? 'default' : 'outline'}
                          onClick={() => setIcrRule(350)}
                        >
                          قاعدة 350
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="icr-carbs">كمية الكاربوهيدرات (غرام)</Label>
                      <Input
                        id="icr-carbs"
                        type="number"
                        placeholder="أدخل كمية الكاربوهيدرات"
                        value={icrCarbs}
                        onChange={(e) => setIcrCarbs(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6">
                      <p className="text-gray-600 text-sm mb-2">جرعة الأنسولين</p>
                      <p className="text-4xl font-bold text-emerald-900">{calculateICR()}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        الجرعة = الكاربوهيدرات ÷ {icrRule / 100}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Carb Coverage Calculator */}
          <TabsContent value="carb">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">
                      حاسبة جرعة تغطية الكاربوهيدرات
                    </h2>
                    <p className="text-gray-600">
                      حساب جرعة الأنسولين لتغطية الكاربوهيدرات في الوجبة
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="carb-coverage">الكاربوهيدرات (غرام)</Label>
                      <Input
                        id="carb-coverage"
                        type="number"
                        placeholder="أدخل الكاربوهيدرات"
                        value={carbsCoverage}
                        onChange={(e) => setCarbsCoverage(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="icr-value">نسبة الأنسولين للكاربوهيدرات (ICR)</Label>
                      <Input
                        id="icr-value"
                        type="number"
                        placeholder="أدخل ICR (مثال: 10)"
                        value={icrValue}
                        onChange={(e) => setIcrValue(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6">
                      <p className="text-gray-600 text-sm mb-2">جرعة التغطية</p>
                      <p className="text-4xl font-bold text-emerald-900">{calculateCarbCoverage()}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        الجرعة = الكاربوهيدرات ÷ ICR
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ISF Calculator */}
          <TabsContent value="isf">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">
                      حاسبة حساسية الأنسولين (ISF)
                    </h2>
                    <p className="text-gray-600">
                      حساب تأثير وحدة الأنسولين على مستوى السكر في الدم
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-semibold mb-3 block">اختر القاعدة</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <Button
                          variant={isfRule === 1500 ? 'default' : 'outline'}
                          onClick={() => setIsfRule(1500)}
                        >
                          قاعدة 1500
                        </Button>
                        <Button
                          variant={isfRule === 1800 ? 'default' : 'outline'}
                          onClick={() => setIsfRule(1800)}
                        >
                          قاعدة 1800
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="isf-current">السكر الحالي (ملغ/ديسيلتر)</Label>
                      <Input
                        id="isf-current"
                        type="number"
                        placeholder="أدخل السكر الحالي"
                        value={isfCurrentSugar}
                        onChange={(e) => setIsfCurrentSugar(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="isf-target">السكر المستهدف (ملغ/ديسيلتر)</Label>
                      <Input
                        id="isf-target"
                        type="number"
                        placeholder="أدخل السكر المستهدف"
                        value={isfTargetSugar}
                        onChange={(e) => setIsfTargetSugar(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6">
                      <p className="text-gray-600 text-sm mb-2">جرعة الأنسولين</p>
                      <p className="text-4xl font-bold text-emerald-900">{calculateISF()}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        الجرعة = (السكر الحالي - السكر المستهدف) ÷ {isfRule}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Correction Calculator */}
          <TabsContent value="correction">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 mb-2">
                      حاسبة جرعة التصحيح
                    </h2>
                    <p className="text-gray-600">
                      حساب جرعة الأنسولين لتصحيح ارتفاع السكر
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="correction-current">السكر الحالي (ملغ/ديسيلتر)</Label>
                      <Input
                        id="correction-current"
                        type="number"
                        placeholder="أدخل السكر الحالي"
                        value={correctionCurrentSugar}
                        onChange={(e) => setCorrectionCurrentSugar(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="correction-target">السكر المستهدف (ملغ/ديسيلتر)</Label>
                      <Input
                        id="correction-target"
                        type="number"
                        placeholder="أدخل السكر المستهدف"
                        value={correctionTargetSugar}
                        onChange={(e) => setCorrectionTargetSugar(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="correction-isf">حساسية الأنسولين (ISF)</Label>
                      <Input
                        id="correction-isf"
                        type="number"
                        placeholder="أدخل ISF"
                        value={correctionIsf}
                        onChange={(e) => setCorrectionIsf(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6">
                      <p className="text-gray-600 text-sm mb-2">جرعة التصحيح</p>
                      <p className="text-4xl font-bold text-emerald-900">{calculateCorrection()}</p>
                      <p className="text-xs text-gray-500 mt-3">
                        الجرعة = (السكر الحالي - السكر المستهدف) ÷ ISF
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-600 bg-white rounded-lg p-6 shadow-sm">
          <p className="font-semibold text-emerald-900 mb-2">
            Clinical Dietician Resident
          </p>
          <p className="text-gray-700">MOUSA ALOWIMRI, RD</p>
          <p className="text-xs text-gray-500 mt-4">
            هذه الأداة للاستخدام الطبي المتخصص فقط · جميع الحسابات تقريبية وتستلزم مراجعة الطبيب المختص
          </p>
        </div>
      </div>
    </div>
  );
}
