const nodemailer = require("nodemailer");

async function sendOrderToPerformer(to, msg = ``, date = ``, files = [], subject = `заявка от РСПК дата`) {
  let transporter = nodemailer.createTransport({
    service: "Yandex",
    host: "smtp.yandex.ru",
    port: 465,
    secure: true,
    auth: {
      user: "",// почта с которой будут рассылать письма
      pass: "",// пароль от почты
    },
  });


  let info = await transporter.sendMail({
    from: "",// почта с которой будут рассылать письма
    to: to,
    subject: `${subject} : ${date}`,
    // text:msg,
    html: msg,
    attachments: files,
  });
  console.log(`message sent %s`, info.messageId);
  return info.messageId
}
module.exports = sendOrderToPerformer;
