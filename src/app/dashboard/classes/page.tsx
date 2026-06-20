"use client";

import { useState } from "react";
import { Plus, Search, Edit2, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Table, TableHead, TableRow, TableHeader, TableCell } from "@/components/ui/Table";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";

export default function ClassesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock data for UI demonstration
  const classes = [
    { id: 1, name: "U12 A Takımı", period: "2026 İlkbahar", type: "U12", studentCount: 18 },
    { id: 2, name: "U10 Gelişim", period: "2026 İlkbahar", type: "U10", studentCount: 22 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sınıf Yönetimi</h1>
          <p className="text-sm text-gray-500 mt-1">Okulunuza ait sınıfları (takımları) oluşturun ve yönetin.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={<Plus className="w-4 h-4" />}>
          Yeni Sınıf Ekle
        </Button>
      </div>

      {/* Main Card */}
      <Card>
        <CardHeader 
          title="Mevcut Sınıflar" 
          subtitle="Seçili döneme ait aktif sınıflar listelenmektedir."
        />
        
        {/* Filters / Search */}
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-72">
            <Input 
              placeholder="Sınıf adı ara..." 
              icon={<Search className="w-4 h-4" />} 
            />
          </div>
          <div className="w-full sm:w-48">
            <Select 
              options={[{ label: "2026 İlkbahar", value: "1" }, { label: "2025 Sonbahar", value: "2" }]} 
              defaultValue="1"
            />
          </div>
        </div>

        {/* Data Table */}
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Sınıf Adı</TableHeader>
              <TableHeader>Dönem</TableHeader>
              <TableHeader>Sınıf Tipi</TableHeader>
              <TableHeader className="text-center">Öğrenci</TableHeader>
              <TableHeader className="text-right">İşlemler</TableHeader>
            </TableRow>
          </TableHead>
          <tbody>
            {classes.map((cls) => (
              <TableRow key={cls.id}>
                <TableCell className="font-semibold text-gray-900">{cls.name}</TableCell>
                <TableCell>{cls.period}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {cls.type}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-1.5 text-gray-500 font-medium">
                    <Users className="w-4 h-4" />
                    {cls.studentCount}
                  </div>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="ghost" size="sm" icon={<Edit2 className="w-4 h-4" />}>Düzenle</Button>
                  <Button variant="danger" size="sm" icon={<Trash2 className="w-4 h-4" />}>Sil</Button>
                </TableCell>
              </TableRow>
            ))}
            {classes.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  Henüz sınıf bulunmamaktadır.
                </TableCell>
              </TableRow>
            )}
          </tbody>
        </Table>
      </Card>

      {/* Add Class Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Yeni Sınıf Oluştur"
        maxWidth="md"
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
          <Input 
            label="Sınıf Adı" 
            placeholder="Örn: U12 A Takımı" 
            required 
          />
          <Select 
            label="Dönem" 
            options={[{ label: "2026 İlkbahar", value: "1" }]} 
            required 
          />
          <Select 
            label="Sınıf Tipi" 
            options={[{ label: "U12", value: "1" }, { label: "U10", value: "2" }]} 
            required 
          />
          
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>İptal</Button>
            <Button type="submit">Oluştur</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
