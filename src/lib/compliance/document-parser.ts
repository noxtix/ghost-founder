
export class DocumentParser {
  /**
   * Analyzes the filename to determine the document category.
   * Simple keyword matching for MVP.
   */
  static categorizeDocument(filename: string): string {
    const lowerName = filename.toLowerCase();

    if (lowerName.includes('coi') || lowerName.includes('incorporation') || lowerName.includes('certificate')) {
      return 'Incorporation Documents';
    }
    if (lowerName.includes('moa') || lowerName.includes('aoa')) {
      return 'Charter Documents';
    }
    if (lowerName.includes('gst') || lowerName.includes('return')) {
      return 'GST Filings';
    }
    if (lowerName.includes('pan') || lowerName.includes('tan')) {
      return 'Tax Registrations';
    }
    if (lowerName.includes('balance') || lowerName.includes('statement') || lowerName.includes('financial')) {
      return 'Financials';
    }

    return 'Uncategorized';
  }
}
