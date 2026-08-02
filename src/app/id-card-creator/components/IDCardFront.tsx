'use client';
import React from 'react';
import type { UserFormData } from './UserInfoTab';
import type { defaultCustomization } from './CustomizationTab';

interface IDCardFrontProps {
  user: (UserFormData & { _id?: string }) | null;
  customization: typeof defaultCustomization;
}

export default function IDCardFront({ user, customization }: IDCardFrontProps) {
  const isLandscape = customization.orientation === 'landscape';
  const cardW = isLandscape ? 340 : 220;
  const cardH = isLandscape ? 214 : 340;

  const photoShapeClass = {
    circle: 'rounded-full',
    rounded: 'rounded-xl',
    square: 'rounded-none',
  }[customization.photoShape] ?? 'rounded-none';

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  return (
    <div
      className="id-card-shadow overflow-hidden flex-shrink-0 relative"
      style={{
        width: cardW,
        height: cardH,
        borderRadius: customization.cardRadius,
        background: `linear-gradient(135deg, ${customization.bgFrom}, ${customization.bgTo})`,
        border: customization.borderWidth > 0 ? `${customization.borderWidth}px solid ${customization.borderColor}` : 'none',
        fontFamily: customization.fontFamily,
        color: customization.textColor,
      }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ backgroundColor: 'rgba(0,0,0,0.25)', minHeight: 44 }}
      >
        {/* Logo */}
        {customization.showLogo && (
          <div className="flex items-center gap-2">
            {user?.logoUrl ? (
              <img
                src={user.logoUrl}
                alt="Company logo"
                style={{ width: customization.logoSize * 0.6, height: customization.logoSize * 0.6, objectFit: 'contain' }}
              />
            ) : (
              <div
                className="rounded-lg flex items-center justify-center text-white font-black text-xs"
                style={{
                  width: 28,
                  height: 28,
                  backgroundColor: customization.accentColor,
                }}
              >
                TG
              </div>
            )}
          </div>
        )}
        <div className="flex-1 text-right">
          <p
            className="font-bold uppercase tracking-widest"
            style={{ fontSize: 9, color: `${customization.textColor}99` }}
          >
            {user?.organization || 'Organization Name'}
          </p>
          {customization.showDepartment && user?.department && (
            <p
              className="font-semibold"
              style={{ fontSize: 8, color: customization.accentColor }}
            >
              {user.department}
            </p>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={`flex ${isLandscape ? 'flex-row' : 'flex-col items-center'} gap-3 px-4 py-3`}>
        {/* Photo */}
        {customization.showPhoto && (
          <div className="flex-shrink-0">
            {user?.photoUrl ? (
              <img
                src={user.photoUrl}
                alt="Profile photo"
                className={`object-cover border-2 ${photoShapeClass}`}
                style={{
                  width: customization.photoSize,
                  height: customization.photoSize,
                  borderColor: `${customization.textColor}40`,
                }}
              />
            ) : (
              <div
                className={`flex items-center justify-center border-2 ${photoShapeClass}`}
                style={{
                  width: customization.photoSize,
                  height: customization.photoSize,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  borderColor: `${customization.textColor}40`,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={customization.textColor} strokeWidth="1.5" opacity={0.5}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </div>
            )}
          </div>
        )}

        {/* Info */}
        <div className={`flex-1 ${isLandscape ? '' : 'text-center w-full'}`}>
          <p
            className="font-bold leading-tight mb-0.5"
            style={{ fontSize: customization.nameFontSize, color: customization.textColor }}
          >
            {user?.fullName || 'Full Name'}
          </p>
          <p
            className="font-medium mb-1"
            style={{ fontSize: customization.detailFontSize, color: `${customization.textColor}bb` }}
          >
            {user?.designation || 'Designation'}
          </p>

          <div className="space-y-0.5 mt-2">
            {user?.employeeId && (
              <p style={{ fontSize: customization.detailFontSize - 1, color: `${customization.textColor}88` }}>
                ID: <span style={{ color: customization.accentColor, fontWeight: 700 }}>{user.employeeId}</span>
              </p>
            )}
            {user?.phone && (
              <p style={{ fontSize: customization.detailFontSize - 1, color: `${customization.textColor}77` }}>
                {user.phone}
              </p>
            )}
            {user?.email && isLandscape && (
              <p
                style={{ fontSize: customization.detailFontSize - 2, color: `${customization.textColor}66` }}
                className="truncate max-w-[150px]"
              >
                {user.email}
              </p>
            )}
          </div>

          {/* Blood group */}
          {customization.showBloodGroup && user?.bloodGroup && (
            <div
              className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full font-bold"
              style={{
                fontSize: 9,
                backgroundColor: 'rgba(239,68,68,0.2)',
                color: '#FCA5A5',
              }}
            >
              ♥ {user.bloodGroup}
            </div>
          )}
        </div>

        {/* QR Code placeholder */}
        {customization.showQR && isLandscape && (
          <div className="flex-shrink-0 flex flex-col items-center gap-1">
            <div
              className="rounded-lg p-1.5 grid gap-px"
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                gridTemplateColumns: 'repeat(5, 6px)',
              }}
            >
              {Array.from({ length: 25 }).map((_, qi) => (
                <div
                  key={`qr-front-${qi}`}
                  className="rounded-sm"
                  style={{
                    width: 6,
                    height: 6,
                    backgroundColor: [0,1,2,5,6,7,10,14,17,18,19,20,24].includes(qi) ? '#1a1a2e' : 'transparent',
                  }}
                />
              ))}
            </div>
            <p style={{ fontSize: 7, color: `${customization.textColor}60` }}>SCAN</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2"
        style={{ backgroundColor: 'rgba(0,0,0,0.2)', minHeight: 28 }}
      >
        {customization.showValidTill && user?.validTill && (
          <p style={{ fontSize: 8, color: `${customization.textColor}80` }}>
            Valid Till: <span style={{ color: customization.textColor, fontWeight: 600 }}>{formatDate(user.validTill)}</span>
          </p>
        )}
        <div className="flex-1" />
        {customization.showBarcode && (
          <div className="flex items-end gap-px h-5">
            {Array.from({ length: 18 }).map((_, bi) => (
              <div
                key={`bar-front-${bi}`}
                style={{
                  width: 2,
                  height: bi % 3 === 0 ? 16 : bi % 2 === 0 ? 12 : 9,
                  backgroundColor: customization.textColor,
                  opacity: 0.7,
                  borderRadius: 1,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}