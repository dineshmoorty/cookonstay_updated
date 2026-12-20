import { BUSINESS } from "@/data/business";

export type ReceiptOrderData = {
  token: string;
  customerName: string;
  phone: string;
  pickupSlot: string;
  notes: string;
  paymentMethod: "ONLINE" | "COT";
  upiRef: string;
  total: number;
  createdAt: string;
  dateLabel: string;
  items: { name: string; quantity: number; price: number }[];
};

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(",")[1] ?? "";
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpeg(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number
): Blob {
  const encoder = new TextEncoder();
  const pageW = 595.28;
  const pageH = 841.89;

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let byteLength = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };

  const pushText = (text: string) => {
    pushBytes(encoder.encode(text));
  };

  pushText("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  const startObj = (objNum: number) => {
    offsets[objNum] = byteLength;
    pushText(`${objNum} 0 obj\n`);
  };

  startObj(1);
  pushText("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  startObj(2);
  pushText("<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  startObj(3);
  pushText(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  startObj(4);
  pushText(
    `<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushText("\nendstream\nendobj\n");

  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  startObj(5);
  pushText(
    `<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
  );

  const xrefOffset = byteLength;
  pushText(`xref\n0 6\n0000000000 65535 f \n`);
  for (let i = 1; i <= 5; i++) {
    pushText(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  pushText(
    `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  const total = new Uint8Array(byteLength);
  let pos = 0;
  for (const chunk of chunks) {
    total.set(chunk, pos);
    pos += chunk.length;
  }

  return new Blob([total], { type: "application/pdf" });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadReceiptPdf(order: ReceiptOrderData) {
  const W = 1240;
  const H = 1754;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const logoImg = await loadLogoImage("/images/cookonstay-logo.webp");

  // Background
  ctx.fillStyle = "#FCF9F2";
  ctx.fillRect(0, 0, W, H);

  // Outer card frame
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 28);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#E5D8C3";
  ctx.stroke();

  // Header band
  drawRoundedRect(ctx, 56, 56, W - 112, 210, 28);
  ctx.fillStyle = "#7B1820";
  ctx.fill();
  ctx.fillRect(56, 220, W - 112, 46);

  // Logo badge inside header
  const textStartX = logoImg ? 268 : 108;
  if (logoImg) {
    drawRoundedRect(ctx, 96, 86, 144, 144, 24);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.drawImage(logoImg, 106, 96, 124, 124);
  }

  ctx.fillStyle = "#FFF8EB";
  ctx.font = "bold 46px Georgia, serif";
  ctx.fillText(BUSINESS.name, textStartX, 134);

  ctx.fillStyle = "#F4D498";
  ctx.font = "italic 22px Georgia, serif";
  ctx.fillText(`${BUSINESS.tagline} · Serving Madurai since ${BUSINESS.sinceYear}`, textStartX, 174);

  ctx.fillStyle = "#FFF8EB";
  ctx.font = "600 18px Arial, sans-serif";
  ctx.fillText(BUSINESS.address, textStartX, 214);
  ctx.fillText(`FSSAI: ${BUSINESS.fssai}   |   MSME: ${BUSINESS.msme}`, textStartX, 242);

  // Receipt Badge
  ctx.textAlign = "right";
  ctx.fillStyle = "#F4D498";
  ctx.font = "bold 18px Arial, sans-serif";
  ctx.fillText("TAKEAWAY RECEIPT", W - 108, 120);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText(`#${order.token}`, W - 108, 168);
  ctx.font = "500 18px Arial, sans-serif";
  ctx.fillStyle = "#F7E5C8";
  ctx.fillText(`${order.dateLabel} · ${order.createdAt}`, W - 108, 204);
  ctx.textAlign = "left";

  // Customer & Order Meta Box
  let y = 310;
  drawRoundedRect(ctx, 96, y, W - 192, 220, 20);
  ctx.fillStyle = "#F8F3E8";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#E5D8C3";
  ctx.stroke();

  ctx.fillStyle = "#113D17";
  ctx.font = "bold 22px Arial, sans-serif";
  ctx.fillText("CUSTOMER & PICKUP DETAILS", 128, y + 46);

  ctx.fillStyle = "#66564C";
  ctx.font = "bold 17px Arial, sans-serif";
  ctx.fillText("Customer Name", 128, y + 92);
  ctx.fillText("Mobile / WhatsApp", 520, y + 92);
  ctx.fillText("Takeaway Slot", 850, y + 92);

  ctx.fillStyle = "#1F1713";
  ctx.font = "bold 23px Arial, sans-serif";
  ctx.fillText(order.customerName, 128, y + 126);
  ctx.fillText(order.phone, 520, y + 126);
  ctx.fillText(order.pickupSlot, 850, y + 126);

  ctx.fillStyle = "#66564C";
  ctx.font = "600 17px Arial, sans-serif";
  ctx.fillText("Service Type: Counter Takeaway Pickup Only (No Delivery)", 128, y + 178);
  if (order.notes) {
    ctx.fillText(`Kitchen Note: ${order.notes}`, 680, y + 178);
  }

  // Order Items Table
  y += 264;
  ctx.fillStyle = "#113D17";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText("Order Details", 96, y);

  y += 24;
  drawRoundedRect(ctx, 96, y, W - 192, 54, 12);
  ctx.fillStyle = "#1B5E20";
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 18px Arial, sans-serif";
  ctx.fillText("Item", 124, y + 34);
  ctx.textAlign = "right";
  ctx.fillText("Qty", 800, y + 34);
  ctx.fillText("Price", 960, y + 34);
  ctx.fillText("Amount", W - 124, y + 34);
  ctx.textAlign = "left";

  y += 54;
  const maxRows = Math.min(order.items.length, 12);
  for (let i = 0; i < maxRows; i++) {
    const item = order.items[i];
    const rowY = y + i * 58;
    if (i % 2 === 1) {
      ctx.fillStyle = "#FCF9F2";
      ctx.fillRect(96, rowY, W - 192, 58);
    }
    ctx.fillStyle = "#1F1713";
    ctx.font = "600 20px Arial, sans-serif";
    ctx.fillText(item.name, 124, rowY + 36);
    ctx.textAlign = "right";
    ctx.fillText(String(item.quantity), 800, rowY + 36);
    ctx.fillText(`₹${item.price}`, 960, rowY + 36);
    ctx.font = "bold 20px Arial, sans-serif";
    ctx.fillText(`₹${item.price * item.quantity}`, W - 124, rowY + 36);
    ctx.textAlign = "left";

    ctx.strokeStyle = "#EFE6D3";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(96, rowY + 58);
    ctx.lineTo(W - 96, rowY + 58);
    ctx.stroke();
  }

  y += maxRows * 58 + 34;

  // Payment & Total Box
  drawRoundedRect(ctx, 96, y, W - 192, 185, 20);
  ctx.fillStyle = order.paymentMethod === "ONLINE" ? "#E6F0E4" : "#F8EAEB";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = order.paymentMethod === "ONLINE" ? "#9BC497" : "#DFB4B8";
  ctx.stroke();

  ctx.fillStyle = order.paymentMethod === "ONLINE" ? "#113D17" : "#540F15";
  ctx.font = "bold 21px Arial, sans-serif";
  ctx.fillText("PAYMENT DETAILS", 128, y + 46);

  ctx.fillStyle = "#1F1713";
  ctx.font = "bold 22px Arial, sans-serif";
  ctx.fillText(
    order.paymentMethod === "ONLINE"
      ? "Mode: Online Payment (UPI / Digital)"
      : "Mode: Cash on Takeaway (COT)",
    128,
    y + 92
  );

  ctx.font = "600 18px Arial, sans-serif";
  ctx.fillStyle = "#4E3E35";
  ctx.fillText(
    order.paymentMethod === "ONLINE"
      ? `Status: Paid Online · Ref: ${order.upiRef}`
      : `Status: Pay ₹${order.total} in cash at the Madurai pickup counter`,
    128,
    y + 130
  );

  ctx.textAlign = "right";
  ctx.fillStyle = "#66564C";
  ctx.font = "bold 18px Arial, sans-serif";
  ctx.fillText("TOTAL PAYABLE", W - 128, y + 72);
  ctx.fillStyle = "#113D17";
  ctx.font = "bold 44px Georgia, serif";
  ctx.fillText(`₹${order.total}`, W - 128, y + 128);
  ctx.textAlign = "left";

  // Footer
  ctx.strokeStyle = "#E5D8C3";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(96, H - 180);
  ctx.lineTo(W - 96, H - 180);
  ctx.stroke();

  ctx.fillStyle = "#66564C";
  ctx.font = "600 18px Arial, sans-serif";
  ctx.fillText(
    `Thank you for ordering from ${BUSINESS.name}! Shop & Takeaway Open: ${BUSINESS.hoursLabel}`,
    96,
    H - 134
  );
  ctx.fillText(
    `Support: ${BUSINESS.email}   |   WhatsApp: ${BUSINESS.phoneDisplay}`,
    96,
    H - 98
  );

  const jpegUrl = canvas.toDataURL("image/jpeg", 0.92);
  const jpegBytes = dataUrlToUint8Array(jpegUrl);
  const pdfBlob = buildPdfFromJpeg(jpegBytes, W, H);

  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `CookOnStay-Receipt-${order.token}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
