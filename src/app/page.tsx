'use client';
import { useState } from "react";

export default function Home() {
  const [CurrentStatus, setCurrentStatus] = useState("");
  const [VisaType, setVisaType] = useState("");
  const [Employer, setEmployer] = useState("");
  const [PriorityDate, setPriorityDate] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const accentColor = "hsl(0,60%,50%)";

  const handleGenerate = async () => {
    const body = {
      current_status: CurrentStatus,
        visa_type: VisaType,
        employer: Employer,
        priority_date: PriorityDate,
    };
        setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body);
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) {
      setOutput("Error: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: accentColor }}>Ai Immigration Status</h1>
          <p className="text-gray-400 text-sm mt-0.5">current_status + visa_type + employer + priority_date</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
          DeepSeek-powered
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Input Panel */}
        <div className="p-6 lg:p-8 flex flex-col gap-5 border-r border-white/5">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Input</div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="current_status">CurrentStatus</label>
              <input
                id="current_status"
                type="text"
                value={CurrentStatus}
                onChange={e => setCurrentStatus(e.target.value)}
                placeholder="Enter current status..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="visa_type">VisaType</label>
              <input
                id="visa_type"
                type="text"
                value={VisaType}
                onChange={e => setVisaType(e.target.value)}
                placeholder="Enter visa type..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="employer">Employer</label>
              <input
                id="employer"
                type="text"
                value={Employer}
                onChange={e => setEmployer(e.target.value)}
                placeholder="Enter employer..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="priority_date">PriorityDate</label>
              <input
                id="priority_date"
                type="text"
                value={PriorityDate}
                onChange={e => setPriorityDate(e.target.value)}
                placeholder="Enter priority date..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
              />
            </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !CurrentStatus || !VisaType || !Employer || !PriorityDate}
            className="rounded-lg py-3 text-sm font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 active:scale-95"
            style={{ backgroundColor: accentColor }}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* Output Panel */}
        <div className="p-6 lg:p-8 flex flex-col gap-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Output</div>
          <div className="flex-1 bg-gray-900/60 border border-white/10 rounded-lg p-5 text-sm text-gray-300 whitespace-pre-wrap overflow-auto prose prose-invert prose-sm max-w-none">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
                Generating response...
              </span>
            ) : output ? (
              output
            ) : (
              <span className="text-gray-600">Response will appear here.</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
