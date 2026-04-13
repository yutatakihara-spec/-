import { Link } from 'react-router-dom';

export default function Repair() {
  return (
    <>
      {/* Hero Section */}
      <header className="bg-surface-container py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,97.1,-2.6C97.4,12.9,92,28.5,82.5,41.5C73,54.5,59.4,64.9,44.9,71.7C30.4,78.5,15.2,81.7,0.1,81.5C-15,81.3,-30,77.7,-43.3,70.3C-56.6,62.9,-68.2,51.7,-76.1,38.5C-84,25.3,-88.2,10.1,-87.3,-4.8C-86.4,-19.7,-80.4,-34.3,-71.4,-46.2C-62.4,-58.1,-50.4,-67.3,-37.2,-74.8C-24,-82.3,-9.6,-88.1,3.2,-92.8C16,-97.5,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-sm font-medium mb-6">
              <span className="material-symbols-outlined text-sm">build</span>
              修理・調整
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-6 leading-tight">
              大切なミシン、<br />
              <span className="text-primary">あきらめないで</span>ください。
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              「古いから直らないかも」「他店で断られた」そんなミシンも、一度当店にご相談ください。
              一級縫製機械整備技能士が、長年の経験と技術で丁寧に診断・修理いたします。
            </p>
          </div>
        </div>
      </header>

      {/* Problems Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">こんな症状はありませんか？</h2>
            <p className="text-on-surface-variant">少しでも異常を感じたら、無理に使用せずご相談ください。</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-error/20 shadow-sm">
              <span className="material-symbols-outlined text-error text-3xl mb-4">warning</span>
              <h3 className="font-bold text-on-surface mb-2">糸のトラブル</h3>
              <ul className="text-sm text-on-surface-variant space-y-1">
                <li>・糸調子が合わない</li>
                <li>・糸がよく切れる</li>
                <li>・裏の糸が絡まる</li>
              </ul>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-error/20 shadow-sm">
              <span className="material-symbols-outlined text-error text-3xl mb-4">volume_up</span>
              <h3 className="font-bold text-on-surface mb-2">音・動きの異常</h3>
              <ul className="text-sm text-on-surface-variant space-y-1">
                <li>・ガタガタと異音がする</li>
                <li>・動きが重い、遅い</li>
                <li>・モーター音だけして動かない</li>
              </ul>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-error/20 shadow-sm">
              <span className="material-symbols-outlined text-error text-3xl mb-4">hardware</span>
              <h3 className="font-bold text-on-surface mb-2">針・部品のトラブル</h3>
              <ul className="text-sm text-on-surface-variant space-y-1">
                <li>・針がよく折れる</li>
                <li>・布が進まない</li>
                <li>・部品が外れた、欠けた</li>
              </ul>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-error/20 shadow-sm">
              <span className="material-symbols-outlined text-error text-3xl mb-4">power_off</span>
              <h3 className="font-bold text-on-surface mb-2">電源・電気系統</h3>
              <ul className="text-sm text-on-surface-variant space-y-1">
                <li>・電源が入らない</li>
                <li>・ランプが点かない</li>
                <li>・エラー表示が出る</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Repair Flow */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">修理の流れ</h2>
            <p className="text-on-surface-variant">お見積りまでは無料です。安心してお任せください。</p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant/50 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {/* Step 1 */}
              <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 text-center relative">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-10 shadow-md">1</div>
                <h3 className="font-bold text-on-surface mb-2">ご相談・お持ち込み</h3>
                <p className="text-sm text-on-surface-variant">
                  店頭へ直接お持ち込みいただくか、お電話でご相談ください。盛岡市近郊は出張引き取りも可能です。
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 text-center relative">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-10 shadow-md">2</div>
                <h3 className="font-bold text-on-surface mb-2">診断・お見積り</h3>
                <p className="text-sm text-on-surface-variant">
                  技能士が症状を確認し、修理に必要な作業と部品、費用のお見積りをご提示します。（ここまで無料）
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 text-center relative">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-10 shadow-md">3</div>
                <h3 className="font-bold text-on-surface mb-2">修理・調整作業</h3>
                <p className="text-sm text-on-surface-variant">
                  お見積りにご納得いただけましたら、作業を開始します。内部の清掃・注油も合わせて行います。
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/30 text-center relative">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-10 shadow-md">4</div>
                <h3 className="font-bold text-on-surface mb-2">お引き渡し</h3>
                <p className="text-sm text-on-surface-variant">
                  試し縫いをしていただき、正常に動作することを確認の上、お引き渡しとなります。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Price Guide */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">修理料金の目安</h2>
            <p className="text-on-surface-variant">
              ※実際の料金は、ミシンの種類や故障の程度、交換部品の有無によって異なります。<br />
              必ず事前にお見積りをご提示いたします。
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/50 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/50">
                  <th className="py-4 px-6 font-bold text-on-surface">ミシンの種類</th>
                  <th className="py-4 px-6 font-bold text-on-surface">基本調整・点検</th>
                  <th className="py-4 px-6 font-bold text-on-surface">分解修理（オーバーホール）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                <tr className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-on-surface">コンパクトミシン</td>
                  <td className="py-4 px-6 text-on-surface-variant">3,300円〜</td>
                  <td className="py-4 px-6 text-on-surface-variant">8,800円〜</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-on-surface">電子・コンピューターミシン</td>
                  <td className="py-4 px-6 text-on-surface-variant">4,400円〜</td>
                  <td className="py-4 px-6 text-on-surface-variant">11,000円〜</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-on-surface">ロックミシン</td>
                  <td className="py-4 px-6 text-on-surface-variant">4,400円〜</td>
                  <td className="py-4 px-6 text-on-surface-variant">13,200円〜</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-on-surface">職業用ミシン</td>
                  <td className="py-4 px-6 text-on-surface-variant">5,500円〜</td>
                  <td className="py-4 px-6 text-on-surface-variant">16,500円〜</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-on-surface-variant mt-4 text-right">※価格はすべて税込です。※部品代は別途かかります。</p>
        </div>
      </section>
    </>
  );
}
