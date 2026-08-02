'use client';
import React from 'react';
import type { UserFormData } from './UserInfoTab';
import type { defaultCustomization } from './CustomizationTab';

interface IDCardBackProps {
  user: (UserFormData & { _id?: string }) | null;
  customization: typeof defaultCustomization;
}

export default function IDCardBack({ user, customization }: IDCardBackProps) {
  const isLandscape = customization.orientation === 'landscape';
  const cardW = isLandscape ? 340 : 220;
  const cardH = isLandscape ? 214 : 340;

  return (
    <div
      className="id-card-shadow overflow-hidden flex-shrink-0 relative flex flex-col"
      style={{
        width: cardW,
        height: cardH,
        borderRadius: customization.cardRadius,
        background: `linear-gradient(315deg, ${customization.bgFrom}, ${customization.bgTo})`,
        border: customization.borderWidth > 0 ? `${customization.borderWidth}px solid ${customization.borderColor}` : 'none',
        fontFamily: customization.fontFamily,
        color: customization.textColor,
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 py-2 flex-shrink-0"
        style={{ backgroundColor: 'rgba(0,0,0,0.25)', minHeight: 36 }}
      >
        <p style={{ fontSize: 8, fontWeight: 700, color: `${customization.textColor}99`, letterSpacing: '0.1em' }}>
          BACK SIDE
        </p>
        <p style={{ fontSize: 8, color: customization.accentColor, fontWeight: 700 }}>
          {user?.organization || 'Organization'}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 flex gap-4 p-4">
        {/* Left: Info */}
        <div className="flex-1 space-y-2.5">
          {/* Address */}
          {user?.address && (
            <div>
              <p style={{ fontSize: 8, fontWeight: 700, color: `${customization.textColor}60`, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                Address
              </p>
              <p style={{ fontSize: 9, color: `${customization.textColor}cc`, lineHeight: 1.4 }}>
                {user.address}
              </p>
            </div>
          )}

          {/* Emergency Contact */}
          {customization.showEmergencyContact && user?.emergencyContact && (
            <div>
              <p style={{ fontSize: 8, fontWeight: 700, color: `${customization.textColor}60`, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                Emergency Contact
              </p>
              <p style={{ fontSize: 10, color: '#FCA5A5', fontWeight: 700 }}>
                {user.emergencyContact}
              </p>
            </div>
          )}

          {/* Joining Date */}
          {user?.joiningDate && (
            <div>
              <p style={{ fontSize: 8, fontWeight: 700, color: `${customization.textColor}60`, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                Date of Joining
              </p>
              <p style={{ fontSize: 9, color: `${customization.textColor}cc` }}>
                {user.joiningDate}
              </p>
            </div>
          )}

          {/* Signature */}
          {customization.showSignature && (
            <div className="mt-auto pt-2">
              <div style={{ borderBottom: `1px solid ${customization.textColor}40`, width: 80, marginBottom: 3 }} />
              <p style={{ fontSize: 8, color: `${customization.textColor}60` }}>Authorized Signature</p>
            </div>
          )}
        </div>

        {/* Right: QR + Barcode */}
        <div className="flex flex-col items-center justify-between gap-3 flex-shrink-0">
          {customization.showQR && (
            <div className="flex flex-col items-center gap-1">
              <div
                className="rounded-lg p-2 grid gap-px"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  gridTemplateColumns: 'repeat(5, 7px)',
                }}
              >
                {Array.from({ length: 25 }).map((_, qi) => (
                  <div
                    key={`qr-back-${qi}`}
                    className="rounded-sm"
                    style={{
                      width: 7,
                      height: 7,
                      backgroundColor: [0,1,2,4,5,6,7,9,12,15,17,18,19,20,22,24].includes(qi) ? '#1a1a2e' : 'transparent',
                    }}
                  />
                ))}
              </div>
              <p style={{ fontSize: 7, color: `${customization.textColor}60` }}>
                {user?.qrValue || 'QR CODE'}
              </p>
            </div>
          )}

          {customization.showBarcode && (
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-end gap-px">
                {Array.from({ length: 24 }).map((_, bi) => (
                  <div
                    key={`bar-back-${bi}`}
                    style={{
                      width: 2,
                      height: bi % 4 === 0 ? 28 : bi % 3 === 0 ? 22 : bi % 2 === 0 ? 18 : 14,
                      backgroundColor: customization.textColor,
                      opacity: 0.8,
                      borderRadius: 1,
                    }}
                  />
                ))}
              </div>
              <p style={{ fontSize: 7, color: `${customization.textColor}60`, fontFamily: 'monospace' }}>
                {user?.barcodeValue || '00000000'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="flex items-center justify-center px-4 py-1.5 flex-shrink-0"
        style={{ backgroundColor: customization.accentColor + '33' }}
      >
        <p style={{ fontSize: 8, color: customization.accentColor, fontWeight: 700, letterSpacing: '0.05em' }}>
          If found, please return to {user?.organization || 'the organization'} · {user?.phone || ''}
        </p>
      </div>
    </div>
  );
}