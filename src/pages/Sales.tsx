import { Link } from 'react-router-dom';

export default function Sales() {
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium mb-6">
              <span className="material-symbols-outlined text-sm">shopping_bag</span>
              販売・アフターサービス
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-6 leading-tight">
              あなたに最適な一台を。<br />
              <span className="text-secondary">納得いくまで選べる</span>お店です。
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              初心者向けの使いやすいモデルから、プロ仕様の本格的なミシンまで。
              お客様の「作りたい」に合わせて、最適なミシンをご提案します。
              ご購入後の使い方のサポートもお任せください。
            </p>
          </div>
        </div>
      </header>

      {/* Products Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">取り扱いラインナップ</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              各メーカーの最新モデルから、長く愛される定番モデルまで幅広く取り揃えています。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group hover:shadow-md transition-all">
              <div className="aspect-[4/3] bg-surface-container relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1528804431125-842f17de657b?q=80&w=800&auto=format&fit=crop" 
                  alt="家庭用ミシン" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-full text-sm font-medium text-on-surface">
                  初心者〜中級者向け
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">家庭用ミシン</h3>
                <p className="text-on-surface-variant text-sm mb-4">
                  入園・入学準備や、ちょっとした小物作りに。準備が簡単で使いやすいモデルが揃っています。
                </p>
                <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>コンピューターミシン</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>電子ミシン</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>コンパクトミシン</li>
                </ul>
              </div>
            </div>

            {/* Category 2 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group hover:shadow-md transition-all">
              <div className="aspect-[4/3] bg-surface-container relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1605280263929-1c42c62ef169?q=80&w=800&auto=format&fit=crop" 
                  alt="職業用ミシン" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-full text-sm font-medium text-on-surface">
                  上級者・プロ向け
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">職業用ミシン</h3>
                <p className="text-on-surface-variant text-sm mb-4">
                  直線縫いに特化し、パワーとスピード、美しい縫い目を追求した本格派モデル。
                </p>
                <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>厚物縫い対応</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>自動糸切り機能付き</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>アタッチメント豊富</li>
                </ul>
              </div>
            </div>

            {/* Category 3 */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group hover:shadow-md transition-all">
              <div className="aspect-[4/3] bg-surface-container relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop" 
                  alt="ロックミシン" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded-full text-sm font-medium text-on-surface">
                  洋裁・ニット向け
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">ロックミシン</h3>
                <p className="text-on-surface-variant text-sm mb-4">
                  布の端処理や、ニット素材の縫い合わせに必須。既製品のような仕上がりを実現します。
                </p>
                <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>2本針4本糸</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>1本針3本糸</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check</span>カバーステッチミシン</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Try Before Buy Section */}
      <section className="py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1528804431125-842f17de657b?q=80&w=600&auto=format&fit=crop" 
                  alt="試し縫いの様子1" 
                  className="rounded-2xl w-full h-48 object-cover shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1605280263929-1c42c62ef169?q=80&w=600&auto=format&fit=crop" 
                  alt="試し縫いの様子2" 
                  className="rounded-2xl w-full h-48 object-cover shadow-sm mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-6">
                納得いくまで「試し縫い」<br />できます
              </h2>
              <p className="text-on-surface-variant mb-6 leading-relaxed">
                カタログのスペックだけでは、本当の使い心地はわかりません。
                当店では、展示しているミシンを実際に動かして、縫い心地や音、操作性を確かめていただけます。
              </p>
              <div className="bg-surface p-6 rounded-2xl border border-outline-variant/50 mb-8">
                <h4 className="font-bold text-on-surface flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-primary">info</span>
                  試し縫いをご希望の方へ
                </h4>
                <p className="text-sm text-on-surface-variant">
                  普段よく縫う生地（デニム、キルティング、ニットなど）や、使用予定の糸がありましたら、ぜひご持参ください。実際の使用環境に近い状態でテストしていただけます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* After Sales Support */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">安心の購入後サポート</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              「買ったけれど使い方がわからない」ということがないよう、万全のサポート体制を整えています。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-6 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30">
              <div className="w-16 h-16 shrink-0 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">school</span>
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">無料の使い方説明</h3>
                <p className="text-on-surface-variant">
                  ご購入いただいたミシンの基本的な使い方、糸の掛け方、アタッチメントの交換方法などを、ご納得いただけるまで丁寧にご説明します。
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30">
              <div className="w-16 h-16 shrink-0 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">build</span>
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">自社での修理対応</h3>
                <p className="text-on-surface-variant">
                  万が一の故障時も、メーカー送りではなく当店の一級縫製機械整備技能士が直接修理・調整を行います。スピーディーな対応が可能です。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
