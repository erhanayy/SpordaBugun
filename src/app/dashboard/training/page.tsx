"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, CheckCircle2, XCircle, AlertCircle, Save, Plus, Camera, Video } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";

// --- Mock Data ---
const mockStudents = [
  { id: 1, name: "Ali Yılmaz", attendance: "PRESENT" },
  { id: 2, name: "Caner Ekin", attendance: "PENDING" },
  { id: 3, name: "Burak Kaya", attendance: "ABSENT" },
];

const mockMetrics = ["Şut", "Pas", "Koordinasyon", "Oyun Görüşü"];

export default function TrainingPage() {
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-15");
  const [selectedClass, setSelectedClass] = useState<number | null>(1);
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [isEvaluationModalOpen, setIsEvaluationModalOpen] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);

  // Evaluation State
  const [scores, setScores] = useState<Record<string, number>>({});
  const [note, setNote] = useState("");

  const handleStudentClick = (studentId: number) => {
    setSelectedStudent(studentId);
    setScores({});
    setNote("");
    setIsEvaluationModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">İdman ve Değerlendirme</h1>
          <p className="text-sm text-gray-500 mt-1">Takvimden gün seçin, yoklama alın ve öğrencileri değerlendirin.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Calendar & Classes */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader title="Takvim" subtitle="İdman gününü seçin" />
            <CardBody>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-gray-700"
                />
              </div>
            </CardBody>
          </Card>

          <Card>
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-gray-900">Bu Günün Sınıfları</h3>
              <Button variant="ghost" size="sm" icon={<Plus className="w-4 h-4"/>}>İdman Ekle</Button>
            </div>
            <div className="divide-y divide-gray-100">
              <button 
                onClick={() => setSelectedClass(1)}
                className={`w-full text-left px-6 py-4 hover:bg-blue-50 transition-colors flex items-center justify-between ${selectedClass === 1 ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
              >
                <div>
                  <h4 className="font-bold text-gray-900">U12 A Takımı</h4>
                  <p className="text-sm text-gray-500">Futbol Hücum Programı • 16:00</p>
                </div>
              </button>
              <button 
                onClick={() => setSelectedClass(2)}
                className={`w-full text-left px-6 py-4 hover:bg-blue-50 transition-colors flex items-center justify-between ${selectedClass === 2 ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
              >
                <div>
                  <h4 className="font-bold text-gray-900">U10 Gelişim</h4>
                  <p className="text-sm text-gray-500">Koordinasyon Programı • 18:00</p>
                </div>
              </button>
            </div>
          </Card>
        </div>

        {/* Right Column: Attendance & Students */}
        <div className="lg:col-span-8">
          {selectedClass ? (
            <Card className="h-full flex flex-col">
              <div className="px-6 py-4 border-b border-gray-100 bg-white flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Öğrenci Listesi (U12 A Takımı)</h3>
                  <p className="text-sm text-gray-500">Önce yoklama alın, ardından değerlendirme için isme tıklayın.</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" icon={<Camera className="w-4 h-4"/>} onClick={() => setIsMediaModalOpen(true)}>
                    Medya Ekle
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
                {mockStudents.map((student) => (
                  <div key={student.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors gap-4">
                    
                    <div 
                      className="flex-1 cursor-pointer flex items-center gap-4"
                      onClick={() => handleStudentClick(student.id)}
                    >
                      <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{student.name}</h4>
                        <p className="text-xs text-blue-600 font-medium">Değerlendir (Tıkla)</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                      <button className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors ${student.attendance === 'PRESENT' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                        <CheckCircle2 className="w-4 h-4" /> Geldi
                      </button>
                      <button className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors ${student.attendance === 'ABSENT' ? 'bg-red-100 text-red-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                        <XCircle className="w-4 h-4" /> Gelmedi
                      </button>
                      <button className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors ${student.attendance === 'EXCUSED' ? 'bg-amber-100 text-amber-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                        <AlertCircle className="w-4 h-4" /> Mazeretli
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <div className="h-full bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-500 p-8 text-center min-h-[400px]">
              <CalendarIcon className="w-12 h-12 mb-4 text-gray-300" />
              <p className="text-lg font-medium">Lütfen sol taraftan bir sınıf seçin</p>
            </div>
          )}
        </div>
      </div>

      {/* Evaluation Modal */}
      <Modal
        isOpen={isEvaluationModalOpen}
        onClose={() => setIsEvaluationModalOpen(false)}
        title="Öğrenci Değerlendirmesi"
        maxWidth="lg"
      >
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-3">
            <div className="w-12 h-12 bg-white text-blue-700 rounded-full flex items-center justify-center font-bold text-xl shadow-sm">
              {mockStudents.find(s => s.id === selectedStudent)?.name.charAt(0) || 'O'}
            </div>
            <div>
              <h4 className="font-bold text-lg text-blue-900">{mockStudents.find(s => s.id === selectedStudent)?.name}</h4>
              <p className="text-sm text-blue-700">Futbol Hücum Programı Metrikleri</p>
            </div>
          </div>

          <div className="space-y-4">
            {mockMetrics.map((metric) => (
              <div key={metric} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-semibold text-gray-700">{metric}</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      onClick={() => setScores(prev => ({ ...prev, [metric]: score }))}
                      className={`w-10 h-10 rounded-lg font-bold text-sm transition-all
                        ${scores[metric] === score 
                          ? 'bg-blue-600 text-white shadow-md transform scale-110' 
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                        }
                      `}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Hoca Notu / Metin</label>
            <textarea 
              className="w-full rounded-xl border border-gray-200 p-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none h-32"
              placeholder="Öğrencinin bugünkü idman performansı hakkında genel bir not yazın..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsEvaluationModalOpen(false)}>İptal</Button>
            <Button icon={<Save className="w-4 h-4" />}>Kaydet</Button>
          </div>
        </div>
      </Modal>

      {/* Media Upload Modal */}
      <Modal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        title="İdman Medyası Yükle"
      >
        <div className="space-y-6">
          <div className="bg-amber-50 text-amber-800 p-4 rounded-xl text-sm border border-amber-100">
            <p className="font-bold mb-1">Yükleme Sınırları:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Maksimum 10 Fotoğraf (Fotoğraf başı maks. 1 MB)</li>
              <li>Maksimum 1 Video (Video maks. 1 GB)</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-blue-400 cursor-pointer transition-colors h-32">
              <Camera className="w-8 h-8 mb-2 text-blue-500" />
              <span className="font-semibold text-sm">Fotoğraf Seç</span>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-blue-400 cursor-pointer transition-colors h-32">
              <Video className="w-8 h-8 mb-2 text-blue-500" />
              <span className="font-semibold text-sm">Video Seç</span>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
