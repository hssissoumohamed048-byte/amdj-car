import type { BookingConfirmation, Language } from '../types/rental';

export function formatWhatsAppMessage(
  booking: BookingConfirmation,
  language: Language,
  notes?: string
): string {
  if (language === 'ar') {
    const lines = [
      'السلام عليكم وكالة AMDJ CAR، أود تأكيد طلب حجز سيارة:',
      `• المرجع: ${booking.referenceCode}`,
      `• الاسم: ${booking.customerName}`,
      `• الهاتف: ${booking.customerPhone}`,
      `• مكان الاستلام/الإرجاع: ${booking.branchLabel}`,
      `• السيارة: ${booking.carName} (${booking.carModelYear})`,
      `• تاريخ الاستلام: ${booking.pickupDate}`,
      `• تاريخ الإرجاع: ${booking.returnDate}`,
      `• المدة: ${booking.days} يوم`,
      `• السعر اليومي: ${booking.dailyRate} درهم`,
      `• المجموع التقديري: ${booking.estimatedTotal} درهم`,
    ];
    if (notes?.trim()) {
      lines.push(`• ملاحظات: ${notes.trim()}`);
    }
    return lines.join('\n');
  }

  if (language === 'fr') {
    const lines = [
      'Bonjour AMDJ CAR, je souhaite confirmer ma réservation :',
      `• Référence : ${booking.referenceCode}`,
      `• Nom : ${booking.customerName}`,
      `• Téléphone : ${booking.customerPhone}`,
      `• Agence / Lieu : ${booking.branchLabel}`,
      `• Véhicule : ${booking.carName} (${booking.carModelYear})`,
      `• Prise : ${booking.pickupDate}`,
      `• Retour : ${booking.returnDate}`,
      `• Durée : ${booking.days} jour(s)`,
      `• Tarif journalier : ${booking.dailyRate} MAD`,
      `• Total estimé : ${booking.estimatedTotal} MAD`,
    ];
    if (notes?.trim()) {
      lines.push(`• Remarques : ${notes.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Hello AMDJ CAR, I would like to confirm my car reservation:',
    `• Reference: ${booking.referenceCode}`,
    `• Name: ${booking.customerName}`,
    `• Phone: ${booking.customerPhone}`,
    `• Branch / Location: ${booking.branchLabel}`,
    `• Vehicle: ${booking.carName} (${booking.carModelYear})`,
    `• Pickup Date: ${booking.pickupDate}`,
    `• Return Date: ${booking.returnDate}`,
    `• Duration: ${booking.days} day(s)`,
    `• Daily Rate: ${booking.dailyRate} MAD`,
    `• Estimated Total: ${booking.estimatedTotal} MAD`,
  ];
  if (notes?.trim()) {
    lines.push(`• Notes: ${notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^\d]/g, '') || '212600517150';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phoneDisplay: string): string {
  const clean = phoneDisplay.replace(/[^\d+]/g, '');
  return `tel:${clean}`;
}
