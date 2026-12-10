import { useMemo, useState } from 'react';
import type { Vehicle } from '../types';
import { useLang, money } from '../lang';
import { Icon } from './Icon';

export function PaymentCalculator({ vehicles, initialPrice = 9995 }: { vehicles?: Vehicle[]; initialPrice?: number }) {
  const { t, lang } = useLang();
  const priced = (vehicles || []).filter((v) => v.price_num);
  const [vehicleId, setVehicleId] = useState(priced[0]?.id || '');
  const [manual, setManual] = useState(initialPrice);
  const [downPct, setDownPct] = useState(25);
  const [months, setMonths] = useState(24);

  const price = useMemo(() => {
    if (vehicleId) return priced.find((v) => v.id === vehicleId)?.price_num || manual;
    return manual;
  }, [vehicleId, manual, priced]);

  const down = Math.round((price * downPct) / 100);
  const financed = Math.max(0, price - down);
  const biweekly = Math.round(financed / (months * 2));

  return (
    <div className="calc card">
      <div className="calc-head">
        <span className="calc-icon"><Icon name="receipt" size={22} /></span>
        <div>
          <h3>{t.finance.calcTitle}</h3>
          <p>{t.finance.calcSub}</p>
        </div>
      </div>

      <div className="calc-body">
        {priced.length > 0 && (
          <div className="calc-field">
            <label className="field-label">{t.finance.vehicle}</label>
            <select className="field-input" value={vehicleId} onChange={(e) => { setVehicleId(e.target.value); }}>
              {priced.map((v) => (
                <option key={v.id} value={v.id}>{v.title} — {money(v.price_num, lang)}</option>
              ))}
              <option value="">{t.finance.manual}</option>
            </select>
          </div>
        )}

        {(vehicleId === '' || priced.length === 0) && (
          <div className="calc-field">
            <label className="field-label">{t.finance.price}</label>
            <input
              className="field-input"
              inputMode="numeric"
              value={manual}
              onChange={(e) => setManual(Math.max(0, Number(e.target.value.replace(/[^\d]/g, '')) || 0))}
            />
          </div>
        )}

        <div className="calc-field">
          <div className="calc-row-label">
            <label className="field-label">{t.finance.down} ({downPct}%)</label>
            <strong>{money(down, lang)}</strong>
          </div>
          <input className="range" type="range" min={0} max={50} step={5} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} />
          <div className="range-scale"><span>0%</span><span>25%</span><span>50%</span></div>
        </div>

        <div className="calc-field">
          <label className="field-label">{t.finance.term}</label>
          <div className="segmented">
            {[12, 18, 24, 36].map((m) => (
              <button type="button" key={m} className={months === m ? 'active' : ''} onClick={() => setMonths(m)}>
                {m} {lang === 'es' ? 'meses' : 'mo'}
              </button>
            ))}
          </div>
        </div>

        <div className="calc-result">
          <span className="calc-result-label">{t.finance.biweeklyResult}</span>
          <strong className="calc-result-value">{money(biweekly, lang)}</strong>
          <div className="calc-result-split">
            <span>{t.finance.price}: <b>{money(price, lang)}</b></span>
            <span>{t.finance.down}: <b>{money(down, lang)}</b></span>
            <span>{t.finance.totalResult}: <b>{money(financed, lang)}</b></span>
          </div>
        </div>
      </div>
      <p className="calc-note">{t.finance.calcNote}</p>
    </div>
  );
}
