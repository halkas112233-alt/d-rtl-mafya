"use client";

import * as React from "react";
import { Bell, Layers, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Modal,
  Textarea,
  useToast,
} from "@/components/ui";

export function DesignSystemPreview() {
  const { toast } = useToast();
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-text-secondary" aria-hidden="true" />
            <CardTitle>Tasarım Sistemi Doğrulaması</CardTitle>
          </div>
          <Badge variant="success">Etkileşim Aktif</Badge>
        </div>
        <CardDescription>
          Ortak UI bileşenlerinin (Modal, Toast, Button ve form alanları) mobil
          ve masaüstü davranışını doğrulamak için test alanı.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2.5">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Modal Penceresini Aç
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: "Bildirim doğrulandı",
                description: "ToastProvider ve useToast() sorunsuz çalışıyor.",
              })
            }
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            Başarı Toast
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast({
                variant: "warning",
                title: "Örnek uyarı bildirimi",
                description: "Mobil ve masaüstünde doğru konumlanıyor.",
              })
            }
          >
            Uyarı Toast
          </Button>
        </div>
      </CardContent>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Modal & Form Doğrulaması"
        description="Escape tuşu, arka plan tıklama ve kaydırma kilidi aktiftir."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Kapat
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                toast({
                  variant: "info",
                  title: "Modal kapatıldı",
                  description: "Bu alan yalnızca tasarım sistemi doğrulaması içindir.",
                });
              }}
            >
              Tamam
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Örnek Metin Alanı"
            placeholder="Kulüp içi metin girişi..."
            helperText="Yüksek kontrastlı koyu tema odak halkası testi."
          />
          <Textarea
            label="Örnek Çok Satırlı Alan"
            placeholder="Kısa bir not yazabilirsiniz..."
            rows={3}
          />
        </div>
      </Modal>
    </Card>
  );
}
