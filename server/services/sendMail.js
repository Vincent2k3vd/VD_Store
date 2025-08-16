const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');
const dotenv = require('dotenv');
dotenv.config();

// Khởi tạo client AWS SES
const sesClient = new SESClient({
    region: process.env.AWS_KEY_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_KEY
    }
});

/**
 * Gửi email qua AWS SES
 * @param {Object} options - Thông tin email
 * @param {string} options.to - Email người nhận
 * @param {string} options.subject - Tiêu đề email
 * @param {string} options.html - Nội dung HTML của email
 * @returns {Promise<Object>} - Kết quả phản hồi từ AWS SES
 */
const sendMail = async ({ to, subject, html }) => {
    // Validate dữ liệu đầu vào
    if (!to || !subject || !html) {
        throw new Error("Vui lòng cung cấp đầy đủ thông tin: email người nhận, tiêu đề và nội dung.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
        throw new Error("Email người nhận không hợp lệ.");
    }

    const params = {
        Destination: {
            ToAddresses: [to],
        },
        Message: {
            Body: {
                Html: {
                    Charset: "UTF-8",
                    Data: html
                }
            },
            Subject: {
                Charset: "UTF-8",
                Data: subject
            }
        },
        Source: process.env.EMAIL_FROM
    };

    try {
        const command = new SendEmailCommand(params);
        const response = await sesClient.send(command);
        console.log(`📧 Email đã gửi thành công tới ${to}`);
        return response;
    } catch (error) {
        console.error("❌ Lỗi khi gửi email:", error.message || error);
        throw new Error("Không thể gửi email, vui lòng thử lại sau.");
    }
};

module.exports = { sendMail };
