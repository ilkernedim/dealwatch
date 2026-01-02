import nodemailer from 'nodemailer';

export async function sendNotificationEmail(email: string, productTitle: string, currentPrice: number, oldPrice: number, url: string) {
  try {
    console.log(`📧 SENDING EMAIL -> To: ${email}`);
    console.log(`Subject: PRICE DROP ALERT! ${productTitle}`);
    console.log(`Body: Price dropped from ${oldPrice} TL to ${currentPrice} TL! Link: ${url}`);
    
    return true;
  } catch (error) {
    console.error("Mail error:", error);
    return false;
  }
}