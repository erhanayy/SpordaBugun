"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Loader2 } from "lucide-react";

export default function KvkkPage() {
  const [accepted, setAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleAccept = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/accept-kvkk", { method: "POST" });
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center">
          <ShieldCheck className="w-16 h-16 text-white mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white">Aydınlatma Metni ve Kullanıcı Sözleşmesi</h1>
        </div>
        <div className="p-8">
          <div className="h-64 overflow-y-auto bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-600 mb-6">
            <p className="mb-4">
              <strong>SpordaBugün Uygulaması Kişisel Verilerin Korunması ve İşlenmesi Aydınlatma Metni</strong>
            </p>
            <p className="mb-4">
              6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, SpordaBugün olarak, veri sorumlusu sıfatıyla,
              kişisel verileriniz aşağıda açıklanan şartlar ve sınırlar dâhilinde işlenebilecektir.
            </p>
            <p className="mb-4">
              Sporcuların antrenman gelişim metrikleri, antrenman devamlılık (yoklama) kayıtları, platform içerisinde antrenörler
              tarafından yüklenen medya dosyaları (fotoğraf ve video) sadece kayıtlı olduğunuz spor kulübü ve şubesi tarafından, 
              çocuğunuzun gelişimini takip etmek amacıyla kullanılacaktır.
            </p>
            <p>
              Uygulamaya giriş yaparak yukarıdaki aydınlatma metnini ve kullanıcı sözleşmesini okuduğunuzu ve kabul ettiğinizi
              beyan etmektesiniz.
            </p>
          </div>

          <label className="flex items-start gap-3 cursor-pointer mb-8">
            <input 
              type="checkbox" 
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 font-medium">
              Yukarıdaki KVKK Aydınlatma Metnini ve Kullanıcı Sözleşmesini okudum, anladım ve kabul ediyorum.
            </span>
          </label>

          <button
            onClick={handleAccept}
            disabled={!accepted || isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Onaylıyorum ve Devam Et"}
          </button>
        </div>
      </div>
    </div>
  );
}
