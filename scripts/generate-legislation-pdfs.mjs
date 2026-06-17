import fs from "fs"
import path from "path"

const DOCUMENTS = [
  { file: "ley-47-25.pdf", title: "Ley 47-25 de Contrataciones Públicas" },
  { file: "convencion-interamericana.pdf", title: "Convención Interamericana contra la Corrupción" },
  { file: "ley-247-12.pdf", title: "Ley 247-12 sobre Administración Pública" },
  { file: "ley-423-06.pdf", title: "Ley 423-06 Orgánica de Presupuesto para el Sector Público" },
  { file: "ley-340-06.pdf", title: "Ley 340-06 sobre Compras y Contrataciones" },
  { file: "ley-311-14.pdf", title: "Ley 311-14 de Régimen de Intervención y Control" },
  { file: "ley-19-00.pdf", title: "Ley 19-00 de Libre Acceso a la Información Pública" },
  { file: "ley-132-19.pdf", title: "Ley 132-19 de Comercio Electrónico" },
  { file: "ley-107-13.pdf", title: "Ley 107-13 sobre Derechos de las Personas" },
  { file: "ley-10-08.pdf", title: "Ley 10-08 sobre Tráfico y Consumo de Estupefacientes" },
  { file: "decreto-573-08.pdf", title: "Decreto 573-08" },
  { file: "ley-189-11.pdf", title: "Ley 189-11 Mercado Hipotecario y Fideicomiso" },
]

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
}

function buildPdf(title) {
  const safeTitle = escapePdfText(title.slice(0, 80))
  const stream = `BT /F1 12 Tf 50 750 Td (${safeTitle}) Tj ET`
  const streamLength = Buffer.byteLength(stream, "utf8")

  const objects = [
    "1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj",
    "2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj",
    "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj",
    `4 0 obj<</Length ${streamLength}>>stream\n${stream}\nendstream\nendobj`,
    "5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj",
  ]

  let pdf = "%PDF-1.4\n"
  const offsets = [0]

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"))
    pdf += `${obj}\n`
  }

  const xrefStart = Buffer.byteLength(pdf, "utf8")
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += "0000000000 65535 f \n"
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`
  }
  pdf += `trailer<</Size ${objects.length + 1}/Root 1 0 R>>\n`
  pdf += `startxref\n${xrefStart}\n%%EOF`

  return pdf
}

const outDir = path.join(process.cwd(), "public", "legislacion")
fs.mkdirSync(outDir, { recursive: true })

for (const doc of DOCUMENTS) {
  fs.writeFileSync(path.join(outDir, doc.file), buildPdf(doc.title), "utf8")
  console.log(`Created ${doc.file}`)
}
