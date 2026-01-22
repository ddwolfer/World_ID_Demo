import WorldIDWidget from "@/components/WorldIDWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              World ID Demo
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-md">
              使用 World ID 證明你是真人，無需透露個人身份資訊
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 max-w-lg w-full">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-black dark:bg-white rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white dark:text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                身份驗證
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-center text-sm">
                點擊下方按鈕，使用 World App 掃描 QR Code 完成驗證
              </p>
              <WorldIDWidget />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-4xl">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-2xl mb-2">🔒</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                隱私保護
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                零知識證明技術確保你的身份資訊不會被洩露
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-2xl mb-2">🤖</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                防機器人
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                透過生物特徵驗證，有效防止機器人和假帳號
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <div className="text-2xl mb-2">🌍</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                全球通用
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                一次驗證，跨應用使用，無需重複認證
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
