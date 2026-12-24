import React from 'react';

/** Crash screen: shows what went wrong (to copy into a bug report) in place of a blank or frozen page. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div role="alert" className="w-screen h-screen flex items-center justify-center bg-[#06101E] text-slate-100 p-6">
        <div className="max-w-2xl w-full border border-red-500/60 rounded-lg bg-[#071322] p-5 space-y-3 font-mono text-sm">
          <h1 className="text-red-300 font-bold text-base">⚠️ 遊戲發生錯誤，已停止執行</h1>
          <p className="text-slate-300">請複製以下訊息回報，再重新載入。</p>
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-all bg-black/40 rounded p-3 text-xs text-slate-300 select-text">
            {error.stack ?? error.message}
          </pre>
          <button type="button" onClick={() => window.location.reload()} className="px-4 py-2 rounded bg-[#1976D2] hover:bg-[#2196F3] font-bold">
            重新載入
          </button>
        </div>
      </div>
    );
  }
}
