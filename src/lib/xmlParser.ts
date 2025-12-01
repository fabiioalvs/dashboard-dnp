import { PrintStats } from '@/types';

export async function parseXMLFile(file: File): Promise<PrintStats[]> {
  const text = await file.text();
  return parseXMLString(text);
}

export function parseXMLString(xmlString: string): PrintStats[] {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

  const statsElements = xmlDoc.getElementsByTagName('Stats');
  const stats: PrintStats[] = [];

  for (let i = 0; i < statsElements.length; i++) {
    const stat = statsElements[i];

    const getElementText = (tagName: string): string => {
      const element = stat.getElementsByTagName(tagName)[0];
      return element?.textContent || '';
    };

    const getElementNumber = (tagName: string): number => {
      const text = getElementText(tagName);
      return text ? parseFloat(text) : 0;
    };

    stats.push({
      ID: getElementNumber('ID'),
      Date: getElementText('Date'),
      Time: getElementText('Time'),
      Year: getElementNumber('Year'),
      Month: getElementNumber('Month'),
      Day: getElementNumber('Day'),
      Hour: getElementNumber('Hour'),
      DayOfWeek: getElementNumber('DayOfWeek'),
      OrderOid: getElementNumber('OrderOid'),
      OrderLineOid: getElementNumber('OrderLineOid'),
      OrderNumber: getElementNumber('OrderNumber'),
      Product: getElementText('Product'),
      PaperTypeName: getElementText('PaperTypeName'),
      OutputProfile: getElementText('OutputProfile'),
      OutputProfileChannel: getElementText('OutputProfileChannel'),
      PrinterModel: getElementText('PrinterModel'),
      PrinterMediaSize: getElementText('PrinterMediaSize'),
      PrinterMediaClass: getElementText('PrinterMediaClass'),
      MediaInput: getElementText('MediaInput'),
      PaymentType: getElementText('PaymentType'),
      Quantity: getElementNumber('Quantity'),
      OrderDurationInSeconds: getElementNumber('OrderDurationInSeconds'),
      Price: getElementNumber('Price'),
      OperatorCode: getElementText('OperatorCode') || undefined,
      OperatorName: getElementText('OperatorName') || undefined,
    });
  }

  return stats;
}
