'use client'
import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('top')

  return (
    <div>
      {/* Header */}
      <header style={{
        background: 'var(--primary)',
        color: 'var(--white)',
        padding: '0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.4rem', fontWeight: 700, letterSpacing: '0.05em' }}>名古屋嬢の台所</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gold)', marginTop: 2 }}>栄店 ｜ 名古屋めし専門</div>
          </div>
          <nav style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {[
              { id: 'top', label: 'トップ' },
              { id: 'menu', label: 'メニュー' },
              { id: 'access', label: '店舗情報' },
              { id: 'contact', label: 'お問い合わせ' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? 'var(--gold)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary)' : 'var(--gold)',
                  border: '1px solid var(--gold)',
                  padding: '6px 14px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'all 0.2s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* TOP PAGE */}
      {activeTab === 'top' && (
        <main>
          {/* Hero */}
          <section style={{
            background: 'linear-gradient(135deg, #4A0E0E 0%, #8B1A1A 50%, #6B1414 100%)',
            color: 'var(--white)',
            padding: '80px 24px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1529566652340-2c41a1eb6d19?w=1400&auto=format&fit=crop&q=60)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
            <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
              <div style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: 16, letterSpacing: '0.2em' }}>— 名古屋の味、ここにあり —</div>
              <h1 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.4, marginBottom: 20 }}>
                名古屋嬢が作る<br />本物の名古屋めし
              </h1>
              <p style={{ fontSize: '1.05rem', opacity: 0.9, marginBottom: 32, lineHeight: 1.9 }}>
                栄の路地裏に佇む隠れ家居酒屋。<br />
                女性スタッフが心を込めて作る、懐かしくて新しい名古屋の味。
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => setActiveTab('contact')} style={{ background: 'var(--gold)', color: 'var(--primary)', border: 'none', padding: '14px 32px', borderRadius: 4, fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
                  ご予約・お問い合わせ
                </button>
                <button onClick={() => setActiveTab('menu')} style={{ background: 'transparent', color: 'var(--white)', border: '2px solid var(--gold)', padding: '14px 32px', borderRadius: 4, fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>
                  メニューを見る
                </button>
              </div>
            </div>
          </section>

          {/* Features */}
          <section style={{ padding: '64px 24px', maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', fontFamily: "'Noto Serif JP', serif", fontSize: '1.8rem', marginBottom: 8, color: 'var(--primary)' }}>当店の特徴</h2>
            <div style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: 48 }}>名古屋嬢の台所だけの魅力</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
              {[
                { icon: '🍜', title: '本格名古屋めし', desc: '味噌煮込みうどん、味噌カツ、手羽先など、地元愛あふれる料理を職人の技で。' },
                { icon: '👩', title: '女性スタッフ運営', desc: '名古屋嬢ならではのホスピタリティ。おひとり様から大人数まで温かくお迎えします。' },
                { icon: '📺', title: 'TV・メディア掲載', desc: '地元テレビや雑誌に多数取り上げられた人気店。話題の名店をぜひご体験ください。' },
                { icon: '🏮', title: '隠れ家の雰囲気', desc: '栄の路地裏に佇む落ち着いた空間。デートから女子会、接待まで幅広くご利用いただけます。' },
              ].map(f => (
                <div key={f.title} style={{ background: 'var(--white)', borderRadius: 8, padding: 28, textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', borderTop: '3px solid var(--primary)' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{f.icon}</div>
                  <h3 style={{ fontFamily: "'Noto Serif JP', serif", marginBottom: 10, color: 'var(--primary)' }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.8 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section style={{ background: 'var(--primary)', color: 'var(--white)', padding: '56px 24px', textAlign: 'center' }}>
            <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.6rem', marginBottom: 16 }}>まずはお気軽にご連絡ください</h2>
            <p style={{ opacity: 0.9, marginBottom: 28 }}>お電話・SNS DM にて承っております</p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:050-5494-7186" style={{ background: 'var(--gold)', color: 'var(--primary)', padding: '14px 28px', borderRadius: 4, textDecoration: 'none', fontWeight: 700, display: 'inline-block' }}>
                📞 050-5494-7186
              </a>
              <a href="https://twitter.com/nagoyanoomise" target="_blank" rel="noopener noreferrer" style={{ background: 'transparent', color: 'var(--gold)', border: '2px solid var(--gold)', padding: '14px 28px', borderRadius: 4, textDecoration: 'none', fontWeight: 600 }}>
                Twitter DM
              </a>
            </div>
          </section>
        </main>
      )}

      {/* MENU PAGE */}
      {activeTab === 'menu' && (
        <main style={{ padding: '56px 24px', maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', textAlign: 'center', color: 'var(--primary)', marginBottom: 8 }}>メニュー</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: 48 }}>素材にこだわった本格名古屋めし</p>
          {[
            {
              category: '🍜 名古屋めし',
              items: [
                { name: '味噌煮込みうどん', price: '¥1,100' },
                { name: '味噌カツ定食', price: '¥1,200' },
                { name: '手羽先唐揚げ（5本）', price: '¥680' },
                { name: 'ひつまぶし風茶漬け', price: '¥1,500' },
                { name: '台所特製どて煮', price: '¥580' },
              ]
            },
            {
              category: '🥗 家庭料理',
              items: [
                { name: '季節の煮物盛り合わせ', price: '¥680' },
                { name: 'だし巻き卵', price: '¥480' },
                { name: '豆腐ステーキ 名古屋味噌仕立て', price: '¥580' },
                { name: '野菜の天ぷら盛り合わせ', price: '¥780' },
              ]
            },
            {
              category: '🍶 お飲み物',
              items: [
                { name: '生ビール', price: '¥580' },
                { name: '地酒（杯）', price: '¥500〜' },
                { name: '焼酎各種', price: '¥450〜' },
                { name: 'ソフトドリンク', price: '¥350〜' },
              ]
            },
            {
              category: '🍚 〆の一品',
              items: [
                { name: '台所の名古屋めし茶漬け', price: '¥680' },
                { name: 'みそラーメン', price: '¥780' },
                { name: 'おにぎり 2個', price: '¥380' },
              ]
            },
          ].map(section => (
            <div key={section.category} style={{ marginBottom: 40 }}>
              <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.2rem', color: 'var(--primary)', borderBottom: '2px solid var(--gold)', paddingBottom: 8, marginBottom: 16 }}>
                {section.category}
              </h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {section.items.map(item => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--white)', borderRadius: 6, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <span>{item.name}</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', textAlign: 'center' }}>※価格は税込表示です。季節・仕入れにより変更する場合がございます。</p>
        </main>
      )}

      {/* ACCESS PAGE */}
      {activeTab === 'access' && (
        <main style={{ padding: '56px 24px', maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', textAlign: 'center', color: 'var(--primary)', marginBottom: 8 }}>店舗情報・アクセス</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: 48 }}>栄の路地裏でお待ちしております</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
            <div style={{ background: 'var(--white)', borderRadius: 8, padding: 32, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
              {[
                { label: '店名', value: '名古屋嬢の台所 栄店' },
                { label: '住所', value: '愛知県名古屋市中区栄3-9-22\nグランドビル 3F' },
                { label: '電話', value: '050-5494-7186' },
                { label: '営業時間', value: '17:00〜23:30\n（L.O. 23:00）' },
                { label: '定休日', value: '不定休（SNSでご確認ください）' },
                { label: '席数', value: '約25席' },
                { label: '貸切', value: 'ご相談ください（〜25名）' },
                { label: '最寄り駅', value: '地下鉄東山線「栄」駅 徒歩5分' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: '1px solid #F0E8E0' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 600, minWidth: 80, fontSize: '0.9rem' }}>{row.label}</span>
                  <span style={{ color: 'var(--text)', whiteSpace: 'pre-line', fontSize: '0.95rem' }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ background: '#E8DDD0', borderRadius: 8, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: 'var(--text-light)' }}>
                📍 Google マップ（実装時に埋め込み）
              </div>
              <div style={{ background: 'var(--primary)', color: 'var(--white)', borderRadius: 8, padding: 20, textAlign: 'center' }}>
                <p style={{ marginBottom: 12 }}>ご予約はお電話またはTwitter DMにて</p>
                <a href="tel:050-5494-7186" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem' }}>
                  📞 050-5494-7186
                </a>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* CONTACT PAGE */}
      {activeTab === 'contact' && (
        <main style={{ padding: '56px 24px', maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', textAlign: 'center', color: 'var(--primary)', marginBottom: 8 }}>お問い合わせ</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: 48 }}>ご予約・ご不明点はお気軽に</p>
          <div style={{ display: 'grid', gap: 16, marginBottom: 48 }}>
            {[
              { method: '📞 お電話', value: '050-5494-7186', note: '営業時間内にお電話ください', href: 'tel:050-5494-7186', btnText: '電話する' },
              { method: '🐦 Twitter DM', value: '@nagoyanoomise', note: 'メッセージをお送りください', href: 'https://twitter.com/nagoyanoomise', btnText: 'DMを送る' },
            ].map(c => (
              <div key={c.method} style={{ background: 'var(--white)', borderRadius: 8, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: 4 }}>{c.method}</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)', marginBottom: 4 }}>{c.value}</div>
                  <div style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{c.note}</div>
                </div>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ background: 'var(--primary)', color: 'var(--white)', padding: '10px 20px', borderRadius: 4, textDecoration: 'none', fontWeight: 600 }}>
                  {c.btnText}
                </a>
              </div>
            ))}
          </div>
          <div style={{ background: '#F9F0E8', borderRadius: 8, padding: 24, fontSize: '0.9rem', color: 'var(--text-light)' }}>
            <p style={{ marginBottom: 8 }}>🗓 <strong>ご予約について</strong></p>
            <p>お席のご予約は当日も承っております。団体様（6名以上）は事前にご連絡いただけますとスムーズにご案内できます。</p>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer style={{ background: '#1A0A0A', color: '#B0A090', padding: '32px 24px', textAlign: 'center', marginTop: 40 }}>
        <p style={{ fontFamily: "'Noto Serif JP', serif", marginBottom: 8 }}>名古屋嬢の台所 栄店</p>
        <p style={{ fontSize: '0.85rem' }}>〒460-0008 愛知県名古屋市中区栄3-9-22 グランドビル 3F</p>
        <p style={{ fontSize: '0.85rem', marginTop: 4 }}>TEL: 050-5494-7186</p>
        <p style={{ fontSize: '0.75rem', marginTop: 16, opacity: 0.6 }}>© 2024 名古屋嬢の台所 All Rights Reserved.</p>
      </footer>
    </div>
  )
}
