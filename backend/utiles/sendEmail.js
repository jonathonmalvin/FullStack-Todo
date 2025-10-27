const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({ //email send korar jonno
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (email,token) => {
    //email verification er jonno token create kora holo
    const verifyLink = `${process.env.CLIENT_URL}/verification/${token}`//email er link ta create kora holo
     await transporter.sendMail({ //email send kora holo
        from: process.env.EMAIL_USER,
        to: email,
        subject:`please verify your email`,
        html: `<h3>Click on the link below to verify your account: <a href = ${verifyLink}> Verify Mail </a></h3>`
    })
}

module.exports = sendEmail;