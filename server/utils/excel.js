import ExcelJS from 'exceljs';

export const generateProductExcel = async (products) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Products');

  // Add headers
  worksheet.columns = [
    { header: 'Name', key: 'name', width: 30 },
    { header: 'Category', key: 'category', width: 20 },
    { header: 'Package Size', key: 'packageSize', width: 15 },
    { header: 'Status', key: 'status', width: 10 },
    { header: 'Created At', key: 'createdAt', width: 20 }
  ];

  // Add data
  products.forEach(product => {
    worksheet.addRow({
      name: product.name,
      category: product.category,
      packageSize: product.packageSize,
      status: product.status,
      createdAt: product.createdAt.toLocaleDateString()
    });
  });

  // Style headers
  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFE0E0E0' }
  };

  return workbook;
};

export const generateEnquiryExcel = async (enquiries) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Enquiries');

  // Add headers
  worksheet.columns = [
    { header: 'Name', key: 'name', width: 20 },
    { header: 'Company', key: 'company', width: 25 },
    { header: 'Email', key: 'email', width: 30 },
    { header: 'Phone', key: 'phone', width: 15 },
    { header: 'Product', key: 'productName', width: 25 },
    { header: 'Country', key: 'country', width: 15 },
    { header: 'Status', key: 'status', width: 12 },
    { header: 'Created At', key: 'createdAt', width: 20 }
  ];

  // Add data
  enquiries.forEach(enquiry => {
    worksheet.addRow({
      name: enquiry.name,
      company: enquiry.company,
      email: enquiry.email,
      phone: enquiry.phone,
      productName: enquiry.productId?.name || 'General Enquiry',
      country: enquiry.country,
      status: enquiry.status,
      createdAt: enquiry.createdAt.toLocaleDateString()
    });
  });

  // Style headers
  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFE0E0E0' }
  };

  return workbook;
};