
export interface UploadedImage {
  data: string; // base64 encoded string
  mimeType: string;
}

export interface CheckboxOption {
  id: string;
  label: string;
  description: string;
  promptValue: string;
}
