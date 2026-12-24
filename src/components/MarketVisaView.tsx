import { ExternalLink } from 'lucide-react';
import { EXPERIENCE_TIERS, SKILL_DEMAND_DATA, SOURCES_LIST } from '../data/seedContent';
import { toPersianDigits } from '../utils/analytics';

export function MarketVisaView() {
  return (
    <div className="space-y-6">
      {/* Executive Visa Summary */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">هلند (اولویت اول)</h2>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">کانال ویزا فعال</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc pr-4">
            <li>سفارت هلند در تهران برای چسب ویزای MVV فعال است (حدود ۱۰ روز کاری).</li>
            <li>کارفرما باید در فهرست اسپانسرهای شناخته‌شده IND باشد (۱۳٬۱۲۱ نهاد).</li>
            <li>آستانه حقوق ۲۰۲۶ (بالای ۳۰ سال): ماهی ۵٬۹۴۲ یورو (سالی ۷۱٬۳۰۴ یورو بدون عیدی ۸٪).</li>
            <li>طرح مالیاتی ۳۰٪ برای متقاضیان جدید از ۲۰۲۷ به ۲۷٪ کاهش می‌یابد.</li>
            <li>همسر و فرزند زیر ۱۸ سال معمولاً هم‌زمان توسط کارفرما ثبت درخواست می‌شوند.</li>
          </ul>
        </article>

        <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">آلمان (اولویت دوم)</h2>
            <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">گلوگاه صف تهران</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc pr-4">
            <li>در تهران حدود ۲۳٬۷۰۰ نفر منتظر وقتند و برای ویزای ملی کاری زمان‌بندی اعلام نشده است.</li>
            <li>آستانه Blaue Karte در ۲۰۲۶: سالی ۵۰٬۷۰۰ یورو عادی و ۴۵٬۹۳۴٫۲۰ یورو برای مشاغل IT.</li>
            <li>راهکار عملی: هدف‌گیری شرکت‌های آلمانی دارای نهاد هلندی (Moss، SoSafe، 1GLOBAL) یا پرسش درباره رویه‌ی تسریع‌شده بند 81a.</li>
            <li>اقامت دائم با کارت آبی: ۲۷ ماه، یا ۲۱ ماه با مدرک آلمانی B1.</li>
            <li>درخواست از ایروان نیازمند ۶ ماه اقامت عادی در ارمنستان است.</li>
          </ul>
        </article>
      </section>

      {/* 17-Ad Skill Demand Chart */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            مقایسه تجربه شما با خواسته‌های ۱۷ آگهی بررسی‌شده
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            اعداد نشان می‌دهد هر مهارت در چند آگهی از ۱۷ آگهی انگلیسی‌زبان تکرار شده است.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {SKILL_DEMAND_DATA.map((item) => {
            const pct = Math.round((item.demand / item.total) * 100);
            const barColor =
              item.status === 'strong'
                ? 'bg-teal-600 dark:bg-teal-500'
                : item.status === 'gap'
                  ? 'bg-amber-600 dark:bg-amber-500'
                  : 'bg-slate-500 dark:bg-slate-400';

            return (
              <div key={item.skill} className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 text-xs">
                <div className="sm:col-span-4 font-medium text-slate-800 dark:text-slate-200">
                  {item.skill}
                </div>
                <div className="sm:col-span-5 flex items-center gap-3">
                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.max(item.demand > 0 ? 4 : 0, pct)}%` }} />
                  </div>
                  <span className="tabular-nums text-slate-600 dark:text-slate-300 w-10 text-left">
                    {toPersianDigits(item.demand)}/{toPersianDigits(item.total)}
                  </span>
                </div>
                <div className="sm:col-span-3 text-slate-500 dark:text-slate-400 sm:text-left">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3-Tier Experience Matrix */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {EXPERIENCE_TIERS.map((tier) => (
          <article key={tier.tier} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{tier.tier}</h3>
            </div>
            <p className="text-[11px] font-medium text-teal-700 dark:text-teal-400">{tier.confidence}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tier.items}</p>
          </article>
        ))}
      </section>

      {/* Sanctions & Sources Directory */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            فهرست منابع رسمی و گزارش‌های کلیدی (بازدید ۲۳ دسامبر ۲۰۲۶)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 whitespace-nowrap">#</th>
                <th className="py-3 px-4">عنوان منبع</th>
                <th className="py-3 px-4 whitespace-nowrap">دسته</th>
                <th className="py-3 px-4 whitespace-nowrap">شاهد</th>
                <th className="py-3 px-4 whitespace-nowrap">لینک</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {SOURCES_LIST.map((src) => (
                <tr key={src.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                  <td className="py-2.5 px-4 tabular-nums text-slate-500">{toPersianDigits(src.id)}</td>
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">{src.title}</td>
                  <td className="py-2.5 px-4 text-slate-500 dark:text-slate-400">{src.group}</td>
                  <td className="py-2.5 px-4 text-teal-700 dark:text-teal-400 font-medium">{src.tag}</td>
                  <td className="py-2.5 px-4">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`باز کردن منبع ${src.id}`}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-teal-700 dark:hover:text-teal-400"
                    >
                      باز کردن
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
