export interface ContractDocumentInterface {
    ID: number;
    contractId: number;
    documentType: string; // e.g., 'signature', 'file'
    filePath: string; // or the base64 encoded string for signatures
  }
  