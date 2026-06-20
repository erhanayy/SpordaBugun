"use client";

import { useState } from "react";
import { Settings, Plus, Save } from "lucide-react";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Table, TableHead, TableRow, TableHeader, TableCell } from "@/components/ui/Table";

const mockParams = [
  { id: 1, type: "PERIOD", name: "2026 İlkbahar", status: "Aktif" },
  { id: 2, type: "PERIOD", name: "2026 Yaz", status: "Pasif" },
  { id: 3, type: "CLASS_TYPE", name: "U12", status: "Aktif" },
  { id: 4, type: "SPORT_BRANCH", name: "Futbol", status: "Aktif" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("params");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sistem Ayarları</h1>
        <p className="text-sm text-gray-500 mt-1">Global parametreleri, branşları ve dönemleri yönetin.</p>
      </div>

      <div className="flex border-b border-gray-200">
        <button 
          onClick={() => setActiveTab("params")}
          className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${activeTab === 'params' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          Sistem Parametreleri
        </button>
        <button 
          onClick={() => setActiveTab("tenant")}
          className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${activeTab === 'tenant' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          Şube Ayarları
        </button>
      </div>

      {activeTab === "params" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader title="Yeni Parametre Ekle" />
              <CardBody className="space-y-4">
                <Select 
                  label="Parametre Tipi"
                  options={[
                    { label: "Dönem (Period)", value: "PERIOD" },
                    { label: "Sınıf Tipi", value: "CLASS_TYPE" },
                    { label: "Spor Branşı", value: "SPORT_BRANCH" },
                  ]}
                />
                <Input label="Parametre Adı" placeholder="Örn: 2026 Sonbahar" />
                <Button className="w-full" icon={<Plus className="w-4 h-4" />}>Ekle</Button>
              </CardBody>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader title="Mevcut Parametreler" />
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>Tip</TableHeader>
                    <TableHeader>İsim</TableHeader>
                    <TableHeader>Durum</TableHeader>
                  </TableRow>
                </TableHead>
                <tbody>
                  {mockParams.map((param) => (
                    <TableRow key={param.id}>
                      <TableCell>
                        <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {param.type}
                        </span>
                      </TableCell>
                      <TableCell className="font-semibold">{param.name}</TableCell>
                      <TableCell>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${param.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {param.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "tenant" && (
        <Card className="max-w-2xl">
          <CardHeader title="Şube Bilgileri ve İş Modeli" subtitle="Kendi şubenizin detaylarını güncelleyin." />
          <CardBody className="space-y-6">
            <Input label="Şube Adı" defaultValue="Fenerbahçe Sarıyer Şubesi" />
            <Select 
              label="Spor Branşı" 
              options={[{ label: "Futbol", value: "1" }, { label: "Basketbol", value: "2" }]} 
              defaultValue="1"
            />
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">Abonelik Modeli</h4>
              <p className="text-sm text-blue-700 mb-4">Şu anki modeliniz: <strong>B2C2B (Veli Ödemeli Paywall)</strong></p>
              <Button variant="secondary" size="sm">Modeli Değiştir</Button>
            </div>

            <div className="pt-4 flex justify-end">
              <Button icon={<Save className="w-4 h-4" />}>Ayarları Kaydet</Button>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
