const { sendMail } = require('./sendMail');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

class EmailService {
    constructor() {

        this.templateDir = process.env.EMAIL_TEMPLATE_DIR
            ? path.resolve(process.env.EMAIL_TEMPLATE_DIR)
            : path.join(process.cwd(), 'templates');

        this.templateCache = {}; 
    }

    /**
     * Load template HTML và thay placeholder
     * @param {string} templateName
     * @param {Object} variables
     * @returns {Promise<string>}
     */
    async loadTemplate(templateName, variables = {}) {
        const templatePath = path.join(this.templateDir, `${templateName}.html`);

        // Log để debug khi lỗi
        console.log(`📄 Đang load template từ: ${templatePath}`);

        // Kiểm tra cache
        if (!this.templateCache[templateName]) {
            try {
                const htmlContent = await fs.readFile(templatePath, 'utf8');
                this.templateCache[templateName] = htmlContent;
            } catch (err) {
                throw new Error(
                    `❌ Không tìm thấy hoặc không đọc được template "${templateName}".\n` +
                    `Đường dẫn tìm: ${templatePath}\n` +
                    `Chi tiết lỗi: ${err.message}`
                );
            }
        }

        let html = this.templateCache[templateName];

        for (const key in variables) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            html = html.replace(regex, String(variables[key] ?? ''));
        }

        return html;
    }

    /**
     * Gửi email từ template
     * @param {string} templateName - Tên template
     * @param {string} to - Email người nhận
     * @param {Object} variables - Các giá trị thay placeholder
     * @param {string} subject - Tiêu đề email
     * @returns {Promise<Object>} Kết quả sendMail
     */
    async send(templateName, to, variables, subject) {
        const html = await this.loadTemplate(templateName, variables);
        return await sendMail({ to, subject, html });
    }
}

module.exports = new EmailService();
