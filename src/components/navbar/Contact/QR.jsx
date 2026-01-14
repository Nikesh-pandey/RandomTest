// src/components/includes/QrCode.jsx
import React, { useEffect, useState } from "react";
import QRCode from "react-qr-code";

function QrCode({ value }) {
  const [qrValue, setQrValue] = useState("");

  useEffect(() => {
    if (value) setQrValue(value);
  }, [value]);

  if (!qrValue) return null; // avoid rendering empty QR

  return (
    <div className="p-2 bg-white rounded shadow inline-block">
      <QRCode
        value={qrValue}
        size={128}            // default size, can be customized
        fgColor="#000000"     // QR color
        bgColor="#ffffff"     // background color
      />
    </div>
  );
}

export default QrCode;
