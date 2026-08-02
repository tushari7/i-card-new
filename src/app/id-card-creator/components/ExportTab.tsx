'use client';
import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Printer, FileImage, FileText, Users, CheckCircle, Loader2, Settings2 } from 'lucide-react';
import { useIDCard } from '@/context/IDCardContext';
import toast from 'react-hot-toast';
import IDCardFront from './IDCardFront';
import IDCardBack from './IDCardBack';

type ExportFormat = 'png' | 'pdf';
type ExportScope = 'current' | 'all';

export default function ExportTab() {
  const { users, currentUser, customization } = useIDCard();
  const exportRef = useRef<HTMLDivElement | null>(null);
  const [format, setFormat] = useState<ExportFormat>('png');
  const [scope, setScope] = useState<ExportScope>('current');
  const [quality, setQuality] = useState<'standard' | 'high' | 'print'>('high');
  const [loading, setLoading] = useState(false);
  const [includeBoth, setIncludeBoth] = useState(true);

  const qualityMap = {
    standard: { dpi: 96, label: '96 DPI — Screen quality' },
    high: { dpi: 150, label: '150 DPI — High quality' },
    print: { dpi: 300, label: '300 DPI — Print ready' },
  };

  const exportUsers = scope === 'all' ? users : currentUser ? [currentUser] : [];

  const captureExportTarget = async () => {
    const target = exportRef.current;
    if (!target) {
      throw new Error('Export target is not ready');
    }

    const scale = Math.max(1, Math.round(qualityMap[quality].dpi / 96));
    const canvas = await html2canvas(target, {
      backgroundColor: '#ffffff',
      scale,
      useCORS: true,
      logging: false,
      width: 720,
      height: 420,
    });

    return canvas;
  };

  const handleExport = async () => {
    if (exportUsers.length === 0) {
      toast.error('No user is available to export.');
      return;
    }

    setLoading(true);

    try {
      const canvas = await captureExportTarget();
      const imageDataUrl = canvas.toDataURL('image/png');

      if (format === 'png') {
        const link = document.createElement('a');
        link.href = imageDataUrl;
        link.download = `id-card-export-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        const pdf = new jsPDF({
          orientation: customization.orientation === 'landscape' ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });

        pdf.addImage(imageDataUrl, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`id-card-export-${Date.now()}.pdf`);
      }

      toast.success(`${exportUsers.length} card${exportUsers.length > 1 ? 's' : ''} exported as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Unable to export the card. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = async () => {
    if (exportUsers.length === 0) {
      toast.error('No user is available to print.');
      return;
    }

    try {
      const canvas = await captureExportTarget();
      const imageDataUrl = canvas.toDataURL('image/png');
      const printWindow = window.open('', '_blank', 'noopener,noreferrer');

      if (!printWindow) {
        toast.error('Your browser blocked the print window.');
        return;
      }

      const imageMarkup = `<img src="${imageDataUrl}" alt="ID card export" style="max-width:100%;height:auto;display:block;margin:0 auto;" />`;

      printWindow.document.write(`<!doctype html>
<html>
  <head>
    <title>Print ID Card</title>
    <style>
      @page { margin: 12mm; }
      body {
        margin: 0;
        padding: 12px;
        background: #ffffff;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        font-family: Arial, sans-serif;
      }
      .print-shell {
        width: 100%;
        display: flex;
        justify-content: center;
      }
      img {
        max-width: 100%;
        height: auto;
        display: block;
      }
    </style>
  </head>
  <body>
    <div class="print-shell">${imageMarkup}</div>
  </body>
</html>`);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => printWindow.print(), 300);
      toast('Opening print dialog...', { icon: '🖨️' });
    } catch (error) {
      console.error('Print failed:', error);
      toast.error('Unable to print the card preview.');
    }
  };

  return (
    <div className="space-y-6">
      <div
        ref={exportRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '-9999px',
          width: '720px',
          height: '420px',
          opacity: 1,
          pointerEvents: 'none',
          zIndex: -1,
          backgroundColor: '#ffffff',
          padding: '12px',
          display: 'block',
          overflow: 'visible',
        }}
      >
        <div className="flex flex-col gap-4 p-2" style={{ width: 'max-content' }}>
          {exportUsers.map((user) => (
            <div key={user._id} className="flex gap-4 items-start" style={{ width: 'max-content' }}>
              <IDCardFront user={user} customization={customization} />
              {includeBoth && <IDCardBack user={user} customization={customization} />}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground mb-1">Export & Print</h2>
        <p className="text-sm text-muted-foreground">Download your ID cards or send them to the printer.</p>
      </div>

      {/* Scope Selection */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Users size={15} className="text-primary" />
          Export Scope
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setScope('current')}
            className={`flex flex-col items-start gap-2 p-4 rounded-xl border-2 transition-all ${
              scope === 'current' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${scope === 'current' ? 'bg-primary/20' : 'bg-muted'}`}>
              <CheckCircle size={16} className={scope === 'current' ? 'text-primary' : 'text-muted-foreground'} />
            </div>
            <div>
              <p className={`text-sm font-semibold ${scope === 'current' ? 'text-primary' : 'text-foreground'}`}>Current User</p>
              <p className="text-xs text-muted-foreground truncate max-w-[120px]">
                {currentUser?.fullName || 'No user selected'}
              </p>
            </div>
          </button>

          <button
            onClick={() => setScope('all')}
            className={`flex flex-col items-start gap-2 p-4 rounded-xl border-2 transition-all ${
              scope === 'all' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${scope === 'all' ? 'bg-primary/20' : 'bg-muted'}`}>
              <Users size={16} className={scope === 'all' ? 'text-primary' : 'text-muted-foreground'} />
            </div>
            <div>
              <p className={`text-sm font-semibold ${scope === 'all' ? 'text-primary' : 'text-foreground'}`}>All Users</p>
              <p className="text-xs text-muted-foreground">{users.length} users in list</p>
            </div>
          </button>
        </div>
      </div>

      {/* Format Selection */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <FileImage size={15} className="text-primary" />
          Export Format
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {(['png', 'pdf'] as ExportFormat[]).map((fmt) => (
            <button
              key={`fmt-${fmt}`}
              onClick={() => setFormat(fmt)}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                format === fmt ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
              }`}
            >
              {fmt === 'png' ? (
                <FileImage size={20} className={format === fmt ? 'text-primary' : 'text-muted-foreground'} />
              ) : (
                <FileText size={20} className={format === fmt ? 'text-primary' : 'text-muted-foreground'} />
              )}
              <div className="text-left">
                <p className={`text-sm font-bold uppercase ${format === fmt ? 'text-primary' : 'text-foreground'}`}>{fmt}</p>
                <p className="text-xs text-muted-foreground">
                  {fmt === 'png' ? 'Transparent background' : 'Multi-page document'}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Include both sides */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Include both sides</p>
            <p className="text-xs text-muted-foreground">Export front and back of the card</p>
          </div>
          <button
            onClick={() => setIncludeBoth((v) => !v)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${includeBoth ? 'bg-primary' : 'bg-muted-foreground/30'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${includeBoth ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* Quality */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Settings2 size={15} className="text-primary" />
          Export Quality
        </h3>
        <div className="space-y-2">
          {(Object.entries(qualityMap) as [typeof quality, typeof qualityMap[keyof typeof qualityMap]][]).map(([key, val]) => (
            <button
              key={`quality-${key}`}
              onClick={() => setQuality(key)}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                quality === key ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${quality === key ? 'border-primary' : 'border-muted-foreground'}`}>
                  {quality === key && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <span className={`text-sm font-medium capitalize ${quality === key ? 'text-primary' : 'text-foreground'}`}>{key}</span>
              </div>
              <span className="text-xs text-muted-foreground">{val.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Export Summary */}
      <div className="rounded-xl bg-muted/50 border border-border p-4 text-sm space-y-2">
        <p className="font-semibold text-foreground">Export Summary</p>
        <div className="flex justify-between text-muted-foreground">
          <span>Cards to export</span>
          <span className="font-semibold text-foreground font-tabular">{scope === 'all' ? users.length : 1}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Format</span>
          <span className="font-semibold text-foreground uppercase">{format}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Quality</span>
          <span className="font-semibold text-foreground">{qualityMap[quality].dpi} DPI</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Sides</span>
          <span className="font-semibold text-foreground">{includeBoth ? 'Front & Back' : 'Front only'}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 pb-6">
        <button
          onClick={handleExport}
          disabled={loading}
          className="btn-primary w-full justify-center py-3 text-base disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download size={18} />
              Download {format.toUpperCase()}
            </>
          )}
        </button>
        <button
          onClick={handlePrint}
          className="btn-outline w-full justify-center py-3 text-base"
        >
          <Printer size={18} />
          Print Card{scope === 'all' && users.length > 1 ? 's' : ''}
        </button>
      </div>
    </div>
  );
}