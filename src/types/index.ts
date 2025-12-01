export interface PrintStats {
  ID: number;
  Date: string;
  Time: string;
  Year: number;
  Month: number;
  Day: number;
  Hour: number;
  DayOfWeek: number;
  OrderOid: number;
  OrderLineOid: number;
  OrderNumber: number;
  Product: string;
  PaperTypeName: string;
  OutputProfile: string;
  OutputProfileChannel: string;
  PrinterModel: string;
  PrinterMediaSize: string;
  PrinterMediaClass: string;
  MediaInput: string;
  PaymentType: string;
  Quantity: number;
  OrderDurationInSeconds: number;
  Price: number;
  OperatorCode?: string;
  OperatorName?: string;
}

export interface PrinterInfo {
  PrinterName: string;
  SerialNumber: string;
  ReadableFirmwareVersion: string;
  MediaSize: string;
  LifeCount: string;
  MatteCount: string;
  RemainingPrintsAsString: string;
}

export interface Store {
  name: string;
  path: string;
}
