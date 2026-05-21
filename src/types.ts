export interface ProductItem {
  id: string;
  name: string;
  bundleQty: number;
  mtQty: number;
}

export interface ReportData {
  id: string;
  date: string;
  shift: 'A' | 'B' | 'C';
  supervisor: string;
  remarks: string;
  
  products: ProductItem[];

  // Bundle Info
  firstBundleNo: string;
  firstBundleWeight: number | '';
  lastBundleNo: string;
  lastBundleWeight: number | '';

  // Manual inputs for validation
  manualShiftTotalBundle: number | '';
  manualShiftTotalMT: number | '';

  manualCModeBundle: number | '';
  manualCModeMT: number | '';
  manualDModeBundle: number | '';
  manualDModeMT: number | '';
  manualEModeBundle: number | '';
  manualEModeMT: number | '';

  createdAt: string;
  updatedAt: string;
}

export interface ValidationResult {
  isValid: boolean;
  productVsShiftMismatch: boolean;
  modeSumVsShiftMismatch: boolean;
  modeWiseMismatches: {
    'C-Mode': boolean;
    'D-Mode': boolean;
    'E-Mode': boolean;
  };
}
