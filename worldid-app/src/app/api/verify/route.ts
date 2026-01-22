import { NextRequest, NextResponse } from "next/server";

interface VerifyRequest {
  merkle_root: string;
  nullifier_hash: string;
  proof: string;
  verification_level: string;
}

interface WorldcoinVerifyResponse {
  success: boolean;
  code?: string;
  detail?: string;
  attribute?: string | null;
}

export async function POST(request: NextRequest) {
  try {
    const body: VerifyRequest = await request.json();
    const { merkle_root, nullifier_hash, proof, verification_level } = body;

    // 驗證必要欄位
    if (!merkle_root || !nullifier_hash || !proof) {
      return NextResponse.json(
        { success: false, message: "缺少必要的驗證參數" },
        { status: 400 }
      );
    }

    const app_id = process.env.NEXT_PUBLIC_WLD_APP_ID;
    const action = process.env.NEXT_PUBLIC_WLD_ACTION;

    if (!app_id || !action) {
      console.error("Missing environment variables");
      return NextResponse.json(
        { success: false, message: "伺服器設定錯誤" },
        { status: 500 }
      );
    }

    // 呼叫 World ID API 進行驗證
    const verifyResponse = await fetch(
      `https://developer.worldcoin.org/api/v2/verify/${app_id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          merkle_root,
          nullifier_hash,
          proof,
          verification_level,
          action,
        }),
      }
    );

    const verifyData: WorldcoinVerifyResponse = await verifyResponse.json();

    if (verifyResponse.ok && verifyData.success) {
      // 驗證成功
      // 在這裡可以執行額外的業務邏輯，例如：
      // - 記錄已驗證的用戶
      // - 發放獎勵或權限
      // - 更新資料庫

      return NextResponse.json({
        success: true,
        message: "驗證成功",
        nullifier_hash, // 可用於識別唯一用戶（不洩露身份）
      });
    } else {
      // 驗證失敗
      console.error("World ID verification failed:", verifyData);

      let errorMessage = "驗證失敗";
      if (verifyData.code === "invalid_proof") {
        errorMessage = "無效的驗證證明";
      } else if (verifyData.code === "already_verified") {
        errorMessage = "此用戶已經驗證過了";
      } else if (verifyData.detail) {
        errorMessage = verifyData.detail;
      }

      return NextResponse.json(
        { success: false, message: errorMessage },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { success: false, message: "驗證過程發生錯誤" },
      { status: 500 }
    );
  }
}
