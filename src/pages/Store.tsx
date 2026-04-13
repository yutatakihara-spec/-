import { Link } from 'react-router-dom';

export default function Store() {
  return (
    <>
      {/* Header */}
      <header className="bg-surface-container py-12 border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">店舗情報・アクセス</h1>
        </div>
      </header>

      {/* Store Info & Map */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Info */}
            <div>
              <h2 className="font-headline text-2xl font-bold text-on-surface mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">storefront</span>
                コットンスペース
              </h2>
              
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/50 p-6 shadow-sm mb-8">
                <dl className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-outline-variant/30 pb-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">所在地</dt>
                    <dd className="text-on-surface-variant mt-1 sm:mt-0">
                      〒020-0000<br />
                      岩手県盛岡市〇〇町1-2-3
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-outline-variant/30 pb-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">電話番号</dt>
                    <dd className="text-on-surface-variant mt-1 sm:mt-0">
                      <a href="tel:019-600-0000" className="text-primary hover:underline text-lg font-medium">019-600-0000</a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-outline-variant/30 pb-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">営業時間</dt>
                    <dd className="text-on-surface-variant mt-1 sm:mt-0">
                      10:00 - 18:00
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-outline-variant/30 pb-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">定休日</dt>
                    <dd className="text-error font-medium mt-1 sm:mt-0">
                      日曜日・祝日
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4 border-b border-outline-variant/30 pb-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">駐車場</dt>
                    <dd className="text-on-surface-variant mt-1 sm:mt-0">
                      店舗前に3台分あり
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="font-bold text-on-surface sm:w-32 shrink-0">資格・許可</dt>
                    <dd className="text-on-surface-variant mt-1 sm:mt-0">
                      一級縫製機械整備技能士 在籍<br />
                      岩手県公安委員会 古物商許可 第〇〇号
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-[400px] lg:h-auto min-h-[400px] bg-surface-container rounded-2xl border border-outline-variant/50 overflow-hidden relative flex items-center justify-center">
              {/* In a real app, embed Google Maps iframe here */}
              <div className="text-center p-6">
                <span className="material-symbols-outlined text-6xl text-outline mb-4">map</span>
                <p className="text-on-surface-variant font-medium">Google Maps 埋め込みエリア</p>
                <p className="text-sm text-outline mt-2">※実際のサイトではここに地図が表示されます</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-surface-container-low">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">お問い合わせ</h2>
            <p className="text-on-surface-variant">
              修理のご相談、商品の在庫確認など、お気軽にお問い合わせください。<br />
              2〜3営業日以内に返信いたします。お急ぎの場合はお電話にてご連絡ください。
            </p>
          </div>

          <div className="bg-surface rounded-3xl p-8 md:p-10 shadow-sm border border-outline-variant/30">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-on-surface mb-2">お名前 <span className="text-error">*</span></label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="山田 太郎"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-on-surface mb-2">電話番号</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="090-0000-0000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-on-surface mb-2">メールアドレス <span className="text-error">*</span></label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="mail@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-bold text-on-surface mb-2">お問い合わせ種別 <span className="text-error">*</span></label>
                <div className="relative">
                  <select 
                    id="category" 
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                    required
                  >
                    <option value="">選択してください</option>
                    <option value="repair">修理・調整について</option>
                    <option value="sales">ミシンの購入について</option>
                    <option value="other">その他のお問い合わせ</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-on-surface mb-2">お問い合わせ内容 <span className="text-error">*</span></label>
                <textarea 
                  id="message" 
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="メーカー名、型番、詳しい症状などをご記入ください。"
                  required
                ></textarea>
              </div>

              <div className="pt-4 text-center">
                <button 
                  type="button" 
                  className="bg-primary text-on-primary px-12 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-colors shadow-md w-full sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('送信機能はデモ版のため動作しません。');
                  }}
                >
                  送信する
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
