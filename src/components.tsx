import { Coins, Crosshair, Flame, Heart, Shield, Sparkles, Swords } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { cardInfo, rarities, stats, type Owned } from './game'
import { artwork } from './assets'

export function Logo({ size = 34 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true"><path d="M22 2.8 39 13v18L22 41.2 5 31V13Z" fill="#11223f" stroke="#318fff" strokeWidth="1.4"/><path d="M22 7.3 35 15v14l-13 7.7L9 29V15Z" fill="none" stroke="#5fb4ff" strokeOpacity=".4"/><path d="M22 10.2 26 18l7.8 4-7.8 4-4 7.8-4-7.8-7.8-4 7.8-4Z" fill="#80caff"/><path d="M22 16.7 27.3 22 22 27.3 16.7 22Z" fill="#193769"/></svg>
}
export function Gold({ amount }: { amount: number }) {
  return <span className="gold"><Coins size={17} aria-hidden="true" /><span>{amount.toLocaleString('zh-CN')}</span></span>
}
export function SectionTitle({ label, title, action }: { label?: string, title: string, action?: ReactNode }) {
  return <div className="section-title"><div>{label && <span className="eyebrow">{label}</span>}<h2>{title}</h2></div>{action}</div>
}
export function CardFace({ card, compact = false, selected = false, disabled = false, onClick, badge }: {
  card: Owned, compact?: boolean, selected?: boolean, disabled?: boolean, onClick?: () => void, badge?: ReactNode,
}) {
  const info = cardInfo(card.id)
  const value = stats(card)
  const roleIcons = { 输出: Flame, 守护: Shield, 治疗: Heart, 控制: Crosshair }
  const Icon = roleIcons[info.role]
  const className = 'character-card ' + (compact ? 'compact ' : '') + (selected ? 'selected ' : '') + (rarities.indexOf(info.rarity) >= 2 ? 'foil' : '')
  const style = { '--card-tone': info.color, '--portrait': 'url(' + artwork(info.portrait) + ')' } as CSSProperties
  const content = <>
    <span className="card-top"><span className="rarity">{info.rarity}</span>{badge ?? <span className="card-level">LV. {card.level}</span>}</span>
    <span className="card-content"><span className="card-role"><Icon size={12} /> {info.role}</span><strong>{info.name}</strong>{!compact && <span className="card-stats"><span><Swords size={13} />{value.atk}</span><span><Shield size={13} />{value.def}</span><span><Heart size={13} />{value.hp}</span></span>}</span>
  </>
  return onClick ? <button className={className} data-finish={info.treatment} style={style} onClick={onClick} disabled={disabled} aria-pressed={selected} aria-label={info.name + ' LV.' + card.level}>{content}</button> : <div className={className} data-finish={info.treatment} style={style}>{content}</div>
}
export function Health({ hp, max, enemy = false }: { hp: number, max: number, enemy?: boolean }) {
  return <div className={'health ' + (enemy ? 'enemy' : '')}><span style={{ width: Math.max(0, hp / max * 100) + '%' }} /><b>{Math.ceil(hp)} / {max}</b></div>
}
export function PackArt({ level }: { level: number }) {
  return <div className="pack-art"><span>星铠补给</span><div><Sparkles size={37} strokeWidth={1.2} /></div><strong>{String(level).padStart(2, '0')}</strong><span>ASTRAL ARMOR</span></div>
}
