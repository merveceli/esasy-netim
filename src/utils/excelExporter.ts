import type { Asset } from '../types/portal';

export const exportAssetsToRichExcel = (assets: Asset[]) => {
  const todayStr = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const tableRowsHtml = assets
    .map((asset, index) => {
      let statusBg = '#d1fae5';
      let statusColor = '#065f46';
      let statusText = 'GÜNCEL';

      if (asset.status === 'OVERDUE') {
        statusBg = '#fee2e2';
        statusColor = '#991b1b';
        statusText = '🚨 GÜNÜ GEÇTİ';
      } else if (asset.status === 'UPCOMING') {
        statusBg = '#fef3c7';
        statusColor = '#92400e';
        statusText = '⚠️ 10 GÜN KALDI';
      }

      const rowBg = index % 2 === 0 ? '#ffffff' : '#f8fafc';

      return `
        <tr style="background-color: ${rowBg};">
          <td style="border: 1px solid #cbd5e1; padding: 10px; font-weight: bold; color: #1e293b;">${asset.buildingName}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; font-weight: bold; color: #2563eb;">${asset.name}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #475569;">${asset.category}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #475569;">${asset.brand} ${asset.model || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #475569;">${asset.location || '-'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; font-weight: bold; color: #0f172a; text-align: center;">${asset.nextMaintenanceDate || '-'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; text-align: center; background-color: ${statusBg}; color: ${statusColor}; font-weight: bold; border-radius: 4px;">
            ${statusText}
          </td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #334155;">${asset.technicianName || '-'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #2563eb; text-align: center;">${asset.technicianPhone || '-'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 10px; color: #475569; text-align: center;">${asset.contractExpiryDate || '-'}</td>
        </tr>
      `;
    })
    .join('');

  const htmlContent = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>Demirbaş ve Bakım Raporu</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { border-collapse: collapse; width: 100%; }
        </style>
      </head>
      <body>
        <div style="background-color: #0f172a; color: #ffffff; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
          <h2 style="margin: 0; font-size: 20px; color: #60a5fa;">🏢 BİNA, DEMİRBAŞ & BAKIM TAKİP PORTALI</h2>
          <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">
            Rapor Oluşturma Tarihi: <strong>${todayStr}</strong> | Toplam Kayıt: <strong>${assets.length} Adet</strong>
          </p>
        </div>

        <table>
          <thead>
            <tr style="background-color: #1e3a8a; color: #ffffff; font-size: 13px; font-weight: bold;">
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">BİNA ADI</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">DEMİRBAŞ CİHAZ</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">KATEGORİ</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">MARKA / MODEL</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">KONUM</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: center;">SONRAKİ BAKIM</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: center;">DURUM ALARMI</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: left;">YETKİLİ SERVİS</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: center;">YETKİLİ TEL</th>
              <th style="border: 1px solid #1e3a8a; padding: 12px; text-align: center;">SÖZLEŞME BİTİŞ</th>
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob(['\ufeff' + htmlContent], {
    type: 'application/vnd.ms-excel;charset=utf-8;'
  });

  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `bina_demirbas_renkli_rapor_${new Date().toISOString().split('T')[0]}.xls`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
