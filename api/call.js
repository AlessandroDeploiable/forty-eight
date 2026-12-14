// Prenotazione di una call di 30 minuti. Il database controlla da solo che l'orario sia valido
// (lun–ven, 10–12 e 16–18 ora italiana, almeno 2 ore prima) e che nessuno l'abbia già preso.
const { txt, body, salva, avvisa } = require("./_lib");

const ora = d => new Intl.DateTimeFormat("it-IT", {
  timeZone: "Europe/Rome", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
}).format(d);

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const b = await body(req);
  if (b.sito) return res.status(200).json({ ok: true });
  const d = new Date(b.quando);
  const c = { quando: isNaN(d) ? null : d.toISOString(), nome: txt(b.nome, 80), contatto: txt(b.contatto, 120), azienda: txt(b.azienda, 120), note: txt(b.note, 1000) };
  if (!c.quando || !c.nome || !c.contatto || c.contatto.length < 6) return res.status(400).json({ ok: false, errore: "dati" });
  const s = await salva("chiamate", c);
  if (!s.ok) {
    if (s.preso) return res.status(409).json({ ok: false, errore: "preso" });
    console.error("chiamate", s.status, s.errore);
    return res.status(s.status >= 400 && s.status < 500 ? 422 : 502).json({ ok: false, errore: "orario" });
  }
  const quando = ora(d);
  const mail = await avvisa(
    `Call prenotata · ${quando} · ${c.nome}`,
    `Call prenotata: ${quando}`,
    [["Quando", quando + " (30 minuti)"], ["Nome", c.nome], ["Contatto", c.contatto], ["Attività e città", c.azienda], ["Note", c.note]],
    c.contatto);
  res.status(200).json({ ok: true, mail, quando });
};
