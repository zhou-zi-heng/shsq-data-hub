export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* 顶部导航 */}
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">SHSQ 数据中心</h1>
          <span className="text-sm text-gray-400">YouTube 频道数据监测平台</span>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-6">
        {/* 汇总卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 rounded-lg p-5 border border-gray-800">
            <p className="text-sm text-gray-400">总观看次数</p>
            <p className="text-3xl font-bold mt-1">--</p>
            <p className="text-xs text-gray-500 mt-2">数据接入后显示</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-5 border border-gray-800">
            <p className="text-sm text-gray-400">总展示数</p>
            <p className="text-3xl font-bold mt-1">--</p>
            <p className="text-xs text-gray-500 mt-2">数据接入后显示</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-5 border border-gray-800">
            <p className="text-sm text-gray-400">平均点击率 CTR</p>
            <p className="text-3xl font-bold mt-1">--</p>
            <p className="text-xs text-gray-500 mt-2">数据接入后显示</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-5 border border-gray-800">
            <p className="text-sm text-gray-400">平均观看时长</p>
            <p className="text-3xl font-bold mt-1">--</p>
            <p className="text-xs text-gray-500 mt-2">数据接入后显示</p>
          </div>
        </div>

        {/* 频道列表 */}
        <div className="bg-gray-900 rounded-lg border border-gray-800">
          <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold">频道列表</h2>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md">
              + 连接频道
            </button>
          </div>
          <div className="p-5">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-400 border-b border-gray-800">
                  <th className="pb-3">频道名称</th>
                  <th className="pb-3">观看次数</th>
                  <th className="pb-3">展示数</th>
                  <th className="pb-3">CTR</th>
                  <th className="pb-3">平均时长</th>
                  <th className="pb-3">完播率</th>
                  <th className="pb-3">30s留存</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 py-12">
                    暂无频道，请点击「连接频道」开始
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
