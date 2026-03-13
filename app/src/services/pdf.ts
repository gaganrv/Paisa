import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export const generateAndSharePdf = async (html: string, fileName: string) => {
  const { uri } = await Print.printToFileAsync({ html, base64: false });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf', dialogTitle: `Share ${fileName}` });
  }
  return uri;
};
