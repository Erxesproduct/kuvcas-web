import type { DeliveryZoneId, OrderStatusCode, PaymentMethodId } from "./types";

export interface DeliveryZoneConfig {
  id: DeliveryZoneId;
  title: string;
  shortLabel: string;
  window: string;
  feeMnt: number | null;
  description: string;
}

/**
 * Verified directly from kuvcas.com live store configuration (Shop ID 13276):
 * - delivery_options[0]: 9,000 MNT
 * - delivery_rule: 24-48h delivery; orders before 18:00 delivered next morning
 * - pickup_enabled: "1" (Peace Mall 6F 607 & Tara Center 2F B-235, daily 12:00-20:00)
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    id: "ub_standard",
    title: "Улаанбаатар хот дотор хүргэлт",
    shortLabel: "УБ Хүргэлт",
    window: "24–48 цаг (18:00-аас өмнө бол маргааш өглөө)",
    feeMnt: 9000,
    description:
      "Ачааллаас хамааран 24–48 цагийн дотор хүргэнэ. Тухайн өдрийн 18:00 цагаас өмнө захиалбал маргааш өглөө хүргэгдэнэ.",
  },
  {
    id: "pickup_peace_mall",
    title: "PEACE MALL салбараас өөрөө авах",
    shortLabel: "Peace Mall",
    window: "Өдөр бүр 12:00 – 20:00",
    feeMnt: 0,
    description: "Чингэлтэй дүүрэг, 3-р хороо, Peace Mall худалдааны төв, 6 давхар 607.",
  },
  {
    id: "pickup_tara_center",
    title: "TARA CENTER салбараас өөрөө авах",
    shortLabel: "Tara Center",
    window: "Өдөр бүр 12:00 – 20:00",
    feeMnt: 0,
    description: "Хан-Уул дүүрэг, 15-р хороо, Tara Center, 2 давхар B-235.",
  },
  {
    id: "countryside_post",
    title: "Орон нутгийн унаа / шуудан",
    shortLabel: "Орон нутаг",
    window: "Орон нутгийн унаанд тавьж өгнө",
    feeMnt: 9000,
    description: "Улаанбаатар дахь орон нутгийн унаанд хүргэж өгнө (хот доторх хүргэлтийн хөлс 9,000₮).",
  },
];

export const PAYMENT_METHODS: { id: PaymentMethodId; label: string; note: string }[] = [
  { id: "qpay", label: "QPay", note: "Бүх банкны апп-аар шууд төлөх" },
  { id: "pocket_zero", label: "Pocket Zero", note: "Хүүгүй хуваан төлөх" },
  { id: "sono", label: "Sono", note: "Хуваан төлөх үйлчилгээ" },
  { id: "bank_card", label: "Банкны карт / Данс", note: "Карт эсвэл шилжүүлэг" },
];

export interface OrderStatusMeta {
  code: OrderStatusCode;
  label: string;
  description: string;
}

export const ORDER_STATUSES: Record<OrderStatusCode, OrderStatusMeta> = {
  pending_payment: {
    code: "pending_payment",
    label: "Төлбөр хүлээгдэж буй",
    description: "QPay, Pocket Zero, Sono эсвэл дансны төлбөр баталгаажихыг хүлээж байна.",
  },
  confirmed: {
    code: "confirmed",
    label: "Баталгаажсан",
    description: "Төлбөр баталгаажиж захиалга бүртгэгдлээ.",
  },
  packing: {
    code: "packing",
    label: "Савлаж байна",
    description: "Хэмжээ, өнгө болон чанарыг шалган KUVCAS савлагаанд бэлтгэж байна.",
  },
  out_for_delivery: {
    code: "out_for_delivery",
    label: "Хүргэлтэд гарсан",
    description: "24–48 цагийн хүргэлтийн ээлжинд гарсан.",
  },
  ready_for_pickup: {
    code: "ready_for_pickup",
    label: "Салбараас авахад бэлэн",
    description: "Сонгосон Peace Mall эсвэл Tara Center салбараас 12:00–20:00 цагт авах боломжтой.",
  },
  delivered: {
    code: "delivered",
    label: "Хүргэгдсэн",
    description: "Захиалга хэрэглэгчид бүрэн хүлээлгэн өгөгдлөө.",
  },
  size_exchange_72h: {
    code: "size_exchange_72h",
    label: "72 цагийн хэмжээ солилцоо",
    description: "Хэмжээ томдох/жижигдэх тохиолдолд 72 цагийн дотор өөр хэмжээ эсвэл загвараар солиулах хүсэлт.",
  },
};

export function getDeliveryZone(id: DeliveryZoneId): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.id === id) ?? DELIVERY_ZONES[0];
}
