import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  Search,
  Bell,
  ShieldCheck,
  Wallet,
  Sparkles,
} from "lucide-react";

const MARKET_INDICES = [
  {
    id: "tedpix",
    name: "شاخص کل بورس",
    value: "۲,۳۴۸,۹۱۰",
    change: "+۱۸,۴۲۰ (+۰.۷۹٪)",
    positive: true,
  },
  {
    id: "equal",
    name: "شاخص هم‌وزن",
    value: "۷۸۴,۱۲۰",
    change: "+۵,۹۱۰ (+۰.۷۶٪)",
    positive: true,
  },
  {
    id: "ifb",
    name: "شاخص فرابورس",
    value: "۲۶,۴۹۰",
    change: "-۱۱۰ (-۰.۴۱٪)",
    positive: false,
  },
];

const TOP_SYMBOLS = [
  {
    symbol: "فولاد",
    title: "مبارکه اصفهان",
    price: "۳,۴۲۰ ریال",
    change: "+۳.۸٪",
    positive: true,
    volume: "۴۲.۵M",
    signal: "خرید کم‌ریسک",
  },
  {
    symbol: "شستا",
    title: "تامین اجتماعی",
    price: "۲,۱۸۰ ریال",
    change: "+۲.۴٪",
    positive: true,
    volume: "۶۸.۱M",
    signal: "روند صعودی",
  },
  {
    symbol: "خساپا",
    title: "سایپا",
    price: "۲,۷۹۰ ریال",
    change: "-۱.۶٪",
    positive: false,
    volume: "۸۱.۳M",
    signal: "احتیاط / مقاومت",
  },
  {
    symbol: "فملی",
    title: "ملی صنایع مس ایران",
    price: "۶,۸۵۰ ریال",
    change: "+۴.۲٪",
    positive: true,
    volume: "۳۱.۹M",
    signal: "جریان پول قوی",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("market");
  const [query, setQuery] = useState("");

  const filteredSymbols = TOP_SYMBOLS.filter(
    (item) =>
      item.symbol.includes(query.trim()) || item.title.includes(query.trim())
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#060913] text-slate-100 pb-20">
      {/* هدر بالا */}
      <header className="sticky top-0 z-20 bg-[#0b1021]/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wide text-white">ZAREX</h1>
            <p className="text-[11px] text-slate-400">تحلیل هوشمند بازار سرمایه</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            بازار باز
          </span>
          <button
            type="button"
            aria-label="اعلان‌ها"
            className="p-2 rounded-xl bg-slate-800/70 text-slate-300 hover:text-white"
          >
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 pt-4 space-y-5">
        {activeTab === "market" && (
          <>
            {/* جستجوی نماد */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نماد (مثلاً فولاد، شستا، فملی)..."
                className="w-full bg-[#0f172a] border border-slate-800 focus:border-emerald-500/60 outline-none rounded-2xl pr-10 pl-4 py-2.5 text-sm text-white placeholder:text-slate-500"
              />
            </div>

            {/* شاخص‌های اصلی */}
            <section className="grid grid-cols-1 gap-3">
              {MARKET_INDICES.map((idx) => (
                <div
                  key={idx.id}
                  className="bg-[#0f172a] border border-slate-800/90 rounded-2xl p-3.5 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-400">{idx.name}</p>
                    <p className="text-lg font-bold text-white mt-0.5">{idx.value}</p>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl ${
                      idx.positive
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    }`}
                  >
                    {idx.positive ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    <span dir="ltr">{idx.change}</span>
                  </div>
                </div>
              ))}
            </section>

            {/* دیده‌بان نمادها */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-200">دیده‌بان نمادهای منتخب</h2>
                <span className="text-[11px] text-slate-400">{filteredSymbols.length} نماد</span>
              </div>

              <div className="space-y-2.5">
                {filteredSymbols.map((item) => (
                  <div
                    key={item.symbol}
                    className="bg-[#0f172a] border border-slate-800/90 rounded-2xl p-3.5 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{item.symbol}</span>
                        <span className="text-xs text-slate-400">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
                          حجم: {item.volume}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300">
                          {item.signal}
                        </span>
                      </div>
                    </div>

                    <div className="text-left">
                      <p className="text-sm font-semibold text-white">{item.price}</p>
                      <p
                        dir="ltr"
                        className={`text-xs font-bold mt-1 ${
                          item.positive ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {item.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === "analysis" && (
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400">
              <Sparkles className="w-5 h-5" />
              <h2 className="font-bold text-sm">خلاصه تحلیل هوشمند بازار</h2>
            </div>
            <p className="text-xs leading-6 text-slate-300">
              ورود پول هوشمند به گروه‌های فلزات اساسی و پتروشیمی در نیمه اول معاملات
              مشاهده می‌شود. رعایت حد ضرر و مدیریت سرمایه در نمادهای با نوسان بالا توصیه می‌شود.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>این داده‌ها صرفاً جنبه نمایشی و تحلیلی دارند و توصیه قطعی خرید/فروش نیستند.</span>
            </div>
          </div>
        )}

        {activeTab === "portfolio" && (
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sky-400">
              <Wallet className="w-5 h-5" />
              <h2 className="font-bold text-sm">سبد پیشنهادی ZAREX</h2>
            </div>
            <p className="text-xs leading-6 text-slate-300">
              تخصیص متعادل بین سهام بنیادی با نقدشوندگی بالا و صندوق‌های درآمد ثابت برای
              کاهش نوسان کل پرتفوی.
            </p>
          </div>
        )}
      </main>

      {/* منوی پایین */}
      <nav className="fixed bottom-0 inset-x-0 bg-[#0b1021]/95 backdrop-blur border-t border-slate-800 px-6 py-2.5 flex items-center justify-around">
        <button
          type="button"
          onClick={() => setActiveTab("market")}
          className={`flex flex-col items-center gap-1 text-xs ${
            activeTab === "market" ? "text-emerald-400 font-bold" : "text-slate-400"
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span>بازار</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("analysis")}
          className={`flex flex-col items-center gap-1 text-xs ${
            activeTab === "analysis" ? "text-emerald-400 font-bold" : "text-slate-400"
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span>تحلیل</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("portfolio")}
          className={`flex flex-col items-center gap-1 text-xs ${
            activeTab === "portfolio" ? "text-emerald-400 font-bold" : "text-slate-400"
          }`}
        >
          <Wallet className="w-5 h-5" />
          <span>پرتفو</span>
        </button>
      </nav>
    </div>
  );
}
