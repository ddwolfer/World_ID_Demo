"use client";

import { IDKitWidget, VerificationLevel, ISuccessResult } from "@worldcoin/idkit";
import { useState } from "react";

interface VerifyResponse {
  success: boolean;
  message?: string;
}

export default function WorldIDWidget() {
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");

  const handleVerify = async (proof: ISuccessResult) => {
    setVerificationStatus("verifying");
    setMessage("正在驗證...");

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(proof),
      });

      const data: VerifyResponse = await response.json();

      if (data.success) {
        setVerificationStatus("success");
        setMessage("驗證成功！你已證明是真人。");
      } else {
        setVerificationStatus("error");
        setMessage(data.message || "驗證失敗，請重試。");
      }
    } catch {
      setVerificationStatus("error");
      setMessage("發生錯誤，請稍後重試。");
    }
  };

  const onSuccess = () => {
    console.log("IDKit widget closed");
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <IDKitWidget
        app_id={process.env.NEXT_PUBLIC_WLD_APP_ID as `app_${string}`}
        action={process.env.NEXT_PUBLIC_WLD_ACTION!}
        onSuccess={onSuccess}
        handleVerify={handleVerify}
        verification_level={VerificationLevel.Orb}
      >
        {({ open }) => (
          <button
            onClick={open}
            disabled={verificationStatus === "verifying"}
            className="px-8 py-4 bg-black text-white rounded-xl font-semibold text-lg
                       hover:bg-gray-800 transition-colors duration-200
                       disabled:bg-gray-400 disabled:cursor-not-allowed
                       shadow-lg hover:shadow-xl"
          >
            {verificationStatus === "verifying" ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                驗證中...
              </span>
            ) : (
              "使用 World ID 驗證"
            )}
          </button>
        )}
      </IDKitWidget>

      {message && (
        <div
          className={`p-4 rounded-lg text-center max-w-md ${
            verificationStatus === "success"
              ? "bg-green-100 text-green-800 border border-green-200"
              : verificationStatus === "error"
              ? "bg-red-100 text-red-800 border border-red-200"
              : "bg-blue-100 text-blue-800 border border-blue-200"
          }`}
        >
          {verificationStatus === "success" && (
            <span className="inline-block mr-2">✓</span>
          )}
          {verificationStatus === "error" && (
            <span className="inline-block mr-2">✗</span>
          )}
          {message}
        </div>
      )}
    </div>
  );
}
