"use client";

import { useState } from "react";
import { Lock, TrendingUp, Activity, Star, CreditCard } from "lucide-react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function ReportsPage() {
  // In a real app, this comes from the DB (has the parent paid?)
  const [hasPaid, setHasPaid] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Öğrenci Gelişim Raporları</h1>
        <p className="text-sm text-gray-500 mt-1">Öğrencinizin idman performansını ve gelişimini takip edin.</p>
      </div>

      {!hasPaid ? (
        // --- PAYWALL UI ---
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 text-white">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-gray-900 opacity-90" />
          
          <div className="relative p-8 md:p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-8 h-8 text-blue-400" />
            </div>
            
            <h2 className="text-3xl font-extrabold mb-4">Detaylı Gelişim Raporlarına Erişin</h2>
            <p className="text-gray-300 max-w-2xl mb-8 text-lg">
              Çocuğunuzun idman metriklerini, antrenör notlarını ve dönemlik gelişim grafiklerini görmek için veli aboneliğinizi başlatın. 
              Sadece bir ödeme ile çocuğunuzun tüm velileri (Anne, Baba vb.) sisteme erişebilir.
            </p>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-md">
              <h3 className="text-xl font-bold mb-2">Aylık Abonelik</h3>
              <div className="text-4xl font-black mb-6">₺250<span className="text-lg text-gray-400 font-normal">/ay</span></div>
              
              <ul className="space-y-3 mb-8 text-left text-sm text-gray-200">
                <li className="flex items-center gap-2"><CheckIcon /> Tüm idman notları ve metrikler</li>
                <li className="flex items-center gap-2"><CheckIcon /> Gelişim grafikleri (Şut, Pas vb.)</li>
                <li className="flex items-center gap-2"><CheckIcon /> İdman fotoğraf ve videolarına erişim</li>
                <li className="flex items-center gap-2"><CheckIcon /> Tüm veliler için ortak kullanım</li>
              </ul>

              <Button 
                className="w-full text-lg py-4 bg-blue-500 hover:bg-blue-600 border-none"
                onClick={() => setHasPaid(true)}
                icon={<CreditCard className="w-5 h-5" />}
              >
                Aboneliği Başlat
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // --- UNLOCKED DASHBOARD UI ---
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardBody className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Activity className="w-6 h-6" /></div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">Katılım Oranı</p>
                  <p className="text-2xl font-black text-gray-900">%92</p>
                </div>
              </CardBody>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-white">
              <CardBody className="flex items-center gap-4">
                <div className="p-3 bg-green-100 text-green-600 rounded-xl"><TrendingUp className="w-6 h-6" /></div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">Genel Ortalama</p>
                  <p className="text-2xl font-black text-gray-900">4.2 <span className="text-sm text-gray-400">/ 5</span></p>
                </div>
              </CardBody>
            </Card>
            <Card className="bg-gradient-to-br from-amber-50 to-white">
              <CardBody className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><Star className="w-6 h-6" /></div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">En Güçlü Yönü</p>
                  <p className="text-2xl font-black text-gray-900">Pas</p>
                </div>
              </CardBody>
            </Card>
          </div>

          <Card>
            <CardHeader title="Son İdman Değerlendirmesi" subtitle="15 Haziran 2026 - Futbol Hücum Programı" />
            <CardBody>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-gray-700 mb-3">Metrikler</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {["Şut", "Pas", "Koordinasyon", "Oyun Görüşü"].map((metric, i) => (
                      <div key={metric} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                        <span className="font-semibold text-gray-700">{metric}</span>
                        <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                          {[4, 5, 3, 4][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                  <h4 className="text-sm font-bold text-blue-900 mb-2">Antrenör Notu</h4>
                  <p className="text-blue-800 italic">
                    "Bugün antrenmanda çok istekliydi. Pas isabet oranı gayet iyiydi fakat şutlarda biraz daha denge çalışması yapmamız gerekiyor. Takım oyununa uyumu harika."
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
