import { useState, useEffect } from "react";

const API = "http://localhost:88";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Nunito', sans-serif;
    background: linear-gradient(135deg, orange, white);
    min-height: 100vh;
    padding: 16px;
  }

  .container {
    width: 90%;
    margin: 0 auto;
  }

  .panel {
    margin-bottom: 12px;
  }

  .panel-title {
    background: bisque;
    font-weight: 700;
    border: 1px solid #aaa;
    padding: 5px 10px;
    border-radius: 0 10px 0 0;
    display: inline-block;
    margin-bottom: 0;
  }

  .panel-list {
    display: flex;
    flex-direction: row;
    gap: 10px;
    overflow-x: auto;
    background: rgba(255, 165, 0, 0.25);
    border: 1px solid #aaa;
    border-top: none;
    padding: 10px;
    margin-bottom: 10px;
    scrollbar-width: thin;
    scrollbar-color: brown orange;
  }

  .panel-list::-webkit-scrollbar {
    height: 6px;
  }
  .panel-list::-webkit-scrollbar-track {
    background: orange;
  }
  .panel-list::-webkit-scrollbar-thumb {
    background: brown;
  }

  /* Osztályok */
  .osztaly-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .ofo-kep {
    width: 150px;
    height: 150px;
    object-fit: cover;
    border: 1px solid black;
    border-radius: 15px;
    cursor: pointer;
    transition: box-shadow 0.2s;
    display: block;
  }
  .ofo-kep:hover {
    box-shadow: 0 0 10px black;
  }

  .osztaly-btn {
    width: 150px;
    padding: 5px 0;
    background: bisque;
    border: 1px solid black;
    border-radius: 5px;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    font-weight: 600;
    transition: background 0.15s;
  }
  .osztaly-btn.selected {
    background: chartreuse;
  }

  /* Tanulók */
  .tanulo-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
    cursor: pointer;
  }

  .tanulo-kep {
    width: 150px;
    height: 150px;
    object-fit: cover;
    border: 1px solid black;
    border-radius: 10px 0 0 0;
    cursor: pointer;
    transition: box-shadow 0.2s;
    display: block;
  }
  .tanulo-kep:hover {
    box-shadow: 0 0 10px black;
  }

  .tanulo-nev {
    width: 150px;
    border: 1px solid black;
    border-radius: 0 0 10px 0;
    text-align: center;
    padding: 3px 4px;
    font-size: 13px;
    font-weight: 600;
    background: bisque;
    transition: background 0.15s;
  }
  .tanulo-nev.selected {
    background: chartreuse;
    color: #333;
  }

  /* Űrlap */
  .urlap {
    border: 1px solid #aaa;
    padding: 10px;
    background: rgba(255,255,255,0.55);
  }

  .urlap-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .urlap label {
    font-weight: 600;
    font-size: 14px;
  }

  .urlap input[type="text"],
  .urlap input[type="number"] {
    border: 1px solid #aaa;
    padding: 3px 6px;
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
  }

  .urlap input[type="text"].kep-input {
    width: 340px;
  }

  .btn-row {
    display: flex;
    gap: 8px;
    margin-top: 4px;
  }

  .btn-row button {
    padding: 4px 14px;
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    border: 1px solid #888;
    border-radius: 4px;
    cursor: pointer;
    background: bisque;
    font-weight: 600;
  }
  .btn-row button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .btn-row button:not(:disabled):hover {
    background: #f5c87a;
  }

  .nem-radio {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
  }
`;

export default function App() {
  const [osztalyok, setOsztalyok] = useState([]);
  const [kivalasztottOaz, setKivalasztottOaz] = useState(null);
  const [tanulok, setTanulok] = useState([]);
  const [kivalasztottTanulo, setKivalasztottTanulo] = useState(null);

  // Form state
  const [nev, setNev] = useState("");
  const [kor, setKor] = useState("");
  const [nem, setNem] = useState("L");
  const [kep, setKep] = useState("");

  // Osztályok betöltése
  useEffect(() => {
    fetch(`${API}/osztalyok`)
      .then(r => r.json())
      .then(data => {
        setOsztalyok(data);
        if (data.length > 0) setKivalasztottOaz(data[0].oaz);
      })
      .catch(() => {});
  }, []);

  // Tanulók betöltése az osztály változásakor
  useEffect(() => {
    if (kivalasztottOaz == null) return;
    fetch(`${API}/tanulok/${kivalasztottOaz}`)
      .then(r => r.json())
      .then(data => {
        setTanulok(Array.isArray(data) ? data : []);
        setKivalasztottTanulo(null);
        resetUrlap();
      })
      .catch(() => {});
  }, [kivalasztottOaz]);

  function resetUrlap() {
    setNev(""); setKor(""); setNem("L"); setKep("");
    setKivalasztottTanulo(null);
  }

  function tanuloKivalaszt(t) {
    setKivalasztottTanulo(t);
    setNev(t.nev);
    setKor(t.kor);
    setNem(t.nem);
    setKep(t.kep);
  }

  function felvesz() {
    if (!nev || !kor || !nem || !kep || !kivalasztottOaz) return alert("Tölts ki minden mezőt!");
    fetch(`${API}/tanulok`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nev, nem, kor: parseInt(kor), kep, oaz: kivalasztottOaz })
    })
      .then(r => r.json())
      .then(() => {
        setKivalasztottOaz(prev => { setTimeout(() => setKivalasztottOaz(prev), 0); return null; });
        resetUrlap();
      })
      .catch(e => alert(e.message));
  }

  function modosit() {
    if (!kivalasztottTanulo) return;
    fetch(`${API}/tanulo/${kivalasztottTanulo.taz}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nev, nem, kor: parseInt(kor), kep, oaz: kivalasztottOaz })
    })
      .then(r => r.json())
      .then(() => {
        refreshTanulok();
        resetUrlap();
      })
      .catch(e => alert(e.message));
  }

  function torol() {
    if (!kivalasztottTanulo) return;
    fetch(`${API}/tanulo/${kivalasztottTanulo.taz}`, { method: "DELETE" })
      .then(r => r.json())
      .then(() => {
        refreshTanulok();
        resetUrlap();
      })
      .catch(e => alert(e.message));
  }

  function refreshTanulok() {
    if (kivalasztottOaz == null) return;
    fetch(`${API}/tanulok/${kivalasztottOaz}`)
      .then(r => r.json())
      .then(data => setTanulok(Array.isArray(data) ? data : []))
      .catch(() => {});
  }

  const kivalasztottOsztaly = osztalyok.find(o => o.oaz === kivalasztottOaz);
  const tanulokCim = kivalasztottOsztaly
    ? `Tanulók (${tanulok.length} fő) / ${kivalasztottOsztaly.osztaly}`
    : "Tanulók";

  return (
    <>
      <style>{styles}</style>
      <div className="container">
        {/* Osztályok panel */}
        <div className="panel">
          <div className="panel-title">Osztályok</div>
          <div className="panel-list">
            {osztalyok.map(o => (
              <div className="osztaly-card" key={o.oaz}>
                <img
                  className="ofo-kep"
                  src={o.ofokep}
                  alt={o.ofonev}
                  title={o.ofonev}
                />
                <div style={{ fontSize: 13, fontWeight: 600, textAlign: "center" }}>{o.ofonev}</div>
                <button
                  className={`osztaly-btn${kivalasztottOaz === o.oaz ? " selected" : ""}`}
                  onClick={() => setKivalasztottOaz(o.oaz)}
                >{o.osztaly}</button>
              </div>
            ))}
          </div>
        </div>

        {/* Tanulók panel */}
        <div className="panel">
          <div className="panel-title">{tanulokCim}</div>
          <div className="panel-list">
            {tanulok.map(t => (
              <div className="tanulo-card" key={t.taz} onClick={() => tanuloKivalaszt(t)}>
                <img className="tanulo-kep" src={t.kep} alt={t.nev} />
                <div className={`tanulo-nev${kivalasztottTanulo?.taz === t.taz ? " selected" : ""}`}>{t.nev}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Űrlap */}
        <div className="urlap">
          <div className="urlap-row">
            <label>Név:</label>
            <input type="text" value={nev} onChange={e => setNev(e.target.value)} style={{ width: 180 }} />
            <label>Kor:</label>
            <input type="number" value={kor} onChange={e => setKor(e.target.value)} style={{ width: 50 }} />
            <label>Nem:</label>
            <label className="nem-radio"><input type="radio" name="nem" value="L" checked={nem === "L"} onChange={() => setNem("L")} /> Lány /</label>
            <label className="nem-radio"><input type="radio" name="nem" value="F" checked={nem === "F"} onChange={() => setNem("F")} /> Fiú</label>
          </div>
          <div className="urlap-row">
            <label>Kép:</label>
            <input type="text" className="kep-input" value={kep} onChange={e => setKep(e.target.value)} />
          </div>
          <div className="btn-row">
            <button disabled={!!kivalasztottTanulo} onClick={felvesz}>Felvesz</button>
            <button disabled={!kivalasztottTanulo} onClick={modosit}>Módosít</button>
            <button disabled={!kivalasztottTanulo} onClick={torol}>Töröl</button>
            <button onClick={resetUrlap}>Mégsem</button>
          </div>
        </div>
      </div>
    </>
  );
}
