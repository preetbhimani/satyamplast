import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'satyamplast7@gmail.com',
    pass: 'cvofjnltqqmkzvlr'
  }
});

export const sendEnquiryEmail = async (enquiry, product = null) => {
  const productInfo = product ? `
    <h3>Product Details:</h3>
    <p><strong>Product:</strong> ${product.name}</p>
    <p><strong>Category:</strong> ${product.category}</p>
  ` : '';

  const mailOptions = {
    from: 'satyamplast7@gmail.com',
    to: 'satyamplast7@gmail.com',
    subject: `New Enquiry from ${enquiry.name}`,
    text: `
New Enquiry Received

Name: ${enquiry.name}
Company: ${enquiry.company}
Email: ${enquiry.email}
Phone: ${enquiry.phone}
Country: ${enquiry.country}

${productInfo}

Message: ${enquiry.message}

Date: ${new Date().toLocaleString()}
    `
  };

  return await transporter.sendMail(mailOptions);
};