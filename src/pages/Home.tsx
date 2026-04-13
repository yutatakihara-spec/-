import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-surface-container overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1605280263929-1c42c62ef169?q=80&w=2070&auto=format&fit=crop" 
            alt="ミシンで縫い物をしている様子" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary-container text-on-primary-container text-sm font-medium mb-6">
              岩手県盛岡市のミシン専門店
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface leading-tight mb-6">
              あなたの「縫いたい」を<br />
              <span className="text-primary">確かな技術</span>でサポート
            </h1>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
              1998年の創業以来、地域に根ざしたミシン専門店として、
              販売から修理、使い方のアドバイスまで、お客様のソーイングライフを総合的にサポートしています。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/repair" className="bg-primary text-on-primary px-8 py-4 rounded-full font-medium text-center hover:bg-primary/90 transition-colors shadow-md flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">build</span>
                修理・調整を依頼する
              </Link>
              <Link to="/sales" className="bg-surface text-primary border border-outline px-8 py-4 rounded-full font-medium text-center hover:bg-surface-variant transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">shopping_bag</span>
                ミシンを探す
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">コットンスペースが選ばれる理由</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              長年の経験と確かな技術で、お客様一人ひとりに寄り添ったサービスを提供します。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-secondary-container text-on-secondary-container rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">一級縫製機械整備技能士</h3>
              <p className="text-on-surface-variant leading-relaxed">
                国家資格である一級縫製機械整備技能士が在籍。メーカー問わず、あらゆるミシンの修理・調整に確かな技術で対応いたします。
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-tertiary-container text-on-tertiary-container rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">丁寧なアフターサポート</h3>
              <p className="text-on-surface-variant leading-relaxed">
                ご購入後の使い方の説明から、日々のメンテナンス方法まで。ミシンを長くご愛用いただけるよう、末長くサポートいたします。
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface mb-3">豊富な展示と試し縫い</h3>
              <p className="text-on-surface-variant leading-relaxed">
                店内には各メーカーの最新モデルから定番モデルまで多数展示。実際に布を持参しての試し縫いも大歓迎です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-6">
                ミシンのことなら<br />何でもご相談ください
              </h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                「糸調子が合わない」「異音がする」「動かなくなった」といった修理のご相談から、
                「入園準備でミシンが欲しい」「厚物が縫えるミシンを探している」といったご購入の相談まで、
                専門スタッフが丁寧に対応いたします。
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                  <span className="text-on-surface">全メーカー対応の修理・オーバーホール</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                  <span className="text-on-surface">家庭用・職業用・工業用ミシンの販売</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                  <span className="text-on-surface">ミシン糸、針、ボビンなどの消耗品販売</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                  <span className="text-on-surface">出張修理・配達サービス（盛岡市近郊）</span>
                </li>
              </ul>
              
              <Link to="/store" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                サービス詳細を見る
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1528804431125-842f17de657b?q=80&w=2080&auto=format&fit=crop" 
                  alt="ミシンの修理作業" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-surface p-6 rounded-2xl shadow-lg border border-outline-variant/30 max-w-xs hidden sm:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined">workspace_premium</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">創業25年以上</p>
                    <p className="text-sm text-on-surface-variant">信頼と実績</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-on-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,100 C20,0 50,100 100,0 L100,100 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-6">ミシンの調子がおかしいな？と思ったら</h2>
          <p className="text-primary-fixed mb-10 text-lg">
            お見積りは無料です。まずはお気軽にお電話またはご来店でご相談ください。
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <div className="bg-on-primary text-primary px-8 py-4 rounded-full font-bold text-xl flex items-center gap-3 shadow-lg">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>call</span>
              019-600-0000
            </div>
            <Link to="/store#contact" className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full font-medium hover:bg-on-primary/10 transition-colors">
              お問い合わせフォーム
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
