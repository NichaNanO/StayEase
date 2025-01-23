import React from "react";

interface PromptPayQRCodeProps {
  phoneNumber: string;
  amount?: number;
}

const PromptPayQRCode: React.FC<PromptPayQRCodeProps> = ({
  phoneNumber,
  amount,
}) => {
  console.log("QR Code Props:", { phoneNumber, amount });

  if (!phoneNumber || !amount) {
    console.error("ข้อมูลไม่ครบสำหรับการสร้าง QR Code");
    return <p>ไม่สามารถสร้าง QR Code ได้</p>;
  }

  const ppUrl = `https://promptpay.io/${phoneNumber}/${amount}.png`;
  return (
    <div>
      <img src={ppUrl} alt="PromptPay QR Code" />
    </div>
  );
};


export default PromptPayQRCode;
